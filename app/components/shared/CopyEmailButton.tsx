"use client";

import clsx from "clsx";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { contactEmail } from "@/app/lib/constants";

type CopyEmailButtonProps = {
  className?: string;
}

export default function CopyEmailButton({ className }: CopyEmailButtonProps) {

  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
      window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contactEmail}`;
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        className={clsx(
          "cursor-pointer inline-flex items-center gap-1.5 min-h-9 px-3 rounded-lg text-sm font-medium transition-colors",
          copied ? "text-primary bg-primary/10" : "text-muted-foreground bg-secondary hover:text-primary hover:bg-primary/10",
          className
        )}
      >
        {copied ? <Check className="copy-email-check w-4 h-4" aria-hidden="true"/> : <Copy className="w-4 h-4" aria-hidden="true"/>}
        {copied ? "Copied" : "Copy email"}
      </button>
      <span role="status" className="sr-only">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </>
  );
}
