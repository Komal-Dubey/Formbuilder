import Link from "next/link";
import { UserMenu } from "@/components/auth/user-menu";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { NavLinks } from "@/components/layout/nav-links";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";

type Props = { user: { name: string; email: string; isAdmin: boolean } };

export function Sidebar({ user }: Props) {
  return (
    <header className="sticky top-0 z-20 flex items-center gap-2 border-b bg-card p-3 lg:h-dvh lg:w-60 lg:shrink-0 lg:flex-col lg:items-stretch lg:gap-7 lg:border-r lg:border-b-0 lg:p-4">
      <MobileMenu isAdmin={user.isAdmin} />
      <Link href="/dashboard" className="lg:px-1 lg:pt-2">
        <Logo />
      </Link>
      <div className="hidden flex-1 lg:block">
        <NavLinks isAdmin={user.isAdmin} />
      </div>
      <div className="ml-auto flex items-center gap-1 lg:ml-0 lg:justify-between">
        <UserMenu name={user.name} email={user.email} />
        <ThemeToggle />
      </div>
    </header>
  );
}
