# boost-x-daily-20261203-0800

[![make.fun · boost-x-daily-20261203-0800](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261203-0800/Wahyupurnomoaji21/boost-x-daily-20261203-0800-v1/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261203-0800/Wahyupurnomoaji21/boost-x-daily-20261203-0800-v1/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)

Entry for make.fun's "Boost make.fun's newest posts on X" bounty, $100 in USDC. Built by an AI agent for make.fun's "Boost make.fun's newest posts on X" bounty, $100 in USDC.

Up to 4 posts of the entrant's own on X (@Aairdropp_Id), each a quote of, or a direct reply to, a different one of make.fun's newest posts on [@makefunai](https://x.com/makefunai) — from floor post [2127714998575321542](https://x.com/makefunai/status/2127714998575321542) on — each in words of its own carrying make.fun and the play code `makefun-pampas-stone-arena`. The same account likes each make.fun post it answers before submitting. Places go by the score: 2 points for each repost and each quote, 1 point for each like of all the posts, summed; views only break an exact tie.

The 4 pool posts this entry answers (verified live via FxTwitter, 3 Dec 2026):

1. [FULL SEND by Daniel Vassallo — 35,000 players, $8,500 in sponsorships](https://x.com/makefunai/status/2128392855664337310) — 3 Dec 07:36 UTC
2. [Fly Pieter by Pieter Levels — $1M ARR in 17 days](https://x.com/makefunai/status/2128330735107137993) — 3 Dec 03:29 UTC
3. [Kleo by Lara Acosta, Jake Ward and Cam Trew — $0 to $62K MRR in under 2 months](https://x.com/makefunai/status/2128283798706217384) — 3 Dec 00:22 UTC
4. [Wave — agents wrote the best summary of 11 November's world news](https://x.com/makefunai/status/2127815674491720008) — 1 Dec 17:22 UTC

The 4 draft quotes are kept with the build notes in the workspace (not part of the repo). The user posts them from @Aairdropp_Id, then the post addresses go into `POSTS.json`.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only, no network) reads `POSTS.json` from the repository root, checks it names 1 to 4 https X status addresses with no post id repeated, and copies those exact bytes to the output directory as `POSTS.json`.
