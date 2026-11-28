"use client";

import React, { useState } from "react";
import { FaPaperPlane } from "react-icons/fa";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useConstantsQuery, SITE as FALLBACK_SITE } from "@/features/constants";
import { useConstantsStore } from "@/features/constants/store/constants-store";
import { useLocale } from "@/components/providers/locale-provider";
import { FormState } from "@/lib/enums";

import { RainbowButton } from "../magicui/rainbow-button";
import { HeadingWithIcon } from "../ui/heading";
interface ContactProps {
  title?: string;
  description?: string;
}

const Contact = (props: ContactProps) => {
  const { content } = useLocale();
  // Fetch constants from database
  const { data: constantsData } = useConstantsQuery();
  const storeSiteConfig = useConstantsStore((state) => state.siteConfig);

  // Use query data, store data, or fallback
  const siteConfig = constantsData?.siteConfig || storeSiteConfig;

  const title =
    props.title ??
    content.contact.title ??
    siteConfig?.section?.contact?.title ??
    FALLBACK_SITE.section.contact.title;

  const description =
    props.description ??
    content.contact.description ??
    siteConfig?.section?.contact?.description ??
    FALLBACK_SITE.section.contact.description;

  const icon =
    siteConfig?.section?.contact?.icon || FALLBACK_SITE.section.contact.icon;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<FormState>(FormState.Idle);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setIsSubmitting(true);
    setSubmitStatus(FormState.Submitting);
    setErrorMessage("");

    try {
      const values = new FormData(form);
      const formData = Object.fromEntries(values);

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        setSubmitStatus(FormState.Success);
        form.reset();
      } else {
        setSubmitStatus(FormState.Error);
        setErrorMessage(result.error || content.contact.failure);
      }
    } catch {
      setSubmitStatus(FormState.Error);
      setErrorMessage(content.contact.network);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-8">
      <div className="container">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 lg:flex-row lg:gap-20">
          <div className="mx-auto flex max-w-sm flex-col justify-between gap-10">
            <div className="text-center lg:text-left">
              <HeadingWithIcon
                icon={icon}
                className="mb-2 text-5xl font-semibold lg:mb-1 lg:text-6xl"
              >
                {title}
              </HeadingWithIcon>
              <p className="text-muted-foreground italic">{description}</p>
            </div>
          </div>
          <form
            onSubmit={handleSubmit}
            className="mx-auto flex max-w-3xl flex-col gap-6 rounded-lg border p-10"
          >
            <div className="flex gap-4">
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="firstname">{content.contact.firstName}</Label>
                <Input
                  type="text"
                  id="firstname"
                  name="firstname"
                  placeholder={content.contact.firstName}
                />
              </div>
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="lastname">{content.contact.lastName}</Label>
                <Input
                  type="text"
                  id="lastname"
                  name="lastname"
                  placeholder={content.contact.lastName}
                />
              </div>
            </div>
            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="email">{content.contact.email}</Label>
              <Input
                type="email"
                id="email"
                name="email"
                placeholder={content.contact.email}
                required
              />
            </div>
            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="subject">{content.contact.subject}</Label>
              <Input
                type="text"
                id="subject"
                name="subject"
                placeholder={content.contact.subject}
              />
            </div>
            <div className="grid w-full gap-1.5">
              <Label htmlFor="message">{content.contact.message}</Label>
              <Textarea
                placeholder={content.contact.messagePlaceholder}
                id="message"
                name="message"
              />
            </div>

            {/* Status Messages */}
            {submitStatus === FormState.Success && (
              <div className="rounded-md bg-green-50 p-4 text-green-800">
                {content.contact.success}
              </div>
            )}
            {submitStatus === FormState.Error && (
              <div className="rounded-md bg-red-50 p-4 text-red-800">
                {errorMessage}
              </div>
            )}

            <RainbowButton
              type="submit"
              className="w-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? content.contact.sending : content.contact.send}
              <FaPaperPlane className="size-3 ml-1" />
            </RainbowButton>
          </form>
        </div>
      </div>
    </section>
  );
};

export { Contact };
