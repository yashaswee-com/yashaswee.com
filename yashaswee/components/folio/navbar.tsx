"use client";

import { getCldImageUrl } from "next-cloudinary";
import Image from "next/image";
import { useState } from "react";

import { FaDownload } from "@/components/icons";
import { Book, Menu } from "@/components/icons";
import { formatText } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { AudioButton } from "@/components/ui/audio-button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  EDUCATOR as FALLBACK_EDUCATOR,
  SITE as FALLBACK_SITE,
} from "@/features/constants";
import { convertSocialLinksToIcons } from "@/lib/platform-icons";
import { FEATURED_PROJECTS as FALLBACK_FEATURED_PROJECTS } from "@/features/projects";
import { HIGHLIGHTS as FALLBACK_HIGHLIGHTS } from "@/features/highlights";
import { ACHIEVEMENTS } from "@/features/achievements";
import { config } from "@/lib/config";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLocale } from "@/components/providers/locale-provider";
import { usePortfolioNavigation } from "@/hooks/use-portfolio-navigation";
import { portfolioSections } from "@/lib/portfolio/sections";
import type {
  NavigationAchievement,
  NavigationHighlight,
  NavigationPerson,
  NavigationProject,
} from "@/lib/portfolio/types";
import { projectSlug } from "@/lib/portfolio/project-routes";

import { AvatarCircles } from "../magicui/avatar-circles";
import { AnimatedThemeToggler } from "../magicui/animated-theme-toggler";
import { LoadingSkeleton } from "../ui/loading";

interface MenuItem {
  title: string;
  url: string;
  description?: string;
  icon?: React.ReactNode;
  image?: string;
  items?: MenuItem[];
  menuIcon?: React.ReactNode;
}

interface Navbar1Props {
  logo?: {
    url: string;
    src: string;
    alt: string;
    title: string;
  };
  menu?: MenuItem[];
  auth?: {
    login: {
      title: string;
      url: string;
    };
    signup: {
      title: string;
      url: string;
    };
  };
}

// Helper to get avatar from person data
const getAvatarFromPerson = (person: NavigationPerson | null) => {
  if (!person || !person.image) {
    return {
      imageUrl: getCldImageUrl({
        src: FALLBACK_EDUCATOR.image,
        width: 40,
        height: 40,
        crop: "fill",
        gravity: "face",
        quality: "auto",
        format: "auto",
      }),
      profileUrl: FALLBACK_EDUCATOR.socialLinks[0]?.href || "#",
    };
  }

  const socialLinks = convertSocialLinksToIcons(person.socialLinks);
  return {
    imageUrl: getCldImageUrl({
      src: person.image,
      width: 40,
      height: 40,
      crop: "fill",
      gravity: "face",
      quality: "auto",
      format: "auto",
    }),
    profileUrl: socialLinks[0]?.href || "#",
  };
};

// Helper: map project to menu item
const projectToMenuItem = (project: NavigationProject): MenuItem => ({
  title: project.title,
  url: `/projects/${projectSlug(project.title)}`,
  description: project.tagline || project.description,
  icon: project.icon ? (
    <Image
      src={project.icon}
      alt={project.title}
      width={20}
      height={20}
      className="size-5 shrink-0 rounded-sm"
    />
  ) : (
    <Book className="size-5 shrink-0" />
  ),
  image: project.icon,
});

const highightToMenuItem = (highlight: NavigationHighlight): MenuItem => ({
  title: highlight.title,
  url: highlight.url,
  description: highlight.description,
  image: highlight.image,
});

const achievementToMenuItem = (
  achievement: NavigationAchievement
): MenuItem => ({
  title: achievement.title,
  url: achievement.url || "#achievements",
  description: achievement.description,
  image: achievement.image,
});

const Navbar = (props: Navbar1Props) => {
  const { content } = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);
  const handleMobileNavigation = (url: string) => {
    setMobileOpen(false);
    if (!url.startsWith("#")) {
      return;
    }

    window.setTimeout(() => {
      const target = document.querySelector(url);
      if (!target) {
        return;
      }
      window.history.pushState(null, "", url);
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 320);
  };
  const { data: navigation } = usePortfolioNavigation();

  // Use query data, store data, or fallback
  const person = navigation?.person.items[0] ?? null;
  const site = navigation?.site.items[0] ?? null;
  const projects = navigation?.projects.items.length
    ? navigation.projects.items
    : FALLBACK_FEATURED_PROJECTS;
  const highlights = navigation?.highlights.items.length
    ? navigation.highlights.items
    : FALLBACK_HIGHLIGHTS;
  const achievements = navigation?.achievements.items.length
    ? navigation.achievements.items
    : ACHIEVEMENTS;

  // Get avatar from person data
  const avatar = [getAvatarFromPerson(person)];

  // Get logo props
  const logo = props.logo || {
    url: site?.url || FALLBACK_SITE.url,
    src: person?.image || FALLBACK_EDUCATOR.image,
    alt: "Yashaswee Kesharwani",
    title: person?.fullName || FALLBACK_EDUCATOR.fullName,
  };

  // Get auth props
  const auth = props.auth || {
    login: { title: content.nav.contact, url: "#contact" },
    signup: {
      title: content.nav.resume,
      url: config.brand.resumePath,
    },
  };

  const localizedTitles: Record<string, string> = {
    hero: content.nav.home,
    projects: content.nav.projects,
    achievements: content.nav.achievements,
    highlights: content.nav.highlights,
    testimonial: content.nav.testimonials,
    faq: content.nav.faq,
  };
  const nestedItems: Record<string, MenuItem[]> = {
    projects: projects
      .filter((project) => project.featured)
      .map(projectToMenuItem),
    achievements: achievements
      .filter((achievement) => achievement.featured)
      .map(achievementToMenuItem),
    highlights: highlights
      .filter((highlight) => highlight.featured)
      .map(highightToMenuItem),
  };
  const menu: MenuItem[] = portfolioSections
    .filter((section) => section.inMainNavigation)
    .map((section) => {
      const Icon = section.icon;
      return {
        title: localizedTitles[section.id] ?? section.title,
        url: `#${section.id}`,
        items: nestedItems[section.id],
        menuIcon: <Icon />,
      };
    });

  return (
    <section className="relative z-50 w-full border-b bg-background/95 p-4 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container">
        {/* Desktop Menu */}
        <nav className="hidden justify-between xl:flex">
          <div className="flex items-center gap-6">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <AvatarCircles
                numPeople={0}
                avatarUrls={avatar}
                className="max-h-8"
              />

              <div className="flex flex-col">
                <span className="text-lg font-semibold tracking-tighter">
                  {logo.title}
                </span>
                <span className="text-xs italic text-muted-foreground">
                  Software Engineer
                </span>
              </div>
            </div>
            <div className="flex items-center">
              <NavigationMenu>
                <NavigationMenuList>
                  {menu.map((item) => renderMenuItem(item))}
                </NavigationMenuList>
              </NavigationMenu>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button asChild variant="outline" size="sm">
              <a href={auth.login.url}>{auth.login.title}</a>
            </Button>
            <AudioButton asChild size="sm" className="rounded-sm h-9">
              <a href={auth.signup.url} download>
                <FaDownload />
                {auth.signup.title}
              </a>
            </AudioButton>
            <LanguageSwitcher />
            <AnimatedThemeToggler className="flex size-10 shrink-0 items-center justify-center rounded-md border border-input bg-background p-0 hover:bg-accent hover:text-accent-foreground" />
          </div>
        </nav>

        {/* Mobile Menu */}
        <div className="block xl:hidden">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <span className="flex items-center gap-2">
              <AvatarCircles
                numPeople={0}
                avatarUrls={avatar}
                className="max-h-8"
              />
            </span>
            <div className="flex items-center gap-2">
              <LanguageSwitcher />
              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label={content.nav.menu}
                  >
                    <Menu className="size-4" />
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="w-[min(88vw,24rem)] px-0 sm:max-w-sm"
                >
                  <SheetHeader>
                    <SheetTitle>
                      <div className="flex items-center gap-2">
                        <AvatarCircles
                          numPeople={0}
                          avatarUrls={avatar}
                          className="max-h-8"
                        />
                        <div className="flex flex-col">
                          <span className="text-lg font-semibold tracking-tighter">
                            {person?.fullName || FALLBACK_EDUCATOR.fullName}
                          </span>
                          <span className="text-xs italic text-muted-foreground">
                            Software Engineer
                          </span>
                        </div>
                      </div>
                    </SheetTitle>
                  </SheetHeader>
                  <div className="flex flex-col gap-6 p-4">
                    <Accordion
                      type="single"
                      collapsible
                      className="flex w-full flex-col gap-4"
                    >
                      {menu.map((item) =>
                        renderMobileMenuItem(item, handleMobileNavigation, {
                          expand: content.nav.expand,
                        })
                      )}
                    </Accordion>

                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-2">
                        <Button asChild variant="outline" className="flex-1">
                          <a
                            href={auth.login.url}
                            onClick={(event) => {
                              event.preventDefault();
                              handleMobileNavigation(auth.login.url);
                            }}
                          >
                            {auth.login.title}
                          </a>
                        </Button>
                        <div className="size-10 shrink-0 rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground">
                          <AnimatedThemeToggler className="flex size-full items-center justify-center rounded-md p-0" />
                        </div>
                      </div>
                      <AudioButton
                        asChild
                        size="sm"
                        className="rounded-sm border-sm bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 !text-white dark:!text-white [&>a]:!text-white [&>a]:dark:!text-white"
                      >
                        <a
                          href={auth.signup.url}
                          download
                          className="!text-white dark:!text-white"
                        >
                          {auth.signup.title}
                        </a>
                      </AudioButton>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const renderMenuItem = (item: MenuItem) => {
  if (item.items && item.items.length > 0) {
    return (
      <NavigationMenuItem key={item.title}>
        <NavigationMenuTrigger className="inline-flex items-center gap-2 whitespace-nowrap">
          <span className="flex shrink-0 items-center gap-2 [&>svg]:size-4">
            {item.menuIcon}
            <span>{item.title}</span>
          </span>
        </NavigationMenuTrigger>
        <NavigationMenuContent className="navbar-scrollbar">
          <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
            {item.items.map((subItem) => (
              <li key={subItem.title} className="flex-shrink-0">
                <NavigationMenuLink asChild>
                  <SubMenuLink item={subItem} />
                </NavigationMenuLink>
              </li>
            ))}
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
    );
  }

  return (
    <NavigationMenuItem key={item.title}>
      <NavigationMenuLink
        href={item.url}
        className="bg-background hover:bg-muted hover:text-accent-foreground group inline-flex h-10 w-max items-center justify-center gap-2 whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium transition-colors"
      >
        <span className="flex shrink-0 items-center gap-2 [&>svg]:size-4">
          {item.menuIcon}
          <span>{item.title}</span>
        </span>
      </NavigationMenuLink>
    </NavigationMenuItem>
  );
};

const renderMobileMenuItem = (
  item: MenuItem,
  onNavigate: (url: string) => void,
  labels: { expand: string }
) => {
  if (item.items && item.items.length > 0) {
    return (
      <AccordionItem key={item.title} value={item.title} className="border-b-0">
        <div className="flex items-center gap-2">
          <a
            href={item.url}
            onClick={(event) => {
              if (item.url.startsWith("#")) {
                event.preventDefault();
              }
              onNavigate(item.url);
            }}
            className="text-md inline-flex min-w-0 flex-1 items-center gap-2 py-2 font-semibold"
          >
            {item.menuIcon && item.menuIcon}
            <span className="truncate">{item.title}</span>
          </a>
          <AccordionTrigger
            className="w-auto flex-none p-2 hover:no-underline [&>svg]:size-4"
            aria-label={`${labels.expand} ${item.title}`}
          >
            <span className="sr-only">
              {labels.expand} {item.title}
            </span>
          </AccordionTrigger>
        </div>
        <AccordionContent className="mt-2">
          {item.items.map((subItem) => (
            <SubMenuLink
              key={subItem.title}
              item={subItem}
              onNavigate={onNavigate}
            />
          ))}
        </AccordionContent>
      </AccordionItem>
    );
  }

  return (
    <div key={item.title} className="w-full">
      <a
        href={item.url}
        onClick={(event) => {
          if (item.url.startsWith("#")) {
            event.preventDefault();
          }
          onNavigate(item.url);
        }}
        className="text-md font-semibold inline-flex items-center gap-2 w-full py-2"
      >
        {item.menuIcon && item.menuIcon}
        {item.title}
      </a>
    </div>
  );
};

const SubMenuLink = ({
  item,
  onNavigate,
}: {
  item: MenuItem;
  onNavigate?: (url: string) => void;
}) => {
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  return (
    <a
      className="hover:bg-muted hover:text-accent-foreground flex select-none flex-row gap-4 rounded-md p-3 leading-none no-underline outline-none transition-colors"
      href={item.url}
      onClick={(event) => {
        if (item.url.startsWith("#")) {
          event.preventDefault();
        }
        onNavigate?.(item.url);
      }}
    >
      <div className="flex items-center gap-3">
        {item.image ? (
          <div className="relative size-12 shrink-0">
            {imageLoading && !imageError && (
              <LoadingSkeleton className="absolute inset-0 size-12 rounded-lg bg-muted" />
            )}
            <Image
              src={getCldImageUrl({
                src: item.image,
                width: 60,
                height: 60,
                crop: "fill",
                gravity: "auto",
                quality: "auto",
                format: "auto",
              })}
              alt={item.title}
              width={60}
              height={60}
              className={`size-12 rounded-lg object-cover transition-opacity duration-200 ${
                imageLoading
                  ? "opacity-0 absolute inset-0"
                  : "opacity-100 relative"
              }`}
              onLoad={() => setImageLoading(false)}
              onError={() => {
                setImageLoading(false);
                setImageError(true);
              }}
            />
          </div>
        ) : (
          <div className="text-foreground shrink-0">{item.icon}</div>
        )}
      </div>
      <div className="flex-1">
        <div className="text-sm font-semibold">{item.title}</div>
        {item.description && (
          <p className="text-muted-foreground text-sm leading-snug">
            {formatText(item.description, 100)}
          </p>
        )}
      </div>
    </a>
  );
};

export { Navbar };
