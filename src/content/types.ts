// Content model. Mirrors the shape of future Lovable Cloud tables so the data source can be swapped
// (see src/lib/content.ts) without touching pages or components.

export type PublishStatus = "draft" | "published" | "archived";
export type ProjectStatus = "planned" | "ongoing" | "completed";

export interface ContentBlock {
  /** Section is shown publicly only when published is true and body has text. */
  published: boolean;
  title: string;
  body: string;
}

export interface TeamMember {
  name: string;
  role: string;
  photoUrl?: string;
  bio?: string;
}

export interface Organisation {
  name: string;
  established: number;
  location: string;
  heroHeadline: string;
  heroDescription: string;
  motto: string;
  philosophy: string;
  background: ContentBlock;
  whoWeAre: ContentBlock;
  mission: ContentBlock;
  vision: ContentBlock;
  objectives: { published: boolean; items: string[] };
  coreValues: { published: boolean; items: { title: string; description?: string }[] };
  focusAreas: {
    published: boolean;
    provisional?: boolean;
    items: { title: string; description?: string }[];
  };
  impactStats: { published: boolean; items: { value: string; label: string }[] };
  leadership: { published: boolean; members: TeamMember[] };
  contact: { email?: string; phone?: string };
  social: { label: string; url: string }[];
}

export interface NewsArticle {
  slug: string;
  title: string;
  publishStatus: PublishStatus;
  summary?: string;
  body?: string;
  category?: string;
  coverImageUrl?: string;
  publishedAt?: string;
}

export interface Project {
  slug: string;
  title: string;
  publishStatus: PublishStatus;
  coverImageUrl?: string;
  shortDescription?: string;
  category?: string;
  location?: string;
  status?: ProjectStatus;
  school?: string;
  beneficiaries?: { approximate: boolean; count: number; group: string };
  frequency?: string;
  fullDescription?: string;
  objectives?: string[];
  activities?: string[];
  outcomes?: string[];
  startDate?: string; // ISO date
  endDate?: string; // ISO date
  gallery?: { url: string; caption?: string }[];
  featured?: boolean;
}
