"use client";

import { useEffect, useRef, useState } from "react";

export default function CopyEmail({ email }) {
  const [state, setState] = useState("idle");
  const timer = useRef(null);

  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
    },
    []
  );

  const copy = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard unavailable");
      }
      await navigator.clipboard.writeText(email);
      setState("copied");
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setState("idle"), 2200);
    } catch {
      setState("failed");
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setState("idle"), 3200);
    }
  };

  return (
    <span className="copy-email">
      <button
        type="button"
        className="copy-btn"
        onClick={copy}
        aria-label={`Copy email address ${email}`}
      >
        {state === "copied" ? "Copied" : "Copy"}
      </button>
      <span className="copy-status" role="status" aria-live="polite">
        {state === "copied"
          ? "Email address copied."
          : state === "failed"
            ? "Copy unavailable. Select the address instead."
            : ""}
      </span>
    </span>
  );
}
