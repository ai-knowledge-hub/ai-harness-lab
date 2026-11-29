import assert from "node:assert/strict";
import { readingText } from "./reading-text.mjs";

// Assert only the approved additions, then compare the retained body against
// the frozen migration/editorial snapshots in check-astro-output.mjs.
export function normalizePublicationConnections(main, path) {
  if (path === "/") {
    const heading = main.querySelector("h1");
    assert.equal(readingText(heading), "Learn to build, operate and evaluate AI systems.");
    heading.textContent = "Build and operate AI products.";
    const link = main.querySelector('a[href="https://ai-knowledge-hub.org"]');
    const paragraph = link.querySelector("p:last-of-type");
    assert.equal(readingText(paragraph), "Research, essays and practical investigations into AI, people and the changing commercial web.");
    paragraph.textContent = "Explore the evidence behind decisions in growth, marketing, and how AI products reach people.";
  }
  if (!["/learn/measurement-ml/attribution-and-lift", "/learn/system-design/advertising-platforms"].includes(path)) return;
  const reading = main.querySelector("#related-reading");
  assert.ok(reading, `${path}: Publication reading`);
  assert.equal(reading.querySelectorAll("a").length, 1);
  const link = reading.querySelector("a");
  assert.equal(link.getAttribute("href"), "https://ai-knowledge-hub.org/library/who-owns-pixel-chatgpt-repricing-advertising/");
  assert.equal(readingText(link), "Who Owns the Pixel? ChatGPT and the Repricing of Advertising");
  assert.equal(readingText(reading), "Optional companions Related reading and resources Who Owns the Pixel? ChatGPT and the Repricing of Advertising Explore how control of conversion signals shapes platform reporting, advertiser incentives and the need for independent evidence.");
  reading.remove();
  if (path.endsWith("/attribution-and-lift")) {
    const study = main.querySelector(".guide-case-study");
    assert.equal(study.querySelector("a").getAttribute("href"), "https://ai-knowledge-hub.org/library/chatgpt-ads-christmas-pilot/");
    assert.equal(readingText(study), "Optional case study · Publication Should You Test ChatGPT Ads Before Christmas? A small Christmas test that asks whether ChatGPT Ads are worth running. It explains the difference between orders the platform credits to an ad and extra sales the campaign caused.");
    study.remove();
  }
}
