import { cache } from "react";
import type { Metadata } from "next";
import { Link2Off, Lock } from "lucide-react";
import { FormIntro } from "@/components/form/form-intro";
import { FormLayout } from "@/components/form/form-layout";
import { FormMessage } from "@/components/form/form-message";
import { PublicForm } from "@/components/form/public-form";
import { getTitle } from "@/lib/content";
import { getSharedForm, toFormDetails } from "@/lib/forms";
import { isFull } from "@/lib/limits";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ token?: string | string[] }>;
};

const findForm = cache(getSharedForm);

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug } = await props.params;
  const { token } = await props.searchParams;
  const form = await findForm(slug, token);

  return {
    title: form?.published ? getTitle(form.published) : "Form not found",
    robots: { index: false },
  };
}

export default async function PublicFormPage(props: Props) {
  const { slug } = await props.params;
  const { token } = await props.searchParams;
  const form = await findForm(slug, token);
  const details = form && toFormDetails(form);
  const content = details?.published;

  if (!form || !details || !content) {
    return (
      <FormLayout
        color="indigo"
        intro={<FormIntro title="Form not found" />}
      >
        <FormMessage
          icon={Link2Off}
          title="This link is not valid"
          text="Ask the person who shared it for a new link."
        />
      </FormLayout>
    );
  }

  if (details.state !== "live" || (await isFull(form, content))) {
    return (
      <FormLayout
        color={content.theme.color}
        intro={<FormIntro title={getTitle(content)} description={content.description} />}
      >
        <FormMessage
          icon={Lock}
          title="This form has closed"
          text="It is no longer accepting responses."
        />
      </FormLayout>
    );
  }

  return (
    <PublicForm
      slug={slug}
      token={token as string}
      content={content}
      closesAt={details.expiresAt}
    />
  );
}
