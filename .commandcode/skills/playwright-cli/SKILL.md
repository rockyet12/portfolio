---
name: playwright-cli
description: Verify a running web app visually with Playwright — full-page screenshots across breakpoints, console and network errors, horizontal overflow, hidden scroll-reveal content, and broken images. Use when asked to check that a page "looks right", to audit responsive behavior, or to confirm a UI change actually rendered.
argument-hint: "[url] [--widths=390,834,1440] [--lang=es] [--out=dir]"
---

# Verify a running app with Playwright

Prove a page renders correctly instead of assuming it does. This skill drives Chromium
headless through the Playwright CLI, screenshots the result, and reports measurable defects
(overflow, console errors, invisible content, broken assets) as machine-readable output.

## 1. Confirm the prerequisites

```bash
playwright --version || npm i -g playwright
playwright install chromium
```

The script resolves `playwright` from a local install first, then from the global npm root,
so a global CLI install is enough. If neither resolves, the script exits 1 with the install
command.

The target URL must be serving. Check before running, and never assume:

```bash
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000
```

If it is not up, start it in this repo with `npm run dev` in the background, wait for the port
to answer, and stop it when finished. Note when the port was already occupied — a server that
was already running belongs to the user, so leave it alone.

## 2. Run the verifier

```bash
node .commandcode/skills/playwright-cli/scripts/verify.mjs --url=http://localhost:3000
```

Defaults: widths `390,834,1440`, lang `es`, output `./.playwright-verify`.

| Flag | Meaning |
|---|---|
| `--url=<url>` | Page to verify (required) |
| `--widths=390,834,1440` | Viewport widths, one screenshot set each |
| `--lang=es` / `en` | Sets `localStorage.portfolio-lang`, tolerant if the key is absent |
| `--out=<dir>` | Output directory for screenshots and `report.json` |
| `--height=900` | Viewport height |
| `--at=<selector>` | Also capture viewport screenshots anchored at each selector, in order |
| `--json` | Print only the JSON report |

Exit code `0` means no failures. Exit code `1` lists each failure: console errors, page
errors, HTTP failures, horizontal overflow, content left invisible, broken images.

## 3. Read the output

The report has one entry per width:

- `overflow.horizontal` — `scrollWidth > clientWidth`. `offenders` names the widest elements
  with no clipping ancestor, which is the element to fix.
- `invisible` — main content elements still at `opacity < 0.5` after scrolling. On
  scroll-reveal sites this means the reveal never fired, so the screenshot is blank even
  though the DOM is correct.
- `console`, `pageErrors`, `http` — runner diagnostics, one line each.
- `brokenImages` — `<img>` whose `naturalWidth` is 0.
- `smallTargets` — interactive elements under 24px in one dimension (a warning, not a failure).

## 4. Scroll before you shoot

Scroll-reveal sites start every section at `opacity: 0` until it enters the viewport. A
naive `playwright screenshot --full-page` returns a nearly black image and looks like a
catastrophic bug. The script scrolls the page in viewport-sized steps with a short settle
delay, then returns to the top, and only then captures. If you write a one-off Playwright
script instead, copy that `scrollThrough` step.

## 5. Capture details without misleading artifacts

`locator.screenshot()` of a section leaves a fixed header painted over the top of the image,
because the header floats above the element. That artifact looks exactly like a layout hole.
When inspecting a section, prefer the `--at=<selector>` mode, which scrolls to the section and
captures the viewport, or capture the whole page and read the region from it.

Also account for smooth-scroll libraries (Lenis and friends): a programmatic `scrollTo` may
animate over several hundred milliseconds. Wait at least 400ms after any scroll before
capturing.

## 6. Iterate

Fix one failure at a time and re-run the same command. A change is verified only when the
report is clean at every width and the screenshot visibly shows the intended result. State the
measured numbers (for example `scrollWidth 327 -> 320`) rather than claiming the fix worked.
