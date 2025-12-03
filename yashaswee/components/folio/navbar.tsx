"use client";

import { Book, Menu } from "lucide-react";
import { getCldImageUrl } from "next-cloudinary";
import {
  FaDownload,
  FaHome,
  FaCode,
  FaTrophy,
  FaStar,
  FaComments,
  FaQuestionCircle,
} from "react-icons/fa";
import Image from "next/image";
import { useState } from "react";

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
import { EDUCATOR, SITE } from "@/features/constants";
import { FEATURED_PROJECTS } from "@/features/projects";
import { Highlight, HIGHLIGHTS } from "@/features/highlights";
import {
  Achievement,
  ACHIEVEMENTS,
  useAchievementsQuery,
  useAchievementsStore,
} from "@/features/achievements";
import { Project } from "@/types";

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

const avatar = [
  {
    imageUrl: getCldImageUrl({
      src: EDUCATOR.image,
      width: 40,
      height: 40,
      crop: "fill",
      gravity: "face",
      quality: "auto",
      format: "auto",
    }),
    profileUrl: EDUCATOR.socialLinks[0].href,
  },
];

// Helper: map project to menu item
const projectToMenuItem = (project: Project): MenuItem => ({
  title: project.title,
  url: "#projects", // All go to #projects section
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

const highightToMenuItem = (highlight: Highlight): MenuItem => ({
  title: highlight.title,
  url: "#highlights",
  description: highlight.description,
  image: highlight.image,
});

const achievementToMenuItem = (achievement: Achievement): MenuItem => ({
  title: achievement.title,
  url: "#achievements",
  description: achievement.description,
  image: achievement.image,
});

const Navbar = ({
  logo = {
    url: SITE.url,
    src: EDUCATOR.image,
    alt: "logo",
    title: EDUCATOR.fullName,
  },
  // menu is now generated below, not passed as prop
  auth = {
    login: { title: "Contact Me", url: "#contact" },
    signup: { title: "Download Resume", url: "/Yashaswee_Kesharwani_CV.pdf" },
  },
}: Navbar1Props) => {
  // Fetch achievements from database
  const { data: queryData, isLoading: achievementsLoading } =
    useAchievementsQuery({
      public: true,
      featured: true,
    });

  // Get items from Zustand store or use query data/fallback
  const storeItems = useAchievementsStore((state) => state.items);
  const achievements =
    queryData || (storeItems.length > 0 ? storeItems : ACHIEVEMENTS);

  // Build menu dynamically
  const menu: MenuItem[] = [
    { title: "Home", url: "#", menuIcon: <FaHome /> },
    {
      title: "Projects",
      url: "#projects",
      menuIcon: <FaCode />,
      items: FEATURED_PROJECTS.filter(
        (project) => project.featured === true
      ).map(projectToMenuItem),
    },
    {
      title: "Achievements",
      url: "#achievements",
      menuIcon: <FaTrophy />,
      items: achievements
        .filter((achievement) => achievement.featured === true)
        .map(achievementToMenuItem),
    },
    {
      title: "Highlights",
      url: "#highlights",
      menuIcon: <FaStar />,
      items: HIGHLIGHTS.filter((highlight) => highlight.featured === true).map(
        highightToMenuItem
      ),
    },
    {
      title: "Testimonials",
      url: "#testimonial",
      menuIcon: <FaComments />,
    },
    {
      title: "FAQ",
      url: "#faq",
      menuIcon: <FaQuestionCircle />,
    },
  ];

  return (
    <section className="sticky top-0 z-50 w-full bg-background p-4">
      <div className="container">
        {/* Desktop Menu */}
        <nav className="hidden justify-between lg:flex">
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
                  &lt;Stellar/&gt;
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
            <AnimatedThemeToggler className="h-9 px-3 rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground" />
          </div>
        </nav>

        {/* Mobile Menu */}
        <div className="block lg:hidden">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <span className="flex items-center gap-2">
              <AvatarCircles
                numPeople={0}
                avatarUrls={avatar}
                className="max-h-8"
              />
            </span>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="size-4" />
                </Button>
              </SheetTrigger>
              <SheetContent className="overflow-y-auto">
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
                          {EDUCATOR.fullName}
                        </span>
                        <span className="text-xs italic text-muted-foreground">
                          &lt;Stellar/&gt;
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
                    {menu.map((item) => renderMobileMenuItem(item))}
                  </Accordion>

                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-2">
                      <Button asChild variant="outline" className="flex-1">
                        <a href={auth.login.url}>{auth.login.title}</a>
                      </Button>
                      <div className="rounded-sm border border-input bg-background hover:bg-accent hover:text-accent-foreground">
                        <AnimatedThemeToggler className="h-9 px-3 rounded-sm" />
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
    </section>
  );
};

const renderMenuItem = (item: MenuItem) => {
  if (item.items && item.items.length > 0) {
    return (
      <NavigationMenuItem key={item.title}>
        <NavigationMenuTrigger className="inline-flex items-center gap-2">
          {item.menuIcon && item.menuIcon}
          {item.title}
        </NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] navbar-scrollbar">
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
        className="bg-background hover:bg-muted hover:text-accent-foreground group inline-flex h-10 w-max items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors"
      >
        <span className="flex items-center">{item.menuIcon}</span>
        {item.title}
      </NavigationMenuLink>
    </NavigationMenuItem>
  );
};

const renderMobileMenuItem = (item: MenuItem) => {
  if (item.items && item.items.length > 0) {
    return (
      <AccordionItem key={item.title} value={item.title} className="border-b-0">
        <AccordionTrigger className="text-md py-0 font-semibold hover:no-underline w-full justify-between">
          <div className="inline-flex items-center gap-2">
            {item.menuIcon && item.menuIcon}
            {item.title}
          </div>
        </AccordionTrigger>
        <AccordionContent className="mt-2">
          {item.items.map((subItem) => (
            <SubMenuLink key={subItem.title} item={subItem} />
          ))}
        </AccordionContent>
      </AccordionItem>
    );
  }

  return (
    <div key={item.title} className="w-full">
      <a
        href={item.url}
        className="text-md font-semibold inline-flex items-center gap-2 w-full py-2"
      >
        {item.menuIcon && item.menuIcon}
        {item.title}
      </a>
    </div>
  );
};

const SubMenuLink = ({ item }: { item: MenuItem }) => {
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  return (
    <a
      className="hover:bg-muted hover:text-accent-foreground flex select-none flex-row gap-4 rounded-md p-3 leading-none no-underline outline-none transition-colors"
      href={item.url}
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
