// R-084: a system diagram of the blog, drawn from data/architecture/systems.ts.
// No script: the moving dots are CSS, and the numbered steps under the drawing
// say the same in text.
import type { Language } from "@/data/locale";
import { flowNames, systems, type Flow, type SystemDiagram as System, type SystemEdge, type SystemId } from "@/data/architecture/systems";
import styles from "./SystemDiagram.module.css";

const W = 150, H = 58, GAP_X = 46, GAP_Y = 52, PAD_X = 20, PAD_Y = 34;
type Box = { x: number; y: number };
type Point = [number, number];

function say(text: string | Record<Language, string>, language: Language) {
  return typeof text === "string" ? text : text[language];
}

/** The corners of a line between two boxes, along the grid. */
function corners(a: Box, b: Box, { route, s = 0, e = 0 }: SystemEdge): Point[] {
  const ac: Point = [a.x + W / 2, a.y + H / 2], bc: Point = [b.x + W / 2, b.y + H / 2];
  const right = bc[0] > ac[0], down = bc[1] > ac[1];
  const way = route ?? (Math.abs(ac[1] - bc[1]) < 1 ? "h" : "v");
  const sideA = right ? a.x + W : a.x, sideB = right ? b.x : b.x + W;
  const endA = down ? a.y + H : a.y, endB = down ? b.y : b.y + H;
  if (way === "h") {
    const middle = (sideA + sideB) / 2;
    return ac[1] + s === bc[1] + e ? [[sideA, ac[1] + s], [sideB, bc[1] + e]] : [[sideA, ac[1] + s], [middle, ac[1] + s], [middle, bc[1] + e], [sideB, bc[1] + e]];
  }
  if (way === "v") {
    // Nearer the box it leaves than the middle, clear of a zone's edge.
    const middle = endA + (endB - endA) * 0.38;
    return ac[0] + s === bc[0] + e ? [[ac[0] + s, endA], [bc[0] + e, endB]] : [[ac[0] + s, endA], [ac[0] + s, middle], [bc[0] + e, middle], [bc[0] + e, endB]];
  }
  if (way === "hv") return [[sideA, ac[1] + s], [bc[0] + e, ac[1] + s], [bc[0] + e, endB]];
  return [[ac[0] + s, endA], [ac[0] + s, bc[1] + e], [sideB, bc[1] + e]];
}

/** The line through the corners, each corner rounded. */
function line(points: Point[]) {
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i - 1], [x, y] = points[i], [nx, ny] = points[i + 1];
    const r = Math.min(9, Math.hypot(x - px, y - py) / 2, Math.hypot(nx - x, ny - y) / 2);
    const before: Point = [x - Math.sign(x - px) * r, y - Math.sign(y - py) * r];
    const after: Point = [x + Math.sign(nx - x) * r, y + Math.sign(ny - y) * r];
    d += ` L${before[0]} ${before[1]} Q${x} ${y} ${after[0]} ${after[1]}`;
  }
  const last = points[points.length - 1];
  return `${d} L${last[0]} ${last[1]}`;
}

/** Where a line's label sits: beside the middle of its longest stretch. A straight line between two neighbours has no room beside it, so its label goes above the two boxes. */
function labelPlace(points: Point[], top: number) {
  if (points.length === 2 && points[0][1] === points[1][1]) return { x: (points[0][0] + points[1][0]) / 2, y: top - 7, anchor: "middle" as const };
  let best = 0, at = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const length = Math.hypot(points[i + 1][0] - points[i][0], points[i + 1][1] - points[i][1]);
    if (length > best) { best = length; at = i; }
  }
  const [x1, y1] = points[at], [x2, y2] = points[at + 1];
  return y1 === y2 ? { x: (x1 + x2) / 2, y: y1 - 7, anchor: "middle" as const } : { x: x1 + 7, y: (y1 + y2) / 2 + 4, anchor: "start" as const };
}

export default function SystemDiagram({ id, language }: { id: SystemId; language: Language }) {
  const system: System = systems[id];
  const sr = language === "sr";
  const width = PAD_X * 2 + system.cols * W + (system.cols - 1) * GAP_X;
  const height = PAD_Y * 2 + system.rows * H + (system.rows - 1) * GAP_Y;
  const place = (col: number, row: number): Box => ({ x: PAD_X + col * (W + GAP_X), y: PAD_Y + row * (H + GAP_Y) });
  const boxes = new Map(system.nodes.map((node) => [node.id, place(node.col, node.row)]));
  const flows: Flow[] = [...new Set(system.edges.map((edge) => edge.flow))];
  return (
    <figure className={`${styles.figure} sysd`} aria-labelledby={`sysd-${id}`}>
      <figcaption id={`sysd-${id}`} className={styles.caption}>
        {say(system.title, language)}
        {/* R-084, rule 3: an example says that it is made up. S-24: a drawing of a real system says that instead. */}
        <span>{system.real ? (sr ? "Stvaran sistem" : "A real system") : sr ? "Izmišljen primer" : "Made-up example"}</span>
      </figcaption>
      {/* A wide drawing scrolls in its own box on a narrow screen (R-061). */}
      <div className={styles.scroll} tabIndex={0} role="group" aria-label={sr ? "Dijagram, može da se pomera u stranu" : "Diagram, scrolls sideways"}>
        <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} role="img" aria-label={say(system.summary, language)}>
          <defs>
            {flows.map((flow) => (
              <marker key={flow} id={`sysd-${id}-${flow}`} className={styles.head} data-flow={flow} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0 0.6 L8 4 L0 7.4 z" />
              </marker>
            ))}
          </defs>
          {system.zones?.map((zone) => {
            const { x, y } = place(zone.col, zone.row);
            return (
              <rect key={say(zone.label, "en")} className={styles.zone} x={x - 13} y={y - 22} rx="12"
                width={zone.cols * W + (zone.cols - 1) * GAP_X + 26} height={zone.rows * H + (zone.rows - 1) * GAP_Y + 35} />
            );
          })}
          {system.edges.map((edge, i) => {
            const from = boxes.get(edge.from)!, to = boxes.get(edge.to)!;
            const points = corners(from, to, edge);
            const d = line(points);
            const at = edge.label && labelPlace(points, Math.min(from.y, to.y));
            return (
              <g key={`${edge.from}-${edge.to}`} className={styles.edge} data-flow={edge.flow} style={{ ["--n" as string]: i % 4 }}>
                <path className={styles.track} d={d} markerEnd={`url(#sysd-${id}-${edge.flow})`} />
                <path className={styles.dots} d={d} />
                {at && <text className={styles.edgeLabel} x={at.x} y={at.y} textAnchor={at.anchor}>{say(edge.label!, language)}</text>}
              </g>
            );
          })}
          {/* After the lines, so a line that crosses a zone's name passes behind it. */}
          {system.zones?.map((zone) => {
            const { x, y } = place(zone.col, zone.row);
            return <text key={say(zone.label, "en")} className={styles.zoneLabel} x={x + 17} y={y - 8}>{say(zone.label, language)}</text>;
          })}
          {system.nodes.map((node) => {
            const { x, y } = boxes.get(node.id)!;
            return (
              <g key={node.id} className={styles.node} data-tone={node.tone}>
                <rect x={x} y={y} width={W} height={H} rx="9" />
                <text className={styles.label} x={x + W / 2} y={y + (node.note ? 25 : H / 2 + 5)} textAnchor="middle">{say(node.label, language)}</text>
                {node.note && <text className={styles.note} x={x + W / 2} y={y + 43} textAnchor="middle">{say(node.note, language)}</text>}
                {node.step && (
                  <>
                    <circle className={styles.badge} cx={x + 3} cy={y + 3} r="10" />
                    <text className={styles.badgeText} x={x + 3} y={y + 7} textAnchor="middle">{node.step}</text>
                  </>
                )}
              </g>
            );
          })}
        </svg>
      </div>
      <ul className={styles.legend} aria-label={sr ? "Šta znače linije" : "What the lines mean"}>
        {flows.map((flow) => (
          <li key={flow} data-flow={flow}><span aria-hidden="true" />{flowNames[flow][language]}</li>
        ))}
      </ul>
      <ol className={styles.steps}>
        {system.steps[language].map((step) => <li key={step}>{step}</li>)}
      </ol>
    </figure>
  );
}
