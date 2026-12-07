import Pane from "@/components/ui/Pane";
import SmartLink from "@/components/ui/SmartLink";
import { SITE } from "@/data";
import type { Measurement } from "@/lib/metrics";

const score = (value: number | null) => (value === null ? "not measured" : String(value));

/**
 * R-026: the site's page speed and accessibility at every production
 * deploy, newest first, as measured. Shown on the page of the project
 * `site` only when a measurement exists (R-008).
 */
export default function PageScores({ measurements }: { measurements: Measurement[] }) {
  const tool = measurements.find((m) => "tool" in m && m.tool);
  return (
    <Pane title="page scores" labelledBy="scores-title">
      <h2 id="scores-title" className="text-lg font-bold text-gb-yellow">
        Page scores
      </h2>
      <p className="mt-2 max-w-[80ch] text-[14px] text-ink-2">
        Measured on every production deploy, on the build that went live, from GitHub&apos;s machine{tool && "tool" in tool ? ` (${tool.tool})` : ""}.
        Page speed varies between runs and is published as measured; it blocks nothing. An accessibility fault blocks the deploy.
      </p>
      <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="Page scores">
        <table className="gate-table" data-page-scores>
          <thead>
            <tr>
              <th scope="col">Deployed</th>
              <th scope="col">Commit</th>
              <th scope="col">Page</th>
              <th scope="col">Page speed</th>
              <th scope="col">Accessibility</th>
            </tr>
          </thead>
          <tbody>
            {measurements.map((m) => {
              if ("unreadable" in m) {
                return (
                  <tr key={m.file} data-measurement="unreadable">
                    <td colSpan={5}>A measurement could not be read ({m.file}).</td>
                  </tr>
                );
              }
              const when = m.measured_at.slice(0, 10);
              const commit = m.site_commit ? (
                <SmartLink href={`${SITE.repo}/commit/${m.site_commit}`} className="underline underline-offset-2">
                  {m.site_commit.slice(0, 7)}
                </SmartLink>
              ) : (
                "unknown"
              );
              if (m.not_measured || m.pages.length === 0) {
                return (
                  <tr key={m.file} data-measurement="not-measured">
                    <th scope="row">{when}</th>
                    <td>{commit}</td>
                    <td colSpan={3}>not measured</td>
                  </tr>
                );
              }
              return m.pages.map((p, i) => (
                <tr key={`${m.file}-${p.address}`} data-measurement="measured">
                  {i === 0 ? <th scope="row" rowSpan={m.pages.length}>{when}</th> : null}
                  {i === 0 ? <td rowSpan={m.pages.length}>{commit}</td> : null}
                  <td>{p.address}</td>
                  <td>{score(p.performance)}</td>
                  <td>{score(p.accessibility)}</td>
                </tr>
              ));
            })}
          </tbody>
        </table>
      </div>
    </Pane>
  );
}
