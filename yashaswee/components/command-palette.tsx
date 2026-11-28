"use client";

import * as React from "react";
import { FileText, Mail, Sun, Moon, Monitor, Keyboard } from "lucide-react";
import { useTheme } from "next-themes";

import { config } from "@/lib/config";
import { portfolioSections } from "@/lib/portfolio/section-registry";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";

export function CommandPalette() {
  const [open, setOpen] = React.useState(false);
  const { setTheme } = useTheme();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "j" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setOpen(false);
    }
  };

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme);
    setOpen(false);
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Search sections..." />
      <CommandList>
        <CommandEmpty>No sections found.</CommandEmpty>
        <CommandGroup heading="Portfolio Sections">
          {portfolioSections.map((section) => {
            const Icon = section.icon;
            return (
              <CommandItem
                key={section.id}
                value={`${section.title} ${section.description} ${section.keywords.join(" ")}`}
                onSelect={() => scrollToSection(section.id)}
                className="flex items-center gap-3"
              >
                <Icon className="h-4 w-4" />
                <div className="flex flex-col">
                  <span className="font-medium">{section.title}</span>
                  <span className="text-xs text-muted-foreground">
                    {section.description}
                  </span>
                </div>
              </CommandItem>
            );
          })}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Quick Actions">
          <CommandItem
            onSelect={() => {
              window.open(config.brand.resumePath, "_blank");
              setOpen(false);
            }}
            className="flex items-center gap-3"
          >
            <FileText className="h-4 w-4" />
            <div className="flex flex-col">
              <span className="font-medium">Download Resume</span>
              <span className="text-xs text-muted-foreground">
                Get my latest Resume
              </span>
            </div>
          </CommandItem>
          <CommandItem
            onSelect={() => {
              window.open("mailto:yashaswee.kesharwani@gmail.com", "_blank");
              setOpen(false);
            }}
            className="flex items-center gap-3"
          >
            <Mail className="h-4 w-4" />
            <div className="flex flex-col">
              <span className="font-medium">Send Email</span>
              <span className="text-xs text-muted-foreground">
                Contact me directly
              </span>
            </div>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Theme">
          <CommandItem
            onSelect={() => handleThemeChange("light")}
            className="flex items-center gap-3"
          >
            <Sun className="h-4 w-4" />
            <div className="flex flex-col">
              <span className="font-medium">Light Theme</span>
              <span className="text-xs text-muted-foreground">
                Switch to light mode
              </span>
            </div>
          </CommandItem>
          <CommandItem
            onSelect={() => handleThemeChange("dark")}
            className="flex items-center gap-3"
          >
            <Moon className="h-4 w-4" />
            <div className="flex flex-col">
              <span className="font-medium">Dark Theme</span>
              <span className="text-xs text-muted-foreground">
                Switch to dark mode
              </span>
            </div>
          </CommandItem>
          <CommandItem
            onSelect={() => handleThemeChange("system")}
            className="flex items-center gap-3"
          >
            <Monitor className="h-4 w-4" />
            <div className="flex flex-col">
              <span className="font-medium">System Theme</span>
              <span className="text-xs text-muted-foreground">
                Use system preference
              </span>
            </div>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Keyboard Shortcuts">
          <CommandItem
            onSelect={() => {}}
            className="flex items-center gap-3 cursor-default"
          >
            <Keyboard className="h-4 w-4" />
            <div className="flex flex-col">
              <span className="font-medium">Theme Toggle</span>
              <span className="text-xs text-muted-foreground">
                Press Cmd+K (Mac) or Ctrl+K (Windows/Linux)
              </span>
            </div>
          </CommandItem>
          <CommandItem
            onSelect={() => {}}
            className="flex items-center gap-3 cursor-default"
          >
            <Keyboard className="h-4 w-4" />
            <div className="flex flex-col">
              <span className="font-medium">Command Palette</span>
              <span className="text-xs text-muted-foreground">
                Press Cmd+J (Mac) or Ctrl+J (Windows/Linux)
              </span>
            </div>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
