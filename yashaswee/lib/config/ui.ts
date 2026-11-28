export const socialSharing = {
  display: true,
  platforms: {
    linkedin: true,
    twitter: true,
    facebook: false,
    whatsapp: true,
    email: true,
    copyLink: true,
  },
} as const;

export const textLengths = {
  short: 50,
  medium: 150,
  long: 300,
  extraLong: 500,
  cardDescription: 120,
  testimonial: 500,
  projectDescription: 200,
  achievementDescription: 180,
  faqAnswer: 500,
  timelineContent: 100,
  accordionContent: 400,
} as const;
