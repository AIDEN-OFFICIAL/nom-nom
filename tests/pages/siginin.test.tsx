import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "../utils/AuthUtils";
import SignInPage from "@/app/(auth)/signin/page";

import { vi } from "vitest";
import { signIn } from "next-auth/react";

const push = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push,
  }),
}));

vi.mock("next-auth/react", () => ({
  signIn: vi.fn(),
}));

const mockedSignIn = vi.mocked(signIn);
describe("SignIn Page", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("renders the login form", () => {
    renderWithProviders(<SignInPage />);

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

    renderWithProviders(<SignInPage />);

    const email = screen.getByLabelText(/email/i);
    const password = screen.getByLabelText(/password/i);

    await user.type(email, "aiden@test.com");
    await user.type(password, "password123");

    expect(email).toHaveValue("aiden@test.com");
    expect(password).toHaveValue("password123");
  });

  it("calls signIn with the entered credentials", async () => {
    const user = userEvent.setup();

    mockedSignIn.mockResolvedValue({
      error: undefined,
      code: "",
      status: 200,
      ok: true,
      url: "/",
    });

    renderWithProviders(<SignInPage />);
    await user.type(screen.getByLabelText(/email/i), "aiden@test.com");

    await user.type(screen.getByLabelText(/password/i), "password123");

    await user.click(
      screen.getByRole("button", {
        name: /login/i,
      }),
    );

    expect(mockedSignIn).toHaveBeenCalledWith(
      "credentials",
      expect.objectContaining({
        email: "aiden@test.com",
        password: "password123",
        redirect: false,
      }),
    );
    expect(push).toHaveBeenCalledWith("/");
  });

  it("does not redirect when login fails", async () => {
    const user = userEvent.setup();

    mockedSignIn.mockResolvedValue({
      ok: false,
      status: 401,
      error: "Invalid credentials",
      code: "CredentialsSignin",
      url: null,
    });

    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    renderWithProviders(<SignInPage />);

    await user.type(screen.getByLabelText(/email/i), "wrong@test.com");

    await user.type(screen.getByLabelText(/password/i), "wrongpassword");

    await user.click(
      screen.getByRole("button", {
        name: /login/i,
      }),
    );

    expect(push).not.toHaveBeenCalled();

    expect(consoleSpy).toHaveBeenCalledWith("login failed");

    consoleSpy.mockRestore();
  });
});
