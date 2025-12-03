"use client";

import React, { useState } from "react";
import { FaPaperPlane } from "react-icons/fa";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useConstantsQuery, SITE as FALLBACK_SITE } from "@/features/constants";
import { useConstantsStore } from "@/features/constants/store/constants-store";

import { RainbowButton } from "../magicui/rainbow-button";
import { HeadingWithIcon } from "../ui/heading";
interface ContactProps {
  title?: string;
  description?: string;
}

const CONTACT = {
  title: "Contact Me",
  description:
    "I am available for questions, feedback, or collaboration opportunities. Let me know how can I help!",
};

const Contact = (props: ContactProps) => {
  // Fetch constants from database
  const { data: constantsData } = useConstantsQuery();
  const storeSiteConfig = useConstantsStore((state) => state.siteConfig);

  // Use query data, store data, or fallback
  const siteConfig = constantsData?.siteConfig || storeSiteConfig;

  const title =
    props.title || siteConfig?.section?.contact?.title || CONTACT.title;

  const description =
    props.description ||
    siteConfig?.section?.contact?.description ||
    CONTACT.description;

  const icon =
    siteConfig?.section?.contact?.icon || FALLBACK_SITE.section.contact.icon;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      const formData = {
        firstname: (document.getElementById("firstname") as HTMLInputElement)
          .value,
        lastname: (document.getElementById("lastname") as HTMLInputElement)
          .value,
        email: (document.getElementById("email") as HTMLInputElement).value,
        subject: (document.getElementById("subject") as HTMLInputElement).value,
        message: (document.getElementById("message") as HTMLTextAreaElement)
          .value,
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        setSubmitStatus("success");
        // Reset form
        (document.getElementById("firstname") as HTMLInputElement).value = "";
        (document.getElementById("lastname") as HTMLInputElement).value = "";
        (document.getElementById("email") as HTMLInputElement).value = "";
        (document.getElementById("subject") as HTMLInputElement).value = "";
        (document.getElementById("message") as HTMLTextAreaElement).value = "";
      } else {
        setSubmitStatus("error");
        setErrorMessage(
          result.error || "Something went wrong. Please try again."
        );
      }
    } catch {
      setSubmitStatus("error");
      setErrorMessage(
        "Network error. Please check your connection and try again."
      );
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
                <Label htmlFor="firstname">First Name</Label>
                <Input type="text" id="firstname" placeholder="First Name" />
              </div>
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="lastname">Last Name</Label>
                <Input type="text" id="lastname" placeholder="Last Name" />
              </div>
            </div>
            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="email">Email</Label>
              <Input type="email" id="email" placeholder="Email" required />
            </div>
            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="subject">Subject</Label>
              <Input type="text" id="subject" placeholder="Subject" />
            </div>
            <div className="grid w-full gap-1.5">
              <Label htmlFor="message">Message</Label>
              <Textarea placeholder="Type your message here." id="message" />
            </div>

            {/* Status Messages */}
            {submitStatus === "success" && (
              <div className="rounded-md bg-green-50 p-4 text-green-800">
                Message sent successfully! I&apos;ll get back to you soon.
              </div>
            )}
            {submitStatus === "error" && (
              <div className="rounded-md bg-red-50 p-4 text-red-800">
                {errorMessage}
              </div>
            )}

            <RainbowButton
              type="submit"
              className="w-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send Message"}
              <FaPaperPlane className="size-3 ml-1" />
            </RainbowButton>
          </form>
        </div>
      </div>
    </section>
  );
};

export { Contact };
