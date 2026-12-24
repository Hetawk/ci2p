import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resources - CI2P Research Lab | University of Jinan",
  description: "Computing, equipment and data resources of the CI2P Research Lab.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
