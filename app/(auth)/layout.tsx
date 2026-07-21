// src/app/(auth)/layout.tsx
import { Plus_Jakarta_Sans } from "next/font/google";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const plusJakarta = Plus_Jakarta_Sans({
    subsets: ["latin"],
    variable: "--font-plus-jakarta",
  });
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-900 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">{children}</div>
    </div>
  );
}
