import { describe, it, expect } from "vitest";
import { jwtCallback, sessionCallback } from "@/lib/auth/callbacks";

import type { JWT } from "next-auth/jwt";
import type { Session, User } from "next-auth";

describe("jwtCallback", () => {
  it("adds the user id to the token", async () => {
    const token: JWT = {};

    const user: User = {
      id: "123",
      email: "aiden@test.com",
      name: "Aiden",
      image: null,
    };

    const result = await jwtCallback({
      token,
      user,
    });

    expect(result.id).toBe("123");
  });

  it("does not modify the token when no user exists", async () => {
    const token: JWT = {
      id: "old-id",
    };

    const result = await jwtCallback({
      token,
      user: undefined,
    });

    expect(result.id).toBe("old-id");
  });
});

describe("sessionCallback", () => {
  it("copies token.id into session.user.id", async () => {
    const session: Session = {
      user: {
        name: "Aiden",
        email: "aiden@test.com",
        image: null,
      },
      expires: new Date().toISOString(),
    };

    const token: JWT = {
      id: "abc123",
    };

    const result = await sessionCallback({
      session,
      token,
    });

    expect(result.user?.id).toBe("abc123");
  });

  it("returns the session unchanged when session.user does not exist", async () => {
    const session = {
      expires: new Date().toISOString(),
    } as Session;

    const token: JWT = {
      id: "abc123",
    };

    const result = await sessionCallback({
      session,
      token,
    });

    expect(result).toEqual(session);
  });
});