import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { clientRoutes, requestRoutes } from "../components/journey-routes.ts";
import { pages } from "../lib/institutional-pages.ts";
import { marketRoutes, offers } from "../lib/marketplace.ts";
import { routePaths } from "../lib/opportunity-content-routes.ts";
import { supplierRoutes } from "../lib/supplier-workspace.ts";

const routes = new Set([
  "/",
  "/presentation-du-groupe",
  "/demande",
  "/espace-client",
  ...Object.values(pages).map((page) => page.href),
  ...marketRoutes.map((route) => route.path),
  ...offers.map((offer) => offer.href),
  ...requestRoutes.map((route) => `/demande/${route.slug}`),
  ...clientRoutes.map((route) => `/espace-client/${route.slug}`),
  ...supplierRoutes.map((route) => route.path),
  ...Object.values(routePaths),
]);

const sharedShells = [
  "components/HomeExperience.tsx",
  "components/GroupPresentation.tsx",
  "components/InstitutionalPages.tsx",
  "components/MarketplacePages.tsx",
];
const logoShells = [
  "components/HomeExperience.tsx",
  "components/GroupPresentation.tsx",
  "components/InstitutionalPages.tsx",
  "components/RequestClientJourneys.tsx",
  "components/AdminAndStatePages.tsx",
];

test("static internal links in the shared site shells resolve to published routes", () => {
  for (const sourcePath of sharedShells) {
    const source = readFileSync(sourcePath, "utf8");
    const paths = [...source.matchAll(/\bhref=["'](\/[^"'#?]*)/g)].map((match) => match[1]);
    for (const path of paths) {
      assert.ok(routes.has(path), `${sourcePath} links to an unpublished route: ${path}`);
    }
  }
});

test("institutional navigation links lead to the implemented destinations", () => {
  for (const path of ["/marketplace", "/opportunites", "/ressources", "/presentation-du-groupe", "/demande/presentation-du-service", "/espace-client/connexion", "/espace-fournisseur/inscription-professionnelle"]) {
    assert.ok(routes.has(path), `Missing destination ${path}`);
  }
});

test("official group logos link to the homepage hero", () => {
  for (const sourcePath of logoShells) {
    const source = readFileSync(sourcePath, "utf8");
    const logoLinks = [...source.matchAll(/<(?:a|Link)\b[^>]*aria-label="TechnologyTrade Group — accueil"[^>]*>/g)];
    assert.ok(logoLinks.length > 0, `${sourcePath} has no identified group logo link`);
    for (const [tag] of logoLinks) {
      assert.match(tag, /\bhref=["']\/#accueil["']/, `${sourcePath} logo does not target the homepage hero`);
    }
  }
});

test("the homepage group shortcut targets the existing group presentation page", () => {
  const source = readFileSync("components/HomeExperience.tsx", "utf8");
  assert.match(source, /<Link className="hero-group-shortcut" href="\/presentation-du-groupe">/);
  assert.ok(routes.has("/presentation-du-groupe"));
});

test("the homepage uses the supplied map video while retaining the quote-request route", () => {
  const source = readFileSync("components/HomeExperience.tsx", "utf8");
  assert.doesNotMatch(source, /Nouveau : demandes de devis multi-fournisseurs/);
  assert.match(source, /videoSrc=\{process\.env\.NEXT_PUBLIC_HOME_MAP_VIDEO \|\| "\/media\/home-map\.mp4"\}/);
  assert.match(source, /posterSrc=\{process\.env\.NEXT_PUBLIC_HOME_MAP_POSTER \|\| "\/media\/home-map-poster\.webp"\}/);
  assert.ok(existsSync("public/media/home-map.mp4"));
  assert.ok(existsSync("public/media/home-map-poster.webp"));
  assert.ok(routes.has("/marketplace/demande-de-devis"));
});
