import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { GoogleButton } from "@/components/ui/googleButton";
import { useAuthModal } from "@/contexts/AuthModalContext";

interface LoginViewProps {
  isModal?: boolean;
}

const SignupView = ({ isModal = false }: LoginViewProps) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { openLogin } = useAuthModal();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Sign up logic (API request to create a user in your DB)
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      if (res.ok) {
        // Success: Redirect or auto sign-in
        if (isModal) {
          openLogin(); // switch Signup -> Login
        } else {
          router.push("/signin");
        }
      } else {
        // Handle error
        const data = await res.json();
        console.error("Registration failed", data.message);
        setError(data.message);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="border-zinc-200 dark:border-zinc-800 shadow-2xl">
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-3xl font-extrabold tracking-tight">
          Create an Account
        </CardTitle>
        <CardDescription>
          Enter your details to create your Nom Nom account
          {error && (
            <p className="text-sm font-bold tracking-wide text-red-500">
              {error}
            </p>
          )}{" "}
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              type="text"
              placeholder="James Bond"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isLoading}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="name@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
            />
          </div>
          <Button
            type="submit"
            className="w-full bg-theme hover:bg-theme-hover text-white font-bold text-lg"
            disabled={isLoading}
          >
            {isLoading ? "Creating account..." : "Sign Up"}
          </Button>
          <GoogleButton />
        </form>
      </CardContent>
      <CardFooter className="flex flex-wrap items-center justify-center gap-1 text-sm text-zinc-500">
        Already have an account?{" "}
        {isModal ? (
          <Button
            className="p-0 h-auto text-theme hover:text-theme-hover bg-transparent hover:bg-transparent"
            onClick={openLogin}
          >
            Sign in
          </Button>
        ) : (
          <Link
            href="/signin"
            className="font-medium text-amber-600 hover:text-amber-500"
          >
            Sign in
          </Link>
        )}
      </CardFooter>
    </Card>
  );
};

export default SignupView;
