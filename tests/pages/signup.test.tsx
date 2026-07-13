import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import SignUpPage from "@/app/(auth)/signup/page";
import { GoogleButton } from "@/components/ui/googleButton";
import { vi } from "vitest";
import { renderWithProviders } from "../utils/AuthUtils";
const push = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push,
  }),
}));

vi.mock("next-auth/react", () => ({
  signIn: vi.fn(),
}));

const fetchMock = vi.fn();

vi.stubGlobal("fetch", fetchMock);

describe("SignUp Page", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("renders the Register form", () => {
    renderWithProviders(<SignUpPage />);

    expect(
      screen.getByRole("heading", { name: /create an account/i }),
    ).toBeInTheDocument();

    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();

    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();

    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: /continue with google/i }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: /sign up/i }),
    ).toBeInTheDocument();
    const signInLink = screen.getByRole("link", {
      name: /sign in/i,
    });

    expect(signInLink).toBeInTheDocument();
    expect(signInLink).toHaveAttribute("href", "/signin");
  });

  it("allows the user to type into the inputs", async () => {
    const user = userEvent.setup();

    renderWithProviders(<SignUpPage />);

    const name = screen.getByLabelText(/full name/i);
    const email = screen.getByLabelText(/email/i);
    const password = screen.getByLabelText(/password/i);

    await user.type(name, "Aiden");
    await user.type(email, "aiden@test.com");
    await user.type(password, "password123");

    expect(name).toHaveValue("Aiden");
    expect(email).toHaveValue("aiden@test.com");
    expect(password).toHaveValue("password123");
  });

  it("submits the form", async () => {
    const user = userEvent.setup();

    fetchMock.mockResolvedValue({
      ok: true,
    });

    renderWithProviders(<SignUpPage />);
    await user.type(screen.getByLabelText(/full name/i), "Aiden");

    await user.type(screen.getByLabelText(/email/i), "aiden@test.com");

    await user.type(screen.getByLabelText(/password/i), "password123");

    await user.click(
      screen.getByRole("button", {
        name: /sign up/i,
      }),
    );

    expect(fetchMock).toHaveBeenCalledWith("/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: "Aiden",
        email: "aiden@test.com",
        password: "password123",
      }),
    });
    expect(push).toHaveBeenCalledWith("/signin");
  });
  it("does not redirect when registration fails", async () => {
    const user = userEvent.setup();

    fetchMock.mockResolvedValue({
      ok: false,
      json: vi.fn().mockResolvedValue({
        message: "User already exists",
      }),
    });

    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    renderWithProviders(<SignUpPage />);

    await user.type(screen.getByLabelText(/full name/i), "Aiden");
    await user.type(screen.getByLabelText(/email/i), "aiden@test.com");
    await user.type(screen.getByLabelText(/password/i), "password123");

    await user.click(
      screen.getByRole("button", {
        name: /sign up/i,
      }),
    );

    expect(push).not.toHaveBeenCalled();

    expect(consoleSpy).toHaveBeenCalledWith(
      "Registration failed",
      "User already exists",
    );

    consoleSpy.mockRestore();
  });
  it("handles network errors", async () => {
    const user = userEvent.setup();

    const error = new Error("Network Error");

    fetchMock.mockRejectedValue(error);

    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    renderWithProviders(<SignUpPage />);

    await user.type(screen.getByLabelText(/full name/i), "Aiden");
    await user.type(screen.getByLabelText(/email/i), "aiden@test.com");
    await user.type(screen.getByLabelText(/password/i), "password123");

    await user.click(
      screen.getByRole("button", {
        name: /sign up/i,
      }),
    );

    expect(consoleSpy).toHaveBeenCalledWith(error);

    expect(push).not.toHaveBeenCalled();

    consoleSpy.mockRestore();
  });
});
