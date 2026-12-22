import type { ReactNode } from "react";

export type BufferLine = { content: ReactNode; key: string };

/** Editor-buffer look: numbered gutter plus a lualine-style status bar.
 *  Rows are real block content, so wrapping lines keep their number. */
export default function Buffer({
  lines,
}: {
  lines: BufferLine[];
  file: string;
  filetype?: string;
  mode?: string;
}) {
  return (
    <div className="overflow-hidden rounded-[3px] border border-line-strong bg-canvas">
      <div className="buffer px-3 py-3 sm:px-4 sm:py-4">
        {lines.map((line) => <div key={line.key}>{line.content}</div>)}
      </div>
    </div>
  );
}
