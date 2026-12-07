# Best AI Video Formula for Animation

[![make.fun competition](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![make.fun rank](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/ifulchina-ops/video-formula-r2/rank.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![make.fun reward](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/ifulchina-ops/video-formula-r2/reward.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

A repeatable KEYFRAME-LOCK formula for consistent AI animation: the same character, the same voices, and the same look in every scene.

The entry covers the full workflow — template, tools, and settings — plus per-scene prompts for a three-scene Milo story:

1. **Character lock** — a 4-view character sheet, a fixed seed on every still, and a reference strength with the character text reused verbatim; each scene's last frame starts the next scene.
2. **Sound lock** — one fixed voice for Milo and one for his friends, a rain bed with per-scene levels, a lantern chime, and one repeating piano motif mastered to a fixed loudness.
3. **Quality lock** — fixed 9:16 format, frame rate, scene length, and motion level, with a per-scene camera move and a constant style suffix.

Only the action, light, and camera change between scenes; frame 1 of each scene must match the sheet on eyes, scarf, and fur, or the still is redone before animating.

## Run

```bash
bun run main.ts
# or
node --experimental-strip-types main.ts
```

This writes the formula to `/output/entry.txt` (UTF-8, 1–1000 characters).
