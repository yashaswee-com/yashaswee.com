import { createSupabaseCollectionRepository } from "@/lib/data-access/supabase-repository";
import type { CertificationItem } from "@/types";
import type { Database } from "@/types/supabase";

type CertificationRow = Database["public"]["Tables"]["certifications"]["Row"];

interface CertificationFilters {
  public?: boolean;
  featured?: boolean;
  limit?: number;
}

const repository = createSupabaseCollectionRepository<
  CertificationRow,
  CertificationItem,
  CertificationFilters
>({
  resource: "certifications",
  query: (client, options) => {
    let query = client
      .from("certifications")
      .select("*")
      .order("priority", { ascending: false });

    if (options?.public !== undefined) {
      query = query.eq("public", options.public);
    }
    if (options?.featured !== undefined) {
      query = query.eq("featured", options.featured);
    }
    if (options?.limit) {
      query = query.limit(options.limit);
    }

    return query;
  },
  map: (row) => ({
    id: row.id,
    title: row.title,
    description: row.description ?? "",
    image: row.image ?? "",
    organization: row.organization ?? "",
    logo: row.logo ?? "",
    verificationUrl: row.verification_url ?? "",
    dateOfCompletion: row.date_of_completion ?? "",
    public: row.public ?? true,
    featured: row.featured ?? false,
    priority: row.priority ?? 0,
  }),
});

export const fetchCertifications = repository.browser;
export const fetchCertificationsServer = repository.server;
