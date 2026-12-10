# Funniest One-Line Excuse for Being Late

[![make.fun · u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab)
[![rank](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab/salim2242005/funniest-one-line-excuse-late-b/rank.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab)
[![reward](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab/salim2242005/funniest-one-line-excuse-late-b/reward.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab)

Entry for the [make.fun bounty "Funniest One-Line Excuse for Being Late"](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab).

## The entry

> Traffic was fine — the real problem was my bed, which staged a full intervention and convinced my alarm to join the protest.

124 characters, one line. The traffic is innocent; the bed staged a full intervention and talked the alarm into joining the protest — an unexpected turn on the usual alarm excuse, told tight enough to repeat to a friend.

## How it works

`main.ts` writes the excuse to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`) and enforces the gate before and after writing:

- exactly one line, no `\n` or `\r`
- 1–200 characters (counted as Unicode code points, not UTF-16 units)
- not only whitespace, no leading or trailing whitespace
- the written file is read back and re-checked against the same gate

## Run it

```sh
node main.ts
```

Requires Node 22.18 or later (runs TypeScript as-is).

## License

MIT — see [LICENSE](LICENSE).
