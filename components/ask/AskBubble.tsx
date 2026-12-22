"use client";

import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { OPEN_ASK_BUBBLE } from "@/lib/ask/launcher";
import SmartLink from "@/components/ui/SmartLink";
import AskClient from "./AskClient";
import AskLink from "./AskLink";
import styles from "./AskBubble.module.css";

export default function AskBubble({ examples }: { examples: string[] }) {
  const pathname = usePathname();
  const panel = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const dialog = panel.current;
    if (!dialog) return;
    dialog.close();

    function open(event: Event) {
      event.preventDefault();
      setOpened(true);
      if (!dialog?.open) dialog?.showModal();
    }

    window.addEventListener(OPEN_ASK_BUBBLE, open);
    return () => window.removeEventListener(OPEN_ASK_BUBBLE, open);
  }, [pathname]);

  if (pathname === "/ask" || pathname === "/ask/") return null;

  return (
    <div className={styles.shell}>
      <AskLink className={styles.launcher}>
        <span className={styles.mark} aria-hidden="true">
          BN
        </span>
        <span>Ask Boris</span>
      </AskLink>
      <dialog ref={panel} className={styles.panel} aria-labelledby={titleId}>
        <div className={styles.frame}>
          <header className={styles.header}>
            <div>
              <h2 id={titleId}>Ask Boris</h2>
              <p>Answers about my work, with sources.</p>
            </div>
            <form method="dialog">
              <button
                type="submit"
                className={styles.close}
                aria-label="Close Ask Boris"
              >
                ×
              </button>
            </form>
          </header>
          <div
            className={styles.body}
            tabIndex={0}
            role="region"
            aria-label="Ask Boris conversation"
          >
            <p className={styles.notice}>
              English · 10 questions a day. Questions and answers are kept for
              14 days. Please leave out personal details.{" "}
              <SmartLink href="/privacy">Privacy</SmartLink>
            </p>
            {opened && <AskClient examples={examples} />}
          </div>
          <footer className={styles.footer}>
            <SmartLink href="/projects/ask-boris/evals">
              Evaluation results
            </SmartLink>
            <SmartLink href="/ask">Open full page</SmartLink>
          </footer>
        </div>
      </dialog>
    </div>
  );
}
