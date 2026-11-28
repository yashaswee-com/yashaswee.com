/**
 * Platform Icon Mapping
 * Maps platform strings to React icon components
 */

import {
  FaLinkedinIn,
  FaGithub,
  FaEnvelope,
  FaPhone,
  FaChrome,
  FaMedium,
} from "@/components/icons";

/**
 * Map platform string to React icon component
 */
export function getIconForPlatform(platform: string): React.ReactElement {
  switch (platform.toLowerCase()) {
    case "linkedin":
      return <FaLinkedinIn />;
    case "github":
      return <FaGithub />;
    case "email":
      return <FaEnvelope />;
    case "phone":
      return <FaPhone />;
    case "website":
      return <FaChrome />;
    case "medium":
      return <FaMedium />;
    default:
      return <FaChrome />;
  }
}

/**
 * Convert PersonFromDB socialLinks (with platform) to Person socialLinks (with icon)
 */
export function convertSocialLinksToIcons(
  socialLinks: Array<{
    platform: string;
    href: string;
    label: string;
    description?: string;
  }>
): Array<{
  icon: React.ReactElement;
  href: string;
  label: string;
  description: string;
}> {
  return socialLinks.map((link) => ({
    icon: getIconForPlatform(link.platform),
    href: link.href,
    label: link.label,
    description: link.description || "",
  }));
}
