import type { Prisma } from "@prisma/client";

// What anyone may see about a member. Routes that need no sign-in must use
// these lists, never `include` on a user, so reset tokens, login emails,
// member ids and ORCID tokens cannot slip into a response.
export const publicProfileSelect = {
  id: true,
  fullName: true,
  chineseName: true,
  title: true,
  avatar: true,
  bio: true,
  interests: true,
  education: true,
  showInTeam: true,
  teamOrder: true,
  office: true,
  website: true,
  github: true,
  linkedin: true,
  googleScholar: true,
  researchGate: true,
  orcidId: true,
  orcidEnabled: true,
  orcidSyncedAt: true,
  publicationCount: true,
  projectCount: true,
  citationCount: true,
  hIndex: true,
} satisfies Prisma.ProfileSelect;
