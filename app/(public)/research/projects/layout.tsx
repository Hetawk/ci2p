import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects - CI2P Research Lab | University of Jinan",
  description: "Research projects of the CI2P Research Lab at University of Jinan.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
