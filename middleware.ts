// POSTURE (2026-10-27, Gary): Continental Works' wiki, PUBLIC TO READ. The Supersuit account
// (Freedom-account gate, sign-in at freedom.continentalworks.ai) is asked for only to ACT:
// minting a share or forward superlink from an article (preset 1.22.0 act mode). It needs
// WIKI_PASS_SECRET and WIKI_GATE_SECRET on the Vercel project, the same values as wiki.supersuit.co's.
//
// Vercel Routing Middleware from the preset: the family bot-block, the one-page share layer,
// then the account gate.
import { createMiddleware, createFreedomAccountGate } from '@supersuit/docusaurus-preset-wiki/middleware';

const gate = createFreedomAccountGate({ mode: 'act' });

export default createMiddleware({ gate });

// Vercel reads `config` STATICALLY from this file, so it cannot come from the package: a
// re-export is invisible to it and the middleware runs on every path, which on a gated wiki
// 401s its own og cards and manifest. The literal is the package's; `wiki check middleware`
// refuses a build where it drifts.
export const config = {
  matcher: [
    '/((?!assets/|img/|skills/|generators/|favicon\\.ico|robots\\.txt|sitemap\\.xml|manifest\\.json|.*\\.(?:js|css|png|jpe?g|gif|svg|webp|ico|woff2?|ttf|map|json|webmanifest|xml)$).*)',
  ],
  runtime: 'edge',
};
