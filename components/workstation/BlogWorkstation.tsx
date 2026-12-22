"use client";

import { useId, useRef, useState } from "react";
import { localizedPath, type Language } from "@/data/locale";
import SmartLink from "@/components/ui/SmartLink";
import DeskAvatar from "./DeskAvatar";
import styles from "./BlogWorkstation.module.css";

const views = {
  network: {
    label: "Networks & Privacy",
    href: "/blog/digitalna-privatnost",
    title: "Tor routing and VPN kill switch",
    detail:
      "The terminal simulates an isolated Workstation’s Tor route and a kill-switch check on a separate VPN connection.",
  },
  git: {
    label: "IDE",
    href: "/blog/provera-pre-produkcije",
    title: "Code, changes and tests",
    detail:
      "The IDE shows the file, the diff and the review status of an invoice validation change.",
  },
  agents: {
    label: "AI Workflows",
    href: "/blog/n8n-ai-workflow",
    title: "From document to approval",
    detail:
      "Claude Code and OpenCode help with code and tests. An n8n workflow takes a document from intake to human review.",
  },
} as const;

type View = keyof typeof views;
const viewOrder: View[] = ["network", "git", "agents"];

const stages = [
  {
    view: "network",
    label: "Network check",
    message:
      "The test VPN tunnel disconnected and outbound traffic is blocked. The Tor route is pending.",
    tor: "Connecting",
    vpn: "Down",
    killSwitch: "Egress blocked",
    review: "Queued",
    claude: "Reading validate.ts and sample invoices…",
    opencode: "Preparing tests for the changed files…",
    checks: 0,
  },
  {
    view: "git",
    label: "Change review",
    message:
      "Tor is connected. The IDE shows the change and two of the four tests have passed.",
    tor: "Connected",
    vpn: "Up",
    killSwitch: "Armed",
    review: "In review",
    claude: "Checking the invoice total against the line items…",
    opencode: "Running the validation test suite…",
    checks: 2,
  },
  {
    view: "agents",
    label: "Checks complete",
    message: "Review was approved and all four simulated tests passed.",
    tor: "Connected",
    vpn: "Up",
    killSwitch: "Armed",
    review: "Approved",
    claude: "Validation patch is ready for review.",
    opencode: "All validation tests passed.",
    checks: 4,
  },
] satisfies {
  view: View;
  label: string;
  message: string;
  tor: string;
  vpn: string;
  killSwitch: string;
  review: string;
  claude: string;
  opencode: string;
  checks: number;
}[];

export default function BlogWorkstation({ language }: { language: Language }) {
  const baseId = useId();
  const detailsId = `${baseId}-details`;
  const readerId = `${baseId}-reader`;
  const readerTitleId = `${baseId}-reader-title`;
  const reader = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<View>("git");
  const [hovered, setHovered] = useState<View | null>(null);
  const [step, setStep] = useState<number | null>(null);
  const [activity, setActivity] = useState(0);
  const [announcement, setAnnouncement] = useState("");
  const active = hovered ?? selected;
  const stage = stages[step ?? 1];

  function select(view: View) {
    setHovered(null);
    setSelected(view);
    setAnnouncement(views[view].detail);
  }

  function expand(view: View) {
    select(view);
    reader.current?.showModal();
  }

  function advance() {
    const next = step === null ? 0 : (step + 1) % stages.length;
    const nextStage = stages[next];
    setStep(next);
    setActivity((count) => count + 1);
    setHovered(null);
    setSelected(nextStage.view);
    setAnnouncement(`${nextStage.label}. ${nextStage.message}`);
  }

  const screens = {
    network: (
      <span className={styles.netTerminal}>
        <span className={styles.terminalBar}>
          <b>lab-shell</b>
          <span>network status</span>
        </span>
        <span className={styles.prompt}>
          bok1c4@lab <b>❯</b> route monitor
        </span>
        <span className={styles.netSection}>
          <b>Tor routing</b>
          <code>workstation → gateway → Tor</code>
          <span
            className={styles.netStatus}
            data-ok={stage.tor === "Connected"}
          >
            {stage.tor === "Connected"
              ? "Tor route connected"
              : "Tor route connecting…"}
          </span>
        </span>
        <span className={styles.netSection}>
          <b>VPN kill switch</b>
          <span className={styles.netRow}>
            <span>VPN tunnel</span>
            <code>{stage.vpn}</code>
          </span>
          <span className={styles.netRow}>
            <span>Kill switch</span>
            <code className={styles.netStatus} data-ok={stage.vpn === "Up"}>
              {stage.killSwitch}
            </code>
          </span>
        </span>
      </span>
    ),
    git: (
      <span className={styles.gitWindow}>
        <span className={styles.nvim}>
          <span>
            <b>Editor</b> <span>src/validate.ts</span>
          </span>
          <code>
            <i>18</i> <em>const</em> total = sum(items);
          </code>
          <code>
            <i>19</i> <em>checkTotals</em>(invoice);
          </code>
        </span>
        <span className={styles.gitTitle}>
          Source Control <span>bok1c4 / doc-intake</span>
        </span>
        <span className={styles.gitBody}>
          <span className={styles.gitSide}>
            <span className={styles.gitPanel}>
              <b>Files</b>
              <span> M validate.ts</span>
              <span> A invoice.test.ts</span>
            </span>
            <span className={styles.gitPanel}>
              <b>
                Commits <span className={styles.gitBranch}>demo/checks</span>
              </b>
              <span>
                <em>8c4d102</em> validate totals
              </span>
              <span>
                <em>35fd291</em> add test fixtures
              </span>
            </span>
          </span>
          <span className={styles.gitPanel}>
            <b>Diff · validate.ts</b>
            <span className={styles.diffContext}>@@ validateInvoice @@</span>
            <span className={styles.diffRemoved}>- return invoice;</span>
            <span className={styles.diffAdded}>+ checkTotals(invoice);</span>
            <span className={styles.diffAdded}>+ return invoice;</span>
            <span className={styles.review} data-approved={stage.checks === 4}>
              Review · {stage.review}
            </span>
          </span>
        </span>
      </span>
    ),
    agents: (
      <span className={styles.agentStack}>
        <span className={styles.agentTerminal} data-agent="claude">
          <span className={styles.terminalBar}>
            <b>✳ Claude Code</b>
            <span>doc-intake</span>
          </span>
          <code className={styles.agentPrompt}>
            › Review invoice validation
          </code>
          <span className={styles.agentOutput}>{stage.claude}</span>
        </span>
        <span className={styles.agentTerminal} data-agent="opencode">
          <span className={styles.terminalBar}>
            <b>OpenCode</b>
            <span>Qwen 2.5</span>
          </span>
          <code className={styles.agentPrompt}>› Run validation tests</code>
          <span className={styles.agentOutput}>{stage.opencode}</span>
          <span className={styles.checks} data-complete={stage.checks === 4}>
            <span className={styles.checkCount}>
              <b>Tests</b>
              <strong>
                {stage.checks}/4{" "}
                {stage.checks === 4
                  ? "passed ✓"
                  : stage.checks === 0
                    ? "queued"
                    : "running"}
              </strong>
            </span>
            <span className={styles.checkTrack}>
              <span style={{ width: `${stage.checks * 25}%` }} />
            </span>
          </span>
        </span>
        <span className={styles.workflow}>
          <b>n8n</b>
          <span>PDF → AI extraction → Approval</span>
        </span>
      </span>
    ),
  };

  const monitorSummaries: Record<View, [string, string]> = {
    network: [
      stage.tor === "Connected" ? "Tor route connected" : "Tor route connecting…",
      stage.killSwitch,
    ],
    git: ["validate.ts", `Review · ${stage.review}`],
    agents: ["Claude Code + OpenCode", `${stage.checks}/4 tests`],
  };

  return (
    <section
      className={styles.stage}
      lang="en"
      data-view={active}
      aria-label="bok1c4 interactive workstation"
    >
      <div className={styles.room}>
        <div className={styles.roomHead}>
          <strong>bok1c4 at the desk</strong>
          <span>Lab simulation</span>
        </div>
        <div className={styles.monitors}>
          {viewOrder.map((view) => (
            <button
              type="button"
              className={styles.monitor}
              key={view}
              data-monitor={view}
              data-active={active === view}
              aria-label={views[view].label}
              aria-pressed={selected === view}
              aria-haspopup="dialog"
              aria-controls={readerId}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setHovered(view);
              }}
              onPointerLeave={() => setHovered(null)}
              onClick={() => expand(view)}
            >
              <span className={styles.monitorTop} aria-hidden="true">
                <b>{views[view].label}</b>
                <span className={styles.expandMark}>⤢</span>
              </span>
              <span className={styles.monitorContent} aria-hidden="true">
                {screens[view]}
              </span>
              <span className={styles.monitorSummary} aria-hidden="true">
                <span>{monitorSummaries[view][0]}</span>
                <span>{monitorSummaries[view][1]}</span>
              </span>
            </button>
          ))}
        </div>
        <div className={styles.desk}>
          <span className={styles.stands} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className={styles.desktop} aria-hidden="true" />
          <span className={styles.mug} aria-hidden="true" />
          <button
            type="button"
            className={styles.phone}
            aria-label="GrapheneOS phone. Show Networks & Privacy."
            aria-controls={detailsId}
            onClick={() => select("network")}
          >
            <span className={styles.phoneDevice} aria-hidden="true">
              <span className={styles.phoneCamera} />
              <span className={styles.phoneTime}>09:41</span>
              <span className={styles.phoneLogo} />
              <span className={styles.phonePill} />
            </span>
          </button>
          <span className={styles.keyboard} aria-hidden="true" />
          <button
            className={styles.avatar}
            type="button"
            aria-label="Boris at the keyboard. Advance the demo."
            onClick={advance}
          >
            <DeskAvatar activity={activity} />
          </button>
        </div>
      </div>
      <div className={styles.inspect} id={detailsId}>
        <div className={styles.inspectorGrid}>
          <h2>{views[active].title}</h2>
          <div className={styles.summary}>
            <p className={styles.detail}>{views[active].detail}</p>
            <SmartLink
              className={styles.more}
              href={localizedPath(language, views[active].href)}
              aria-label={`Learn more · ${views[active].label}`}
            >
              Learn more <span aria-hidden="true">↗</span>
            </SmartLink>
          </div>
          <button className={styles.demo} type="button" onClick={advance}>
            {step === null
              ? "Run demo"
              : step === stages.length - 1
                ? "Replay demo"
                : "Next step"}
            <span aria-hidden="true">
              {step === null ? " ▶" : step === stages.length - 1 ? " ↻" : " →"}
            </span>
          </button>
        </div>
        {step !== null && (
          <p
            className={styles.hint}
          >{`${step + 1}/${stages.length} · ${stage.label}`}</p>
        )}
        <span className="sr-only" role="status">
          {announcement}
        </span>
      </div>
      <dialog
        id={readerId}
        ref={reader}
        className={styles.reader}
        aria-labelledby={readerTitleId}
      >
        <div className={styles.readerFrame}>
          <header className={styles.readerHeader}>
            <h2 id={readerTitleId}>{views[selected].label}</h2>
            <form method="dialog">
              <button className={styles.readerClose} type="submit">
                <span aria-hidden="true">← </span>Back to all monitors
              </button>
            </form>
          </header>
          <div
            className={styles.expanded}
            tabIndex={0}
            role="region"
            aria-label="Monitor contents"
          >
            {screens[selected]}
            <p className={styles.readerDetail}>{views[selected].detail}</p>
            <SmartLink
              className={styles.more}
              href={localizedPath(language, views[selected].href)}
              onClick={() => reader.current?.close()}
            >
              Learn more <span aria-hidden="true">↗</span>
            </SmartLink>
          </div>
        </div>
      </dialog>
    </section>
  );
}
