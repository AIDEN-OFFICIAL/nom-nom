import { describe, it, expect, vi, beforeEach, Mock } from "vitest";

import { authorizeUser } from "@/lib/auth/authorize";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import type { User } from "@prisma/client";

vi.mock("@/lib/prisma", () => ({
  prisma: {
    user: {
      findUnique: vi.fn(),
    },
  },
}));

vi.mock("bcryptjs", () => ({
  default: {
    compare: vi.fn(),
  },
}));

const mockedFindUnique = vi.mocked(prisma.user.findUnique);
const mockedCompare = bcrypt.compare as Mock

const mockUser: User = {
  id: "1",
  email: "aiden@test.com",
  password: "hashedPassword",
  role: "USER",
  name: "Aiden",
  image: null,
  emailVerified: null,
  createdAt: new Date(),
  updatedAt: new Date(),
  // add every required field from your schema
};

describe("authorizeUser", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it.each([
    {
      credentials: {},
      reason: "both missing",
    },
    {
      credentials: { email: "abc" },
      reason: "password missing",
    },
    {
      credentials: { password: "123" },
      reason: "email missing",
    },
    {
      credentials: {
        email: 123,
        password: "123",
      },
      reason: "email not string",
    },
  ])("returns null when %s", async ({ credentials }) => {
    const result = await authorizeUser(credentials);

    expect(result).toBeNull();

    expect(mockedFindUnique).not.toHaveBeenCalled();
    expect(mockedCompare).not.toHaveBeenCalled();
  });

  it("returns null when user is not found", async () => {
    mockedFindUnique.mockResolvedValue(null);

    const result = await authorizeUser({
      email: "aiden@test.com",
      password: "password123",
    });

    expect(mockedFindUnique).toHaveBeenCalledWith({
      where: {
        email: "aiden@test.com",
      },
    });

    expect(result).toBeNull();

    expect(mockedCompare).not.toHaveBeenCalled();
  });

  it("returns null when the user has no password", async () => {
    mockedFindUnique.mockResolvedValue({
      ...mockUser,
      password: null,
    });

    const result = await authorizeUser({
      email: "aiden@test.com",
      password: "password123",
    });

    expect(mockedFindUnique).toHaveBeenCalledWith({
      where: {
        email: "aiden@test.com",
      },
    });

    expect(mockedCompare).not.toHaveBeenCalled();

    expect(result).toBeNull();
  });

  it("returns null when password is incorrect", async () => {
    mockedFindUnique.mockResolvedValue(mockUser);
    mockedCompare.mockResolvedValue(false);

    const result = await authorizeUser({
      email: "aiden@test.com",
      password: "wrongpassword",
    });

    expect(mockedCompare).toHaveBeenCalledWith(
      "wrongpassword",
      "hashedPassword",
    );

    expect(result).toBeNull();
  });

  it("returns the user when credentials are correct", async () => {
    mockedFindUnique.mockResolvedValue(mockUser);

    mockedCompare.mockResolvedValue(true);

    const result = await authorizeUser({
      email: "aiden@test.com",
      password: "password123",
    });

    expect(mockedCompare).toHaveBeenCalledWith("password123", "hashedPassword");

    expect(result).toEqual(mockUser);
  });
});
