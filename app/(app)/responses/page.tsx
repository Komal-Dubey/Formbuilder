import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { InboxList } from "@/components/inbox/inbox-list";
import { PageHeader } from "@/components/shared/page-header";
import { getUser } from "@/lib/auth";
import { getInbox } from "@/lib/inbox";

export const metadata: Metadata = { title: "Responses" };

export default async function InboxPage() {
  const user = await getUser();
  if (!user) redirect("/login");

  return (
    <>
      <PageHeader title="Responses" subtitle="The latest 100 from all your forms" />
      <InboxList items={await getInbox(user.id)} />
    </>
  );
}
