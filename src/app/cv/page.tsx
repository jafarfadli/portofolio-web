import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CvDocument } from "@/components/cv/CvDocument";
import { CvFit } from "@/components/cv/CvFit";
import { PrintButton } from "@/components/cv/PrintButton";
import { Icon } from "@/components/Icon";
import { getCvContent } from "@/content/cv";
import { getDb } from "@/db/client";
import { fullName } from "@/lib/name";
import { isAdminRole } from "@/lib/role";
import "./cv.css";

export const dynamic = "force-dynamic";

// The CV is the owner's to print and send, not a public download (owner, 2026-12-04): only the editor's address
// (ROLE=admin, tailnet only) serves it, and the public site answers 404.

export function generateMetadata(): Metadata {
  if (!isAdminRole()) notFound();
  const cv = getCvContent(getDb());
  return { title: cv ? `${fullName(cv.profile)}, CV` : "CV" };
}

export default function CvPage() {
  if (!isAdminRole()) notFound();
  const cv = getCvContent(getDb());
  if (!cv) notFound();
  return (
    <div className="cv-page">
      <div className="cv-bar">
        <Link className="cv-back" href="/"><Icon name="left" />Back to the site</Link>
        <span className="note">Generated from the same records as the site.</span>
        <PrintButton />
      </div>
      <main className="cv-stage">
        <CvFit />
        <CvDocument cv={cv} />
      </main>
    </div>
  );
}
