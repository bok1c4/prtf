"use client";

import SmartLink from "@/components/ui/SmartLink";
import { openAskBubble } from "@/lib/ask/launcher";

export default function AskLink({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <SmartLink
      href="/ask"
      className={className}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
          return;
        if (openAskBubble()) event.preventDefault();
      }}
    >
      {children}
    </SmartLink>
  );
}
