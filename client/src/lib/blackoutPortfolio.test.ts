import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Router } from "wouter";
import Home from "../pages/Home";
import RecruiterProof from "../pages/RecruiterProof";

const study = "/project-media/blackout/index.html";

describe("BLACKOUT portfolio evidence", () => {
  it("links to the case study from the home and recruiter project grids", () => {
    for (const [Page, ssrPath] of [[Home, "/"], [RecruiterProof, "/recruiter-proof"]] as const) {
      const page = renderToStaticMarkup(createElement(Router, { ssrPath }, createElement(Page)));
      expect(page).toContain("BLACKOUT");
      expect(page).toContain(`href="${study}"`);
    }
  });

  it("serves the two SQLite outcomes with public demo and source links", () => {
    const page = readFileSync(new URL(`../../public${study}`, import.meta.url), "utf8");
    expect(page).toContain("The same timeout, two different outcomes.");
    expect(page).toContain("0 matching rows");
    expect(page).toContain("1 matching row");
    expect(page).toContain('href="https://amyvdev1.github.io/blackout-kiroween/exhibit/verify.html"');
    expect(page).toContain('href="https://github.com/Amyvdev1/blackout-kiroween"');
  });
});
