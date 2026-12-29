"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, House, Inbox, LayoutTemplate, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/dashboard", label: "Dashboard", icon: House },
  { href: "/forms", label: "My forms", icon: FileText },
  { href: "/responses", label: "Responses", icon: Inbox },
  { href: "/templates", label: "Templates", icon: LayoutTemplate },
];
const ADMIN_LINK = { href: "/admin", label: "Admin", icon: ShieldCheck };

type Props = { isAdmin: boolean; onNavigate?: () => void };

export function NavLinks({ isAdmin, onNavigate }: Props) {
  const pathname = usePathname();
  const links = isAdmin ? [...LINKS, ADMIN_LINK] : LINKS;

  return (
    <nav className="flex flex-col gap-1">
      {links.map(({ href, label, icon: Icon }) => {
        const active = pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium text-muted-foreground lg:h-10 hover:bg-muted",
              active && "bg-secondary text-secondary-foreground hover:bg-secondary"
            )}
          >
            <Icon className="size-4.5" aria-hidden />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
