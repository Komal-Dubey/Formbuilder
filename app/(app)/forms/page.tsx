import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { FormSearch } from "@/components/dashboard/form-search";
import { NewFormButton } from "@/components/dashboard/new-form-button";
import { PageHeader } from "@/components/shared/page-header";
import { getUser } from "@/lib/auth";
import { getMyForms } from "@/lib/dashboard";

export const metadata: Metadata = { title: "My forms" };

export default async function FormsPage() {
  const user = await getUser();
  if (!user) redirect("/login");

  return (
    <>
      <PageHeader title="My forms">
        <NewFormButton />
      </PageHeader>
      <FormSearch forms={await getMyForms(user.id)} />
    </>
  );
}
