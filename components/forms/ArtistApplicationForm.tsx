"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { SubmitSuccess } from "@/components/forms/SubmitSuccess";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { Button } from "@/components/ui/Button";
import { Checkbox, Field, fieldA11y, Honeypot, Input, Select, Textarea } from "@/components/ui/FormField";
import { Toast } from "@/components/ui/Toast";
import { site } from "@/content/site";
import { ease } from "@/lib/motion";
import { postJson } from "@/lib/post-json";
import { applicationSchema, linkPlatforms, MAX_LINKS } from "@/lib/schemas";

export function ArtistApplicationForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      artistName: "",
      contactName: "",
      email: "",
      phone: "",
      genres: "",
      // Empty on purpose: useFieldArray mints random ids, which must not run during prerender.
      links: [],
      basedIn: "",
      bio: "",
      pressKit: "",
      consent: false,
      fax: "",
    },
  });
  const links = useFieldArray({ control, name: "links" });

  const onSubmit = handleSubmit(async (data) => {
    setError(null);
    const result = await postJson("/api/apply", data);
    if (result.ok) {
      setSent(true);
      window.scrollTo({ top: 0 });
    } else setError(result.error);
  });

  if (sent) {
    return (
      <SubmitSuccess
        title="Application received"
        action={<AnimatedLink href="/">Back to BUTIK®</AnimatedLink>}
      >
        Thank you. We listen to everything. If it fits, we&apos;ll reach out. Questions:{" "}
        {site.email}
      </SubmitSuccess>
    );
  }

  return (
    <>
      <form onSubmit={onSubmit} noValidate className="relative flex flex-col gap-16">
        <fieldset className="grid gap-10 sm:grid-cols-2">
          <legend className="eyebrow text-paper mb-10">01 — You</legend>
          <Field
            id="artistName"
            label="Artist / project name"
            required
            error={errors.artistName?.message}
          >
            <Input
              id="artistName"
              {...fieldA11y("artistName", errors.artistName?.message)}
              {...register("artistName")}
            />
          </Field>
          <Field id="contactName" label="Contact name" required error={errors.contactName?.message}>
            <Input
              id="contactName"
              autoComplete="name"
              {...fieldA11y("contactName", errors.contactName?.message)}
              {...register("contactName")}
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
          <Field id="phone" label="Phone / WhatsApp" error={errors.phone?.message}>
            <Input id="phone" type="tel" autoComplete="tel" {...register("phone")} />
          </Field>
          <Field
            id="genres"
            label="Genre(s) / style"
            hint="Comma separated"
            error={errors.genres?.message}
          >
            <Input
              id="genres"
              placeholder="Deep house, ambient"
              {...fieldA11y("genres", errors.genres?.message, true)}
              {...register("genres")}
            />
          </Field>
          <Field id="basedIn" label="Based in" error={errors.basedIn?.message}>
            <Input id="basedIn" placeholder="City, country" {...register("basedIn")} />
          </Field>
        </fieldset>

        <fieldset className="flex flex-col gap-6">
          <legend className="eyebrow text-paper mb-10">02 — Your sound</legend>
          <ul className="flex flex-col gap-6">
            <AnimatePresence initial={false}>
              {links.fields.map((field, i) => {
                const urlError = errors.links?.[i]?.url?.message;
                return (
                  <motion.li
                    key={field.id}
                    className="grid grid-cols-[8.5rem_1fr_auto] items-end gap-4"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.5, ease: ease.out }}
                  >
                    <Field id={`links.${i}.platform`} label={i === 0 ? "Platform" : " "}>
                      <Select id={`links.${i}.platform`} {...register(`links.${i}.platform`)}>
                        {linkPlatforms.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </Select>
                    </Field>
                    <Field id={`links.${i}.url`} label={i === 0 ? "Link" : " "} error={urlError}>
                      <Input
                        id={`links.${i}.url`}
                        type="url"
                        inputMode="url"
                        placeholder="https://"
                        {...fieldA11y(`links.${i}.url`, urlError)}
                        {...register(`links.${i}.url`)}
                      />
                    </Field>
                    <button
                      type="button"
                      onClick={() => links.remove(i)}
                      className="text-mist hover:text-signal mb-3 text-sm transition-colors"
                      aria-label={`Remove link ${i + 1}`}
                    >
                      Remove
                    </button>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>
          {links.fields.length < MAX_LINKS && (
            <button
              type="button"
              onClick={() =>
                links.append({
                  platform: links.fields.length === 0 ? "Spotify" : "Instagram",
                  url: "",
                })
              }
              className="hover:text-signal self-start text-sm transition-colors"
            >
              <span aria-hidden className="font-extralight">
                ({" "}
              </span>
              + Add a link
              <span aria-hidden className="font-extralight">
                {" "}
                )
              </span>
            </button>
          )}
          <Field
            id="pressKit"
            label="Press kit / EPK link"
            hint="A link (Drive, Dropbox, website). No uploads."
            error={errors.pressKit?.message}
            className="mt-4"
          >
            <Input
              id="pressKit"
              type="url"
              inputMode="url"
              placeholder="https://"
              {...fieldA11y("pressKit", errors.pressKit?.message, true)}
              {...register("pressKit")}
            />
          </Field>
        </fieldset>

        <fieldset className="flex flex-col gap-10">
          <legend className="eyebrow text-paper mb-10">03 — Your story</legend>
          <Field id="bio" label="Short bio / message" required error={errors.bio?.message}>
            <Textarea
              id="bio"
              placeholder="Who you are, what you're working on, why BUTIK®."
              {...fieldA11y("bio", errors.bio?.message)}
              {...register("bio")}
            />
          </Field>
          <Checkbox
            id="consent"
            label={
              <>
                I agree that BUTIK® may store these details to review my application and contact me
                about it.
                <span aria-hidden className="text-signal">
                  {" "}
                  *
                </span>
              </>
            }
            error={errors.consent?.message}
            {...fieldA11y("consent", errors.consent?.message)}
            {...register("consent")}
          />
        </fieldset>

        <Honeypot {...register("fax")} />

        <div>
          <Button type="submit" disabled={isSubmitting} cursor="Apply">
            {isSubmitting ? "Sending…" : "Send application"}
          </Button>
        </div>
      </form>
      <Toast message={error} onDismiss={() => setError(null)} />
    </>
  );
}
