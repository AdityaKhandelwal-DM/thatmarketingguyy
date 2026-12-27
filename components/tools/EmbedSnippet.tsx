"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/** "Use this calculator on your site": the iframe snippet with a copy button.
 *  The credit link sits outside the iframe as plain HTML, so it is the host
 *  page's own link to the tool page. */
export function EmbedSnippet({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="bg-bg-light border border-border rounded-card p-5 md:p-6">
      <h2 className="text-[18px] font-bold text-text-primary">Use this calculator on your site</h2>
      <p className="text-[14px] text-text-secondary mt-1">Paste this code into any page or blog post.</p>
      <pre className="mt-4 bg-white border border-border rounded-xl px-4 py-3 text-[12.5px] text-text-primary whitespace-pre-wrap break-all font-mono max-h-48 overflow-auto">{code}</pre>
      <button
        type="button"
        onClick={() => {
          navigator.clipboard?.writeText(code);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        }}
        className="mt-4 inline-flex items-center gap-2 bg-primary text-white rounded-btn px-5 py-2.5 text-[14px] font-semibold hover:bg-primary-dark"
      >
        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />} {copied ? "Copied" : "Copy code"}
      </button>
    </div>
  );
}
