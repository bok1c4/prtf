import SmartLink from "@/components/ui/SmartLink";

/** A page kept only for its old address: it sends the visitor on, with a link when that fails. */
export default function Forward({ to, title, label }: { to: string; title: string; label: string }) {
  return (
    <div className="journal-shell">
      <meta httpEquiv="refresh" content={`0;url=${to}`} />
      <h1>{title}</h1>
      <SmartLink className="editorial-secondary" href={to}>{label}</SmartLink>
    </div>
  );
}
