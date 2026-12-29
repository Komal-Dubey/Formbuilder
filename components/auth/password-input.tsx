"use client";

import { useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { IconInput } from "@/components/auth/icon-input";
import { Button } from "@/components/ui/button";

export function PasswordInput({ isNew }: { isNew: boolean }) {
  const [visible, setVisible] = useState(false);

  return (
    <IconInput
      id="password"
      label="Password"
      icon={Lock}
      type={visible ? "text" : "password"}
      placeholder={isNew ? "At least 8 characters" : "Enter your password"}
      autoComplete={isNew ? "new-password" : "current-password"}
      minLength={isNew ? 8 : undefined}
    >
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="absolute top-1 right-1 text-muted-foreground"
        aria-label={visible ? "Hide password" : "Show password"}
        onClick={() => setVisible(!visible)}
      >
        {visible ? <EyeOff /> : <Eye />}
      </Button>
    </IconInput>
  );
}
