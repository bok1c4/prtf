import type { PersonalInfo } from "@/types";
import { portfolioRole } from "./site";

export const personal: PersonalInfo = {
  name: "Boris Nikolić",
  title: portfolioRole.en,
  handle: "boris@prtf",
  email: "borisnikolic2302@gmail.com",
  location: "Belgrade, Serbia",
  links: [
    { label: "GitHub", href: "https://github.com/bok1c4", external: true },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/boris-nikolic-a44a2126a/",
      external: true,
    },
  ],
};
