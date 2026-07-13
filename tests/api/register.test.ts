import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/register/route";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import type { User } from "@prisma/client";
import type { Mock } from "vitest";

vi.mock("@/lib/prisma", () => ({
  prisma: {
    user: {
      findUnique: vi.fn(),
      create: vi.fn(),
    },
  },
}));

vi.mock("bcryptjs", () => ({
  default: {
    hash: vi.fn(),
  },
}));

const mockedFindUnique = vi.mocked(prisma.user.findUnique);
const mockedCreate = vi.mocked(prisma.user.create);

const mockedHash = bcrypt.hash as Mock;

const mockUser: User = {
  id: "1",
  name: "Aiden",
  email: "aiden@test.com",
  password: "hashedPassword",
  role: "USER",
  image: null,
  emailVerified: null,
  createdAt: new Date(),
  updatedAt: new Date(),
};

describe("POST /api/register", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("returns 400 when any field is missing", async () => {
    const request = {
      json: vi.fn().mockResolvedValue({
        email: "aiden@test.com",
        password: "password123",
      }),
    } as unknown as Request;

    const response = await POST(request);

    expect(response.status).toBe(400);

    expect(await response.json()).toEqual({
      message: "All fields are required.",
    });

    expect(mockedFindUnique).not.toHaveBeenCalled();
    expect(mockedHash).not.toHaveBeenCalled();
    expect(mockedCreate).not.toHaveBeenCalled();
  });

  it("returns 409 when the user already exists", async () => {
    mockedFindUnique.mockResolvedValue(mockUser);

    const request = {
      json: vi.fn().mockResolvedValue({
        name: "Aiden",
        email: "aiden@test.com",
        password: "password123",
      }),
    } as unknown as Request;

    const response = await POST(request);

    expect(mockedFindUnique).toHaveBeenCalledWith({
      where: {
        email: "aiden@test.com",
      },
    });

    expect(response.status).toBe(409);

    expect(await response.json()).toEqual({
      message: "User already exists",
    });

    expect(mockedHash).not.toHaveBeenCalled();
    expect(mockedCreate).not.toHaveBeenCalled();
  });

  it("creates a new user successfully", async () => {
    mockedFindUnique.mockResolvedValue(null);

    mockedHash.mockResolvedValue("hashedPassword");

    mockedCreate.mockResolvedValue(mockUser);

    const request = {
      json: vi.fn().mockResolvedValue({
        name: "Aiden",
        email: "aiden@test.com",
        password: "password123",
      }),
    } as unknown as Request;

    const response = await POST(request);

    expect(mockedFindUnique).toHaveBeenCalledWith({
      where: {
        email: "aiden@test.com",
      },
    });

    expect(mockedHash).toHaveBeenCalledWith("password123", 10);

    expect(mockedCreate).toHaveBeenCalledWith({
      data: {
        name: "Aiden",
        email: "aiden@test.com",
        password: "hashedPassword",
      },
    });

    expect(response.status).toBe(201);

    expect(await response.json()).toEqual({
      message: "User created successfully.",
    });
  });

  it("returns 404 when an unexpected error occurs", async () => {
    mockedFindUnique.mockRejectedValue(new Error("Database Error"));

    const consoleSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    const request = {
      json: vi.fn().mockResolvedValue({
        name: "Aiden",
        email: "aiden@test.com",
        password: "password123",
      }),
    } as unknown as Request;

    const response = await POST(request);

    expect(response.status).toBe(404);

    expect(await response.json()).toEqual({
      message: "Something went wrong",
    });

    expect(consoleSpy).toHaveBeenCalled();

    consoleSpy.mockRestore();
  });
});
