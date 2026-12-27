"use client";

import Link from "next/link";
import { useLocale } from "./locale-provider";

const AAF_GATE_URL = "https://github.com/buberlo/aaf-gate";
const LICENSE_URL =
  "https://github.com/buberlo/agent-templates-web/blob/main/LICENSE";

export function SiteFooter() {
  const { dict, href } = useLocale();

  return (
    <footer className="mt-auto border-t border-border py-10 text-sm text-muted">
      <div className="site-shell flex flex-col gap-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {dict.site.name} · {dict.footer.contentFrom}{" "}
            <a
              href="https://github.com/buberlo/agent-templates"
              className="text-link"
              rel="noopener noreferrer"
              target="_blank"
            >
              buberlo/agent-templates
            </a>
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href={href("/catalog")} className="hover:text-foreground">
              {dict.nav.catalog}
            </Link>
            <a
              href="https://github.com/buberlo/agent-templates-web"
              className="hover:text-foreground"
              rel="noopener noreferrer"
              target="_blank"
            >
              {dict.footer.websiteRepo}
            </a>
            <a
              href={LICENSE_URL}
              className="hover:text-foreground"
              rel="noopener noreferrer"
              target="_blank"
            >
              {dict.footer.license}
            </a>
          </div>
        </div>
        <p className="max-w-3xl leading-relaxed">
          <a
            href={AAF_GATE_URL}
            className="text-link"
            rel="noopener noreferrer"
            target="_blank"
          >
            {dict.footer.aafGate}
          </a>
          {" · "}
          {dict.footer.wardenNote}
        </p>
      </div>
    </footer>
  );
}
