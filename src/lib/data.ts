import { supabase, getImageUrl } from "./supabase";

export interface Service {
  id: string;
  name: string;
  slug: string;
  summary: string;
  sort_order: number;
}

export interface Project {
  id: string;
  title: string;
  client: string | null;
  year: number | null;
  service_id: string | null;
  description: string | null;
  featured: boolean;
  sort_order: number;
  cover_url?: string;
  service?: Service;
}

export interface ProjectMedia {
  id: string;
  project_id: string;
  storage_path: string;
  alt_text: string | null;
  is_cover: boolean;
  type: "image" | "video";
  sort_order: number;
}

// Tile color/size variants for the asymmetric grid
const TILE_VARIANTS = [
  { color: "ink", size: "tile-a" },
  { color: "olive", size: "tile-b" },
  { color: "paper", size: "tile-c" },
  { color: "orange", size: "tile-d" },
  { color: "blue", size: "tile-e" },
  { color: "paper", size: "tile-f" },
];

export async function getServices(): Promise<Service[]> {
  const { data, error } = await supabase
    .from("services")
    .select("*")
    .order("sort_order");

  if (error) {
    console.error("Error fetching services:", error);
    return [];
  }
  return data ?? [];
}

export async function getFeaturedProjects(): Promise<
  (Project & { variant: { color: string; size: string } })[]
> {
  const { data, error } = await supabase
    .from("projects")
    .select(
      `
      *,
      service:services(*),
      images:project_media(*)
    `
    )
    .eq("featured", true)
    .order("sort_order")
    .limit(6);

  if (error) {
    console.error("Error fetching projects:", error);
    return [];
  }

  return (data ?? []).map((p, i) => {
    const cover = (p.images as ProjectMedia[])?.find((img) => img.is_cover);
    return {
      ...p,
      cover_url: cover ? getImageUrl(cover.storage_path) : undefined,
      variant: TILE_VARIANTS[i % TILE_VARIANTS.length],
    };
  });
}
