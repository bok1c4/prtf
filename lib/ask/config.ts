// The "Ask" page's two build settings, public and not keys (docs/design.md,
// "Where the page's values come from"). Tests build with the fake service's
// address and the test server's origin in their place.

/** ask-boris's production service, Railway's generated address (site STATUS.md, 2026-12-09). */
export const ASK_SERVICE = process.env.NEXT_PUBLIC_ASK_SERVICE ?? "https://api-production-88869665.up.railway.app";

/** The one origin the service lets read its answers (C-006, rule C006-2); any other page is "off" (R-058). */
export const SITE_ORIGIN = process.env.NEXT_PUBLIC_SITE_ORIGIN ?? "https://bok1c4.com";
