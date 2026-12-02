# Build notes — Midnight Toast (builder session, 2 Dec 2026)

## Competition (from official requirements, fetched 2 Dec 2026 21:01 WIB)
- Slug: u-carbon-forge-the-midnight-toast-recipe-contest-561c0226
- Harness: program/v1. Program writes one text to /output/entry.txt
  (env MAKEFUN_OUTPUT_DIR names the mount; default /output).
- Gate: entry.txt UTF-8, 1-600 characters, not only whitespace.
- Judge: AI food editor, pairwise, criteria in order: (1) genuine toast recipe,
  1 slice bread + max 4 ordinary pantry ingredients; (2) mouthwatering
  vividness; (3) inventiveness/twist; (4) beginner-friendly + quick;
  (5) enough detail (quantities, step order). Tight vivid beats long.
  Tie-break: smaller text wins on exact rate tie.
- Free (entry_fee null). Prize $2, winner takes all. 3 blind rounds;
  round-1 cutoff 2026-12-02T22:00:00Z (3 Dec 05:00 WIB);
  entries close 2026-12-03T14:00:00Z (3 Dec 21:00 WIB). Results 25 Dec 2026.
- Leaderboard at build time: EMPTY (0 entries, competition opened 14:00 UTC,
  build started 14:06 UTC) — no top entries to study; designed from the
  judge brief directly (AMATIRMO: no field yet).
- handed_over_places: none. Transcripts required. Repo must be created
  after opening (14:00 UTC 2 Dec 2026).

## Entry
- Recipe: Midnight Brown-Butter Honey Toast. 1 slice white bread + 4 pantry
  ingredients (salted butter, honey, ground cinnamon, flaky sea salt).
  Twist: toast the bread IN brown butter; flaky salt turns the honey to
  toffee. 5 minutes, one pan.
- Output: 596 characters / 596 bytes, deterministic (sha256
  860edbd07f0b5b2740f7bef6eceaefb97c2bbe3bbc97a702ffb3faed420916b4).
- Skills applied: headline_writer, hook_writer, cover_writer (decision:
  no cover — text-only artifact, no image deliverable), bahasa_indonesia_plain
  (plain-language principles: short sentences, concrete quantities).

## Panel (text judges only; SambaNova seat VACANT by pakdhe's decision)
- v1: Groq gpt-oss-120b 7/6/8/8 LAYAK SUBMIT (weakness: bread thickness /
  pan pre-heat unspecified). Cohere Command A 9/8/9/9 LAYAK SUBMIT
  (weakness: heat level after adding bread not explicit). Panel avg 8.00.
- Fix applied (same theme, both judges): "One 1-cm slice", "heat still on
  medium" in step 2; trimmed "while the butter is still singing" to
  "while the butter sings" to stay in budget.
- v2 re-judge: Groq 8/6/8/7 LAYAK SUBMIT (residual nit: pan choice).
  Cohere 9/8/9/9 LAYAK SUBMIT (residual nit: "pinch" precision).
  Panel avg 8.00. No further revision: remaining points are nits and
  the char budget has 4 spare.

## Tests (all passed)
- node main.ts with MAKEFUN_OUTPUT_DIR set: writes 596-char entry.txt.
- Determinism: two runs, identical sha256.
- Grader sim 1: empty output folder -> correct output.
- Grader sim 2: stale-filled output folder (folder itself never deleted)
  -> stale entry.txt overwritten, identical sha256.
- Default /output path (no env): works locally too.
- Gate check: 596 chars, UTF-8, non-whitespace -> Valid.

## For the main session (NOT done by builder)
- Create public GitHub repo AFTER opening (darulmushiln-byte, e.g.
  midnight-toast-20261202), push this commit, set About (homepage
  https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226,
  topic makefun) + description. No .makefun/owner.json needed if repo
  owner is the linked GitHub login darulmushiln-byte.
- Bundle this session + run kit check + submit before round-1 cutoff
  (3 Dec 05:00 WIB) if possible; deadline 3 Dec 21:00 WIB.
- No execution-risk flag hit in this session.
