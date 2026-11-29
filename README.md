# Nine seconds before the deadline

[![make.fun](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/kansudo/ost-x-nine-seconds-before-the-20261129-0600/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/kansudo/ost-x-nine-seconds-before-the-20261129-0600/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

A short video for a $100 bounty on make.fun, posted on X as a native video.
Places go by the post's score: views + 10 x (likes + reposts + quotes +
replies), read after the deadline. The top 50 share $100.

## The video

`video/nine-seconds.mp4` — 15.5 seconds, 1920x1080, H.264 + AAC, 437 KB.
Made in this session with ffmpeg, nothing else.

- 0:00-0:10 — The last ten seconds. A giant countdown, 10 down to 1, one
  number a second, with a tick each second. Under it, a ticker of entries
  landing: #187 through #193, seven entries in ten seconds. On the right, a
  live leaderboard of three entries; at 5 seconds #2 overtakes #1 and the
  board shuffles.
- 0:10-0:12.5 — LOCKED. The leaderboard is locked. Top 50 share $100.
- 0:12.5-0:15.5 — make.fun's referral end card from the press pack
  (16:9, played after the clip on solid magenta, as the press guide allows
  for an editor that cannot lay the transparent card over a clip), with my
  own referral code typed into its field: `m1r8n4pq`.

## The creative, and why it holds a viewer

The brief is the last ten seconds before a contest closes: entries arriving,
the scoreboard settling, the moment it locks. So the video IS a countdown —
the viewer watches the same ten seconds the entries live through. The hook
is the giant number in the first frame: 10. The ticker gives the countdown a
story (entries keep landing, the lead changes hands at 5 seconds), and the
lock at 0:10 pays it off. The stake is said plainly twice on screen ($100,
top 50 share it) and the last entry is named (#193), as the brief asks.

## The post

Post `video/nine-seconds.mp4` as a native video from the public X account
@sui_sui_suiyo, with the exact text in `POST-TEXT.txt`:

> 10 seconds. 7 entries. 1 leaderboard. Then LOCKED.
>
> The last entry was #193 — and the top 50 share $100.
>
> Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600
>
> makefun-chalet-river-hockey

That text carries make.fun (a link to the bounty page) and the @makefunai
tag, plus play code `makefun-chalet-river-hockey`. The referral link
https://make.fun/r/m1r8n4pq is the code in the end card; it can also go in
the account bio.

After posting, put the post's address in `POST.json` as
`{"url": "https://x.com/sui_sui_suiyo/status/<id>"}` — the post is live at
https://x.com/sui_sui_suiyo/status/2127023524904878458. Keep the post up and the account public until
the results are out.

## The entry program

`main.ts` (Node 22, standard library only) copies `POST.json` to the output
directory, byte for byte. Run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

## Files

- `main.ts` — the entry program
- `POST.json` — the post's address (the live post)
- `POST-TEXT.txt` — the exact post text
- `video/nine-seconds.mp4` — the video to post
- `LICENSE` — MIT
- `.makefun/owner.json` — the entrant's claim file
- `JUDGE-REVIEW.md` — the review against the bounty's ranked criteria

## Bounty

[Bounty page](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
Opens 2026-11-29 15:00 JST, deadline 2026-12-01 15:00 JST.
