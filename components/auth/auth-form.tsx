"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, User } from "lucide-react";
import { IconInput } from "@/components/auth/icon-input";
import { PasswordInput } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import { api, getErrorMessage } from "@/lib/api";

const TEXT = {
  login: {
    title: "Welcome back",
    subtitle: "Sign in to your account to continue",
    button: "Sign in",
    busy: "Signing in...",
    question: "Don't have an account?",
    link: "Sign up",
    href: "/signup",
  },
  signup: {
    title: "Create your account",
    subtitle: "Build your first form in a few minutes",
    button: "Create account",
    busy: "Creating account...",
    question: "Already have an account?",
    link: "Sign in",
    href: "/login",
  },
};

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const text = TEXT[mode];
  const isSignup = mode === "signup";

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));

    setError("");
    setLoading(true);
    try {
      await api.post(`/auth/${mode}`, values);
      router.push("/");
      router.refresh();
    } catch (err) {
      setError(getErrorMessage(err));
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-sm">
      <h1 className="text-2xl font-semibold tracking-tight">{text.title}</h1>
      <p className="mt-1.5 text-muted-foreground">{text.subtitle}</p>

      <form method="post" onSubmit={handleSubmit} className="mt-7 space-y-5">
        {isSignup && (
          <IconInput
            id="name"
            label="Name"
            icon={User}
            placeholder="Enter your name"
            autoComplete="name"
            maxLength={60}
          />
        )}
        <IconInput
          id="email"
          label="Email"
          icon={Mail}
          type="email"
          placeholder="Enter your email address"
          autoComplete="email"
        />
        <PasswordInput isNew={isSignup} />

        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}

        <Button type="submit" disabled={loading} className="h-12 w-full">
          {loading ? text.busy : text.button}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        {text.question}{" "}
        <Link href={text.href} className="font-medium text-primary hover:underline">
          {text.link}
        </Link>
      </p>
    </div>
  );
}
