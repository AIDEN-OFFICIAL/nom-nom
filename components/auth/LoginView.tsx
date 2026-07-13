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
  const {openSignup} = useAuthModal()
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Sign up logic (API request to create a user in your DB)
    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (res.ok) {
        router.push("/");
      } else {
        console.error("login failed");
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
            className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold text-lg"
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
            variant="link"
            className="p-0 h-auto ..."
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
