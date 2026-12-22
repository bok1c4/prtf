import SmartLink from "@/components/ui/SmartLink";
import { pageAlternates } from "@/data/locale";

export const metadata = { title: "Sistem i dokumentacija", alternates: pageAlternates("/system", "sr") };

export default function SystemPage() {
  return (
    <div className="journal-shell">
      <header className="journal-intro"><h1>Sistem i dokumentacija</h1><p>Tehnička arhiva portfolija obuhvata arhitekturu, odluke i ugovore između servisa.</p></header>
      <SmartLink className="editorial-secondary" href="/system" hrefLang="en">Otvori tehničku arhivu (engleski)</SmartLink>
    </div>
  );
}
