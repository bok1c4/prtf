// R-080 (workspace amendment S-6): a drawn diagram opens in a full-window
// view where it can be zoomed (buttons, wheel, pinch, + and -) and dragged
// (pointer or arrow keys); Fit shows it whole, Escape closes it. The
// diagram's own SVG is moved into the view and back, so the page never
// holds two copies with the same ids.

const MIN = 0.05;
const MAX = 8;
const STEP = 1.25;

type View = { dialog: HTMLDialogElement; stage: HTMLDivElement; layer: HTMLDivElement };
let view: View | undefined;

function button(label: string, text: string, onClick: () => void): HTMLButtonElement {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "diagram-tool";
  b.textContent = text;
  if (label !== text) b.setAttribute("aria-label", label);
  b.addEventListener("click", onClick);
  return b;
}

function create(): View {
  const dialog = document.createElement("dialog");
  dialog.className = "diagram-dialog";
  dialog.setAttribute("aria-label", "Diagram, full size");
  const bar = document.createElement("div");
  bar.className = "diagram-toolbar";
  const stage = document.createElement("div");
  stage.className = "diagram-stage";
  stage.tabIndex = 0;
  stage.setAttribute("role", "img");
  stage.setAttribute("aria-label", "The diagram. Drag or use the arrow keys to move it; use + and - to zoom.");
  const layer = document.createElement("div");
  layer.className = "diagram-layer";
  stage.append(layer);
  const hint = document.createElement("p");
  hint.className = "diagram-hint";
  hint.textContent = "Drag to move · wheel, pinch or + − to zoom · Esc to close";
  bar.append(
    button("Zoom in", "+", () => zoomAtCentre(STEP)),
    button("Zoom out", "−", () => zoomAtCentre(1 / STEP)),
    button("Fit", "Fit", fit),
    hint,
    button("Close", "Close", () => dialog.close()),
  );
  dialog.append(bar, stage);
  document.body.append(dialog);
  wire(dialog, stage);
  return { dialog, stage, layer };
}

// The view's position and scale.
let scale = 1;
let x = 0;
let y = 0;
let natural = { width: 1, height: 1 };

function apply() {
  if (!view) return;
  const { layer } = view;
  layer.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
  layer.dataset.scale = String(scale);
  layer.dataset.x = String(x);
  layer.dataset.y = String(y);
}

function fit() {
  if (!view) return;
  const { width, height } = view.stage.getBoundingClientRect();
  scale = Math.min(width / natural.width, height / natural.height) * 0.95;
  x = (width - natural.width * scale) / 2;
  y = (height - natural.height * scale) / 2;
  apply();
}

function zoomAt(factor: number, cx: number, cy: number) {
  const next = Math.min(MAX, Math.max(MIN, scale * factor));
  x = cx - (cx - x) * (next / scale);
  y = cy - (cy - y) * (next / scale);
  scale = next;
  apply();
}

function zoomAtCentre(factor: number) {
  if (!view) return;
  const { width, height } = view.stage.getBoundingClientRect();
  zoomAt(factor, width / 2, height / 2);
}

function wire(dialog: HTMLDialogElement, stage: HTMLDivElement) {
  const pointers = new Map<number, { x: number; y: number }>();
  let pinch = 0;
  const local = (e: { clientX: number; clientY: number }) => {
    const r = stage.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  stage.addEventListener("pointerdown", (e) => {
    stage.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, local(e));
    stage.classList.add("dragging");
  });
  stage.addEventListener("pointermove", (e) => {
    const last = pointers.get(e.pointerId);
    if (!last) return;
    const now = local(e);
    if (pointers.size === 1) {
      x += now.x - last.x;
      y += now.y - last.y;
      pointers.set(e.pointerId, now);
      apply();
      return;
    }
    pointers.set(e.pointerId, now);
    const [a, b] = [...pointers.values()];
    const distance = Math.hypot(a.x - b.x, a.y - b.y);
    if (pinch > 0) zoomAt(distance / pinch, (a.x + b.x) / 2, (a.y + b.y) / 2);
    pinch = distance;
  });
  const end = (e: PointerEvent) => {
    pointers.delete(e.pointerId);
    pinch = 0;
    if (pointers.size === 0) stage.classList.remove("dragging");
  };
  stage.addEventListener("pointerup", end);
  stage.addEventListener("pointercancel", end);
  stage.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const p = local(e);
      zoomAt(Math.exp(-e.deltaY * 0.0015), p.x, p.y);
    },
    { passive: false },
  );
  dialog.addEventListener("keydown", (e) => {
    if ((e.target as HTMLElement).tagName === "BUTTON" && (e.key === "Enter" || e.key === " ")) return;
    const moves: Record<string, [number, number]> = { ArrowLeft: [40, 0], ArrowRight: [-40, 0], ArrowUp: [0, 40], ArrowDown: [0, -40] };
    if (e.key === "+" || e.key === "=") zoomAtCentre(STEP);
    else if (e.key === "-" || e.key === "_") zoomAtCentre(1 / STEP);
    else if (e.key === "0") fit();
    else if (moves[e.key]) {
      x += moves[e.key][0];
      y += moves[e.key][1];
      apply();
    } else return;
    e.preventDefault();
  });
}

/** Opens `svg` full-window; on close it goes back where it was and the
 *  focus returns to `opener`. */
export function openDiagram(svg: SVGSVGElement, opener: HTMLElement) {
  view ??= create();
  const { dialog, layer } = view;
  const placeholder = document.createComment("diagram in the full-size view");
  svg.replaceWith(placeholder);
  const kept = { width: svg.getAttribute("width"), height: svg.getAttribute("height"), maxWidth: svg.style.maxWidth };
  const box = svg.viewBox.baseVal;
  natural = { width: box?.width || svg.clientWidth || 800, height: box?.height || svg.clientHeight || 600 };
  svg.setAttribute("width", String(natural.width));
  svg.setAttribute("height", String(natural.height));
  svg.style.maxWidth = "none";
  layer.replaceChildren(svg);
  dialog.addEventListener(
    "close",
    () => {
      if (kept.width === null) svg.removeAttribute("width");
      else svg.setAttribute("width", kept.width);
      if (kept.height === null) svg.removeAttribute("height");
      else svg.setAttribute("height", kept.height);
      svg.style.maxWidth = kept.maxWidth;
      placeholder.replaceWith(svg);
      opener.focus();
    },
    { once: true },
  );
  dialog.showModal();
  fit();
  view.stage.focus();
}
