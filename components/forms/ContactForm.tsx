"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { SubmitSuccess } from "@/components/forms/SubmitSuccess";
import { Button } from "@/components/ui/Button";
import { Field, fieldA11y, Honeypot, Input, Select, Textarea } from "@/components/ui/FormField";
import { Toast } from "@/components/ui/Toast";
import { site } from "@/content/site";
import { postJson } from "@/lib/post-json";
import { contactSchema } from "@/lib/schemas";

type ContactFormProps = {
  artists: { slug: string; name: string }[];
};

export function ContactForm({ artists }: ContactFormProps) {
  const params = useSearchParams();
  const preselected = artists.find((a) => a.slug === params.get("artist"))?.name ?? "";
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", company: "", artist: preselected, message: "", fax: "" },
  });

  const onSubmit = handleSubmit(async (data) => {
    setError(null);
    const result = await postJson("/api/contact", data);
    if (result.ok) setSent(true);
    else setError(result.error);
  });

  if (sent) {
    return (
      <SubmitSuccess title="Received">
        Thank you. We&apos;ll be in touch soon. For anything urgent: {site.email}
      </SubmitSuccess>
    );
  }

  return (
    <>
      <form onSubmit={onSubmit} noValidate className="relative flex flex-col gap-10">
        <div className="grid gap-10 sm:grid-cols-2">
          <Field id="name" label="Name" required error={errors.name?.message}>
            <Input
              id="name"
              autoComplete="name"
              {...fieldA11y("name", errors.name?.message)}
              {...register("name")}
            />
          </Field>
          <Field id="email" label="Email" required error={errors.email?.message}>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              {...fieldA11y("email", errors.email?.message)}
              {...register("email")}
            />
          </Field>
          <Field id="company" label="Company / venue" error={errors.company?.message}>
            <Input id="company" autoComplete="organization" {...register("company")} />
          </Field>
          <Field id="artist" label="Artist of interest" error={errors.artist?.message}>
            <Select id="artist" {...register("artist")}>
              <option value="">— General inquiry —</option>
              {artists.map((a) => (
                <option key={a.slug} value={a.name}>
                  {a.name}
                </option>
              ))}
            </Select>
          </Field>
        </div>
        <Field id="message" label="Message" required error={errors.message?.message}>
          <Textarea
            id="message"
            placeholder="Date, city, venue, what you have in mind."
            {...fieldA11y("message", errors.message?.message)}
            {...register("message")}
          />
        </Field>
        <Honeypot {...register("fax")} />
        <div>
          <Button type="submit" disabled={isSubmitting} cursor="Send">
            {isSubmitting ? "Sending…" : "Send inquiry"}
          </Button>
        </div>
      </form>
      <Toast message={error} onDismiss={() => setError(null)} />
    </>
  );
}
