import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import SignInPage from "@/app/(auth)/signin/page";

import { vi } from "vitest";

const push = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push,
  }),
}));

vi.mock("next-auth/react", () => ({
  signIn: vi.fn(),
}));

describe("SignIn Page", () => {
  it("renders the login form", () => {
    render(<SignInPage />);

    expect(screen.getByRole("heading", { name: /login/i })).toBeInTheDocument();

    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();

    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: /continue with google/i }),
    ).toBeInTheDocument();

    expect(screen.getByRole("button", { name: /login/i })).toBeInTheDocument();

    const signUpLink = screen.getByRole("link", {
      name: /register/i,
    });

    expect(signUpLink).toBeInTheDocument();
    expect(signUpLink).toHaveAttribute("href", "/signup");
  });

  it("allows the user to type into the inputs", async () => {
    const user = userEvent.setup();

    render(<SignInPage />);

    const email = screen.getByLabelText(/email/i);
    const password = screen.getByLabelText(/password/i);

    await user.type(email, "aiden@test.com");
    await user.type(password, "password123");

    expect(email).toHaveValue("aiden@test.com");
    expect(password).toHaveValue("password123");
  });
});
