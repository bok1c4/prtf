import Pane from "@/components/ui/Pane";
import SectionHeader from "@/components/ui/SectionHeader";
import Prompt from "@/components/ui/Prompt";
import WorkList from "@/components/WorkList";
import { positioning } from "@/data";
import { work } from "@/data/work";

export default function Work() {
  const count = work.reduce((n, c) => n + c.entries.length, 0);
  return (
    <Pane id="work" title="~/work" labelledBy="work-title">
      <SectionHeader
        id="work-title"
        path="~/work"
        command="ls -la"
        title="Projects"
        lede={`${count} projects in ${work.length} groups. Each one's page shows its architecture and how it was built. Client work is under Experience.`}
      />
      <WorkList />

      <div className="mt-8">
        <Prompt path="~/work" command="cat working-with-people.md" />
        <h3 className="mt-2 text-sm font-bold text-gb-aqua">
          <span aria-hidden="true" className="text-gb-bg4">
            ##{" "}
          </span>
          Working with people
        </h3>
        <ul className="mt-2 space-y-1.5">
          {positioning.workingWith.map((item) => (
            <li key={item} className="flex gap-2 text-[14px] leading-relaxed text-ink-2">
              <span aria-hidden="true" className="text-gb-bg4">
                -
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </Pane>
  );
}
