import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-2 p-6 text-center">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="text-muted-foreground">It may have been deleted or moved.</p>
      <Button asChild className="mt-4">
        <Link href="/dashboard">Go to dashboard</Link>
      </Button>
    </main>
  );
}
