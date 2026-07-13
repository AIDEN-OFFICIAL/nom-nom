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
import { signIn } from "next-auth/react";
import { GoogleButton } from "@/components/ui/googleButton";
import { useAuthModal } from "@/contexts/AuthModalContext";

interface LoginViewProps {
  isModal?: boolean;
}
const LoginView = ({ isModal = false }: LoginViewProps) => {
  const { openSignup, close } = useAuthModal();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });
      console.log(res);
      if (!res?.error) {
        setEmail("");
        setPassword("");
        setError("");
        close();
        router.push("/");
      } else {
        console.error("login failed");
        setError("Invalid Email or Password");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <Card className="w-full max-w-lg border-zinc-200 dark:border-zinc-800 shadow-2xl">
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-3xl font-extrabold tracking-tight">
          Login
        </CardTitle>
        <CardDescription>Enter your credentials</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="name@example.com"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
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
          {error && (
            <p className="text-sm  tracking-wide text-red-500">{error}</p>
          )}{" "}
          <Button
            type="submit"
            className="w-full bg-theme hover:bg-theme-hover text-white font-bold text-lg"
            disabled={isLoading}
          >
            {isLoading ? "Logging in..." : "Login"}
          </Button>
          <GoogleButton />
        </form>
      </CardContent>
      <CardFooter className="flex  flex-wrap items-center justify-center gap-1 text-sm text-zinc-500">
        New User?{" "}
        {isModal ? (
          <Button
            className="p-0 h-auto text-theme hover:text-amber-500 bg-transparent hover:bg-transparent"
            onClick={openSignup}
          >
            Register
          </Button>
        ) : (
          <Link
            href="/signup"
            className="font-medium text-amber-600 hover:text-amber-500"
          >
            Register
          </Link>
        )}
      </CardFooter>
    </Card>
  );
};
export default LoginView;
