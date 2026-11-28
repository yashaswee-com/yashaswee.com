"use client";

import * as React from "react";
import * as AvatarPrimitive from "@radix-ui/react-avatar";

import { cn } from "@/lib/utils";

function Avatar({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root>) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      className={cn(
        "relative flex size-8 shrink-0 overflow-hidden rounded-full",
        className
      )}
      {...props}
    />
  );
}

function AvatarImage({
  className,
  alt,
  src,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  const optimizedSrc =
    typeof src === "string" && src.includes("res.cloudinary.com")
      ? src.replace(
          /\/image\/upload\/(?:[^/]+\/)?(?=v\d+\/)/,
          "/image/upload/c_fill,w_96,h_96,g_auto/f_auto/q_auto/"
        )
      : src;

  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn("aspect-square size-full object-contain", className)}
      alt={alt || ""}
      src={optimizedSrc}
      {...props}
    />
  );
}

function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "bg-muted flex size-full items-center justify-center rounded-full",
        className
      )}
      {...props}
    />
  );
}

export { Avatar, AvatarImage, AvatarFallback };
