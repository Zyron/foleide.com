import type { Metadata } from "next";
import { DraftConsultancyClient } from "@/components/DraftConsultancyClient";

export const metadata: Metadata = {
  alternates: { canonical: "/draft" },
  title: "Draft — AI Engineering & Technology Consulting",
  description:
    "Consulting-first brand prototype for foleide.com: From artificial intelligence to real-world impact. Bilingual EN/NO preview with interactive AI scenario demos.",
};

export default function DraftPage() {
  return <DraftConsultancyClient />;
}
