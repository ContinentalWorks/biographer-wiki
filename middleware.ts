// POSTURE (2026-10-27, Gary): Continental Works' wiki, MEMBERS ONLY. Every page sits behind the
// Supersuit account (Freedom-account gate, read mode: sign-in at freedom.continentalworks.ai).
// One-page share links (/s/<sig>/<route>) still open a single page for anyone with no sign-in:
// the preset's share layer answers a genuine address before the gate refuses. It needs
// WIKI_PASS_SECRET and WIKI_GATE_SECRET on the Vercel project; a WIKI_PASSWORD opens nothing.
//
// `openPaths` narrows the gate's open set to /skills/ and /generators/ only, because the default
// also leaves .md, .txt and /llms-full.txt open, and /llms-full.txt is every page in one file.
//
// Vercel Routing Middleware from the preset: the family bot-block, the one-page share layer,
// then the account gate.
import { createMiddleware, createFreedomAccountGate } from '@supersuit/docusaurus-preset-wiki/middleware';

const gate = createFreedomAccountGate({ openPaths: /^\/(skills\/|generators\/)/ });

export default createMiddleware({ gate });

// Vercel reads `config` STATICALLY from this file, so it cannot come from the package: a
// re-export is invisible to it and the middleware runs on every path, which on a gated wiki
// 401s its own og cards and manifest. The literal is the package's; `wiki check middleware`
// refuses a build where it drifts.
export const config = {
  matcher: [
    '/((?!assets/|img/|skills/|generators/|favicon\\.ico|robots\\.txt|sitemap\\.xml|manifest\\.json|(?!search-index\\.json$).*\\.(?:js|css|png|jpe?g|gif|svg|webp|ico|woff2?|ttf|map|json|webmanifest|xml)$).*)',
  ],
  runtime: 'edge',
};
