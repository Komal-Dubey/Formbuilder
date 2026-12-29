"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ArrowLeft, ArrowRight, CircleCheck } from "lucide-react";
import { FieldBlock } from "@/components/form/field-block";
import { FormIntro } from "@/components/form/form-intro";
import { FormLayout } from "@/components/form/form-layout";
import { FormMessage } from "@/components/form/form-message";
import { Button } from "@/components/ui/button";
import { getErrors, getPages, isEmpty } from "@/lib/answers";
import { getErrorMessage } from "@/lib/api";
import { getTitle } from "@/lib/content";
import type { Answers, FormContent } from "@/lib/types";

type Props = {
  content: FormContent;
  closesAt?: string | null;
  onSubmit: (answers: Answers) => Promise<void>;
  onStart?: () => void;
};

export function FormFill({ content, closesAt, onSubmit, onStart }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const [answers, setAnswers] = useState<Answers>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [page, setPage] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [formError, setFormError] = useState("");

  const { theme, options } = content;
  const pages = getPages(content, answers);
  const visible = pages.flat();
  const shown = pages[page] ?? [];
  const isLastPage = page >= pages.length - 1;
  const answered = visible.filter((field) => !isEmpty(answers[field.id])).length;

  function setAnswer(id: string, value: string | string[]) {
    if (Object.keys(answers).length === 0) onStart?.();
    setAnswers({ ...answers, [id]: value });
    setErrors({ ...errors, [id]: "" });
  }

  function goTo(next: number) {
    setErrors({});
    setFormError("");
    flushSync(() => setPage(next));
    formRef.current?.scrollIntoView();
    formRef.current?.focus({ preventScroll: true });
  }

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");

    const found = getErrors(shown, answers);
    setErrors(found);
    const wrong = shown.find((field) => found[field.id]);
    if (wrong) {
      formRef.current
        ?.querySelector<HTMLElement>(
          `[data-field="${wrong.id}"] :is(input, textarea, select)`
        )
        ?.focus();
      return;
    }
    if (!isLastPage) return goTo(page + 1);

    setStatus("sending");
    try {
      await onSubmit(answers);
      setStatus("done");
    } catch (error) {
      setFormError(getErrorMessage(error));
      setStatus("idle");
    }
  }

  const intro = (
    <FormIntro
      title={getTitle(content)}
      description={content.description}
      closesAt={closesAt}
      progress={{ answered, total: visible.length }}
    />
  );

  if (status === "done") {
    return (
      <FormLayout color={theme.color} intro={intro}>
        <FormMessage
          icon={CircleCheck}
          title={options.thanksTitle || "Thank you"}
          text={options.thanksText || "Your response has been sent."}
        />
      </FormLayout>
    );
  }

  return (
    <FormLayout color={theme.color} intro={intro}>
      <form
        ref={formRef}
        noValidate
        tabIndex={-1}
        onSubmit={handleSubmit}
        className="scroll-mt-6 space-y-9 outline-none"
      >
        {pages.length > 1 && (
          <p className="text-sm font-medium text-primary">
            Page {page + 1} of {pages.length}
          </p>
        )}

        {shown.map((field) => (
          <FieldBlock
            key={field.id}
            field={field}
            number={visible.indexOf(field) + 1}
            value={answers[field.id]}
            error={errors[field.id]}
            onChange={(value) => setAnswer(field.id, value)}
          />
        ))}

        {formError && (
          <p role="alert" className="text-sm text-destructive">
            {formError}
          </p>
        )}

        <div className="flex gap-3">
          {page > 0 && (
            <Button
              type="button"
              variant="outline"
              className="h-12 px-5"
              onClick={() => goTo(page - 1)}
            >
              <ArrowLeft aria-hidden />
              Back
            </Button>
          )}
          <Button
            type="submit"
            className="h-12 flex-1 px-8 text-base sm:flex-none"
            disabled={status === "sending"}
          >
            {!isLastPage && (
              <>
                Next <ArrowRight aria-hidden />
              </>
            )}
            {isLastPage &&
              (status === "sending" ? "Sending..." : options.buttonText || "Submit")}
          </Button>
        </div>
      </form>
    </FormLayout>
  );
}
