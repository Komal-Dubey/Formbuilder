import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Builder } from "@/components/builder/builder";
import { getUser } from "@/lib/auth";
import { getMyForm, toFormDetails } from "@/lib/forms";

export const metadata: Metadata = { title: "Edit form" };

type Props = { params: Promise<{ slug: string }> };

export default async function EditPage({ params }: Props) {
  if (!(await getUser())) redirect("/login");

  const form = await getMyForm((await params).slug);
  if (!form) notFound();

  return <Builder initialForm={toFormDetails(form)} />;
}
