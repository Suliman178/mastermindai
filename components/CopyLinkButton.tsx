"use client";

import { useState } from "react";

/** Copies a URL to the clipboard with a brief "Copied" confirmation. */
export default function CopyLinkButton({
  url,
  label = "Copy verification link",
  className = "",
}: {
  url: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      className={className}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(url);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          /* clipboard unavailable — the link is also visible on the page */
        }
      }}
    >
      {copied ? "✓ Copied" : label}
    </button>
  );
}
