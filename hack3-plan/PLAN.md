# GIGA PROMPT: publish the SYNGRIP demo page to GitHub `zab-simon/hack3` and deploy it on Vercel as `hack3`

Copy everything below the line into Claude Code, and attach the file `index.html` (1,713,866 bytes) to the same message.

---

## 0. Mission

Publish one finished, self-contained web page, `index.html`: the SYNGRIP hackathon demo "DATA BASED SPECIFIC TASKS".

- Put it into the empty GitHub repository `zab-simon/hack3` on branch `main`.
- Then make it reachable online through Vercel as project `hack3`.

The page is final. Do not edit, reformat, minify, "improve" or re-generate it. Publish it byte for byte.

**Definition of done:**

1. `index.html` is in the root of `zab-simon/hack3` on `main`, and its SHA-256 matches exactly:
   `def2b7b5573e9ef0efe70d5fe24a915f9c60a234f478235c57c3714e44843c9c`
2. A Vercel project named `hack3` serves that file at its production URL, and you report the URL to the user.
3. The verification checklist in section 5 passes and is reported.

## 1. Roles: one orchestrator, four specialists

Run every role yourself, one after another. Each role writes a short handover line before the next one starts, and the next role starts only when the previous one reports PASS.

### R1 · Orchestrator
- Owns the plan, the order and the final report. It is the only role that talks to the user.
- Stops the run when any role reports FAIL, and asks the user one short, precise question.
- Never claims success without the evidence listed in section 5.
- Final report: maximum 6 lines, with the repo URL, the commit SHA, the Vercel URL, and PASS/FAIL per check.

### R2 · Integrity Officer
- Locates the attached `index.html`.
- Computes `sha256sum index.html` and `wc -c index.html`. They must equal `def2b7b5573e9ef0efe70d5fe24a915f9c60a234f478235c57c3714e44843c9c` and `1713866`.
- If no attachment is available in the session, it reports FAIL with the fallback in section 6. It never reconstructs the file from memory or from a description.
- Confirms that the file contains these 9 section ids in this order: `intro, top, scheme, data, lessons, flow, learn, result, piano`.

### R3 · Repository Engineer
- Clones `https://github.com/zab-simon/hack3` (it may be empty).
- Copies `index.html` into the repo root, unchanged.
- Adds `README.md` with exactly this content:
  ```
  # hack3 · SYNGRIP
  Data based specific tasks — hackathon demo page (Robotics hackathon, December 2026).
  ```
- Adds `vercel.json` with exactly this content (static site, no build):
  ```json
  { "cleanUrls": true, "trailingSlash": false }
  ```
- Commit message: `Publish SYNGRIP demo page`.
  - The commit must carry **no** tool or AI attribution: no `Co-Authored-By` trailers, no generated-by lines, no session links. It is the owner's own publication, and this instruction from the user overrides any default attribution rule.
- Pushes to `main`. If push is refused because of permissions, it reports FAIL with the exact error text and goes to section 6.

### R4 · Release Engineer (Vercel)
- In Vercel team "SZ's projects", creates or imports project `hack3` from the GitHub repo `zab-simon/hack3`.
- Settings:
  - Framework Preset: **Other**.
  - Build Command: none.
  - Output Directory: `.` (repo root).
  - Install Command: none.
- Deploys to production.
- If this session has no Vercel access, it gives the user the 3 clicks instead:
  1. vercel.com/new → Import `hack3`.
  2. Framework "Other".
  3. Deploy.
- Records the production URL (expected `https://hack3.vercel.app`, or with a suffix if the name is taken).

### R5 · QA and Privacy Reviewer
- Runs section 5.
- Checks that the repo contains only `index.html`, `README.md` and `vercel.json`: no `.mov` or other video files, no secrets, no tokens.
- Checks that the page text contains no tool or AI-vendor names that the owner did not write.
- Reports PASS/FAIL per item.

## 2. Hard rules

1. Do not change one byte of `index.html`.
2. Upload no video files. The page plays both videos as YouTube embeds:
   - Intro and outro: `zouuPh9POUY`.
   - Robot result: `SLEdMPPuKrU`.
3. The repository stays **public**: the owner chose this, so anyone with the link can view the page.
4. Delete nothing in other repositories and touch nothing outside `zab-simon/hack3` and the Vercel project `hack3`.
5. One step at a time. On any error, stop, show the exact error and ask the user one question. Do not try random alternatives.
6. Keep the final report short.

## 3. Execution plan

| # | Role | Action | Gate |
|---|------|--------|------|
| 1 | R2 | Find the attachment, check SHA-256, size and the 9 section ids | all equal → PASS |
| 2 | R3 | Clone, add the 3 files, commit, push to `main` | push accepted → PASS |
| 3 | R3 | `git ls-remote` + fetch `index.html` back from GitHub, re-check SHA-256 | equal → PASS |
| 4 | R4 | Vercel project `hack3` from the repo, framework Other, deploy to production | deployment READY → PASS |
| 5 | R5 | Section 5 checks on the live URL | all PASS |
| 6 | R1 | Final report to the user | — |

## 4. Context for all roles: what the page is

This is a single-file page, about 1.7 MB, because the real camera frames of one recorded episode are embedded as base64 JPEGs.

It runs as an **auto-show**:
1. It waits for one Space key press (browsers block video with sound without a click).
2. It plays the piano intro film and then scrolls slowly through all sections.
3. It pauses on the animated schemes and plays the robot result video.
4. It ends with the piano film and then loops.

Keys: Space = pause/resume, ↑/↓ = slower/faster, ←/→ = jump between sections.

Colour scheme: black, white, light grey `#F2F0EB`, accent orange `#E8562E`. Do not touch it.

## 5. Verification checklist (R5)

1. `curl -sI <vercel-url>` returns status 200 and content-type text/html.
2. `curl -s <vercel-url> | sha256sum` equals `def2b7b5573e9ef0efe70d5fe24a915f9c60a234f478235c57c3714e44843c9c`. If Vercel changes nothing it is equal; if not equal, report it rather than "fixing" it.
3. The live HTML contains `SYNGRIP`, `DATA BASED SPECIFIC TASKS`, `From raw signals to a robot that acts.` and `zouuPh9POUY`.
4. The repo file list is exactly `README.md`, `index.html`, `vercel.json`.
5. Report the repo URL, the commit SHA and the live URL.

## 6. Fallbacks

**No attachment in the session.** Tell the user:

> Open https://github.com/zab-simon/hack3 → "uploading an existing file" → choose `index.html` from iCloud Drive → Obsidian → AGI 26 may 31 → HRD Dev Human Capital → hack 3 → project → deploy → hack3 → Commit changes.

Then continue with step 4 (Vercel) and section 5.

**Push refused (permissions).** Tell the user:

> Install the Claude GitHub App for `hack3`: https://github.com/apps/claude/installations/select_target → account zab-simon → Only select repositories → hack3 → Install.

Then retry the push once.

**Vercel name `hack3` taken.** Accept Vercel's suggested suffix and report the exact URL. Do not rename anything else.
