"use client";

import { cn } from "@/lib/utils";
import { CldImageWrapper } from "@/components/ui/cld-image";

interface Avatar {
  imageUrl: string;
  profileUrl: string;
  alt?: string;
}
interface AvatarCirclesProps {
  className?: string;
  numPeople?: number;
  avatarUrls: Avatar[];
}

export const AvatarCircles = ({
  numPeople,
  className,
  avatarUrls,
}: AvatarCirclesProps) => {
  return (
    <div className={cn("z-10 flex -space-x-4 rtl:space-x-reverse", className)}>
      {avatarUrls.map((url, index) => (
        <a
          key={index}
          href={url.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <CldImageWrapper
            src={url.imageUrl}
            className="h-10 w-10 rounded-full border-2 border-white dark:border-gray-800"
            width={56}
            height={56}
            alt={url.alt ?? "Yashaswee Kesharwani"}
          />
        </a>
      ))}
      {(numPeople ?? 0) > 0 && (
        <a
          className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-black text-center text-xs font-medium text-white hover:bg-gray-600 dark:border-gray-800 dark:bg-white dark:text-black"
          href=""
        >
          +{numPeople}
        </a>
      )}
    </div>
  );
};
