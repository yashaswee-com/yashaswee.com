import { createSupabaseCollectionRepository } from "@/lib/data-access/supabase-repository";
import type { FooterSection } from "@/types";
import type { Database } from "@/types/supabase";

type FooterSectionRow = Database["public"]["Tables"]["footer_sections"]["Row"];
type FooterLinkRow = Database["public"]["Tables"]["footer_links"]["Row"];
type FooterSectionWithLinks = FooterSectionRow & {
  footer_links: FooterLinkRow[];
};

const repository = createSupabaseCollectionRepository<
  FooterSectionWithLinks,
  FooterSection
>({
  resource: "footer",
  query: (client) =>
    client
      .from("footer_sections")
      .select("*, footer_links (*)")
      .order("display_order", { ascending: true })
      .returns<FooterSectionWithLinks[]>(),
  map: (row) => ({
    title: row.title,
    links: row.footer_links
      .toSorted((a, b) => a.display_order - b.display_order)
      .map((link) => ({
        name: link.name,
        href: link.href,
        icon: undefined,
      })),
  }),
});

export const fetchFooter = repository.browser;
export const fetchFooterServer = repository.server;
