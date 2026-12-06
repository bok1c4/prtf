"use client";

import { useEffect, useState } from "react";
import SmartLink from "@/components/ui/SmartLink";
import { PROJECTS } from "@/lib/workspace/projects";

/** On a missing page under a known project, links that project's page (R-017). */
export default function ProjectHint() {
  const [project, setProject] = useState<string | null>(null);
  useEffect(() => {
    const name = window.location.pathname.split("/")[2] ?? "";
    if (window.location.pathname.startsWith("/projects/") && (PROJECTS as readonly string[]).includes(name)) setProject(name);
  }, []);
  if (!project) return null;
  return (
    <p className="mt-2 text-[14px] text-ink-2" data-project-hint>
      It may have been renamed: see the documents of{" "}
      <SmartLink href={`/projects/${project}`} className="text-gb-aqua underline underline-offset-2">
        {project}
      </SmartLink>
      .
    </p>
  );
}
