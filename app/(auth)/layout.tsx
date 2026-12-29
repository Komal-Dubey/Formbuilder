import { redirect } from "next/navigation";
import { AuthArt } from "@/components/auth/auth-art";
import { Logo } from "@/components/logo";
import { getUser } from "@/lib/auth";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (await getUser()) redirect("/");

  return (
    <main className="grid flex-1 lg:grid-cols-2">
      <section className="hidden flex-col items-center justify-center gap-10 bg-linear-to-bl from-[#4f7df5] via-[#2f2bb8] to-[#0c0f3d] p-12 text-white lg:flex">
        <AuthArt />
        <div className="w-full max-w-md">
          <p className="text-4xl leading-tight font-semibold tracking-tight">
            Build beautiful forms effortlessly
          </p>
          <p className="mt-3 text-lg text-white/80">
            Create, share, collect and analyze.
          </p>
        </div>
      </section>
      <section className="flex flex-col items-center justify-center gap-10 bg-card px-6 py-10">
        <Logo />
        {children}
      </section>
    </main>
  );
}
