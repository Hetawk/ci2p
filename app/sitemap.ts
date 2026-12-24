import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

const PAGES = [
  "",
  "/research/projects",
  "/papers",
  "/team",
  "/about",
  "/contact",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = PAGES.map((path) => ({ url: `${SITE_URL}${path}` }));
  try {
    const [projects, papers, members] = await Promise.all([
      prisma.project.findMany({
        where: { isPublished: true },
        select: { id: true },
      }),
      prisma.publication.findMany({
        where: { isPublished: true },
        select: { id: true },
      }),
      prisma.user.findMany({
        where: { active: true, profile: { showInTeam: true } },
        select: { id: true },
      }),
    ]);
    return [
      ...pages,
      ...projects.map((p) => ({ url: `${SITE_URL}/research/projects/${p.id}` })),
      ...papers.map((p) => ({ url: `${SITE_URL}/papers/${p.id}` })),
      ...members.map((m) => ({ url: `${SITE_URL}/team/${m.id}` })),
    ];
  } catch (error) {
    console.error("Sitemap: database not reachable", error);
    return pages;
  }
}
