/**
 * Google Tag Manager.
 *
 * The client's container, supplied Dec 2026 so they can run ads. It is a
 * public identifier — it ships in the page source of every site that uses
 * one — so it lives in the repo rather than in a secret.
 *
 * Changing the container means changing it here and redeploying. There is no
 * environment variable, deliberately: a client-side script's configuration is
 * baked into the bundle at build time either way, so an env var would add a
 * place to look without removing the rebuild.
 *
 * Empty string turns the whole thing off — see `Gtm`, which renders nothing.
 */
export const GTM_ID = "GTM-MFJTFPKN";

/**
 * Paths that never load tags.
 *
 * The admin panel lists 324 real people with names, emails and phone numbers.
 * Tag Manager is, by design, a way to inject arbitrary third-party JavaScript
 * into a page from a web console — which is exactly what must not be possible
 * on that one. The panel is behind a session already; this is the second lock,
 * and it costs nothing.
 */
export const NO_TAGS_PATHS = ["/admin"];
