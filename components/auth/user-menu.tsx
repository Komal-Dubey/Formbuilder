"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAction } from "@/hooks/use-action";
import { api } from "@/lib/api";

type Props = { name: string; email: string };

export function UserMenu({ name, email }: Props) {
  const router = useRouter();
  const { run } = useAction();

  const logout = () =>
    run(async () => {
      await api.post("/auth/logout");
      router.push("/login");
      router.refresh();
    });

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Account menu"
        className="flex min-w-0 items-center gap-3 rounded-lg p-1.5 text-left hover:bg-muted lg:flex-1"
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary font-semibold text-secondary-foreground uppercase">
          {name.trim().charAt(0)}
        </span>
        <span className="hidden min-w-0 text-sm lg:block">
          <span className="block truncate font-medium">{name}</span>
          <span className="block truncate text-muted-foreground">{email}</span>
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuLabel className="truncate">{email}</DropdownMenuLabel>
        <DropdownMenuItem onSelect={logout}>
          <LogOut />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
