"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { GTM_ID, NO_TAGS_PATHS } from "@/config/analytics";

/**
 * Google Tag Manager.
 *
 * THIS IS GOOGLE'S CURRENT SNIPPET, NOT A REWRITE OF IT. Worth saying,
 * because it does not look like the one most people remember. The familiar
 * version — the IIFE that pushes `{'gtm.start': ..., event: 'gtm.js'}` and
 * inserts a script tag, plus a `<noscript>` iframe after `<body>` — is
 * labelled "Previous code snippet" in Google's own install article, which
 * notes it needs no retagging and "will continue to work as is". What Google
 * publishes today is an async `gtm.js` tag and a three-line `gtag` bootstrap,
 * with no `<noscript>` block listed at all.
 *
 * So the client's pasted snippet was already correct and it is reproduced
 * here as given, plus ONE added line, which is the only judgement call in
 * this file.
 *
 * THE ADDED LINE IS THE `gtm.js` PUSH, and it is there because of something
 * measured rather than assumed. With the current snippet alone the container
 * boots correctly — `google_tag_manager['GTM-…']` is registered — and the
 * data layer ends up holding exactly three entries: the `gtag('js', …)`
 * arguments, `gtm.dom`, and `gtm.load`. There is no `gtm.js` event, and
 * `gtm.js` is the event GTM's "Page View" trigger type listens for. A tag
 * left on the default All Pages trigger would therefore have had nothing to
 * fire on — which on an ads container is the worst kind of bug, because the
 * install looks perfect and the conversions simply never arrive.
 *
 * The line is lifted from Google's own previous official snippet, which the
 * same article says needs no retagging and "will continue to work as is". It
 * adds one `gtm.js` event and nothing else: the container does not emit one
 * of its own, so there is no path to double-firing. DOM Ready and Window
 * Loaded triggers are unaffected.
 *
 * This still has to be confirmed in GTM Preview against the real container —
 * what fires depends on how the tags in it are triggered, which is not
 * visible from here.
 *
 * `afterInteractive`, not `beforeInteractive`. Google asks for it "as high in
 * the <head> tag as possible", and `beforeInteractive` is the literal
 * equivalent — but it blocks hydration, and this is a lead-generation site
 * whose first paint is the thing the ads are paying for. `afterInteractive`
 * is what Next's own `@next/third-parties` GoogleTagManager uses. Tags fire a
 * few hundred milliseconds later and nothing is lost: see `track()` in
 * lib/attribution.ts, which creates `window.dataLayer` itself so funnel
 * events raised before the container loads are queued rather than dropped.
 *
 * NOT ON /admin. The panel lists real people's contact details, and a tag
 * manager is a console for injecting third-party JavaScript into a page.
 * One honest limitation: this unmounts the <Script> elements, which stops a
 * container from being added, but it cannot unload one already running. A
 * client-side navigation from a public page into /admin would carry it over.
 * Nothing on the site links there — the panel is reached by typing the URL,
 * which is a full page load — so in practice the guard holds. If an in-app
 * link to /admin is ever added, this needs revisiting.
 */
export function Gtm() {
  const pathname = usePathname();

  if (!GTM_ID) return null;
  if (NO_TAGS_PATHS.some((p) => pathname === p || pathname?.startsWith(`${p}/`))) {
    return null;
  }

  return (
    <>
      <Script
        id="gtm-container"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
      />
      <Script id="gtm-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
      </Script>
    </>
  );
}
