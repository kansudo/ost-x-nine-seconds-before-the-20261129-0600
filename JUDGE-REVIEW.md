# Judge review — post-x-nine-seconds-before-the-20261129-0600

This bounty has no AI judge: places go by the post's score
(views + 10 x (likes + reposts + quotes + replies)) after the deadline.
The "prize line" here is a valid entry whose post is built to earn
engagement. Reviewed against each ranked criterion in the kit's
`competition.yaml` (resolution.criteria), in order.

## 1. Harness — STRONG

`main.ts` copies `POST.json` to `/output`, byte for byte, standard library
only, no network, no clock, no files outside the repository. Two runs write
the same bytes by construction. Verified locally twice with identical output
(see Verification below).

## 2. Post — GOOD, pending the human post

The video is on the subject: the last ten seconds before a contest closes —
a countdown, entries #187–#193 landing one a second, the leaderboard
shuffling at 5 seconds, then LOCKED. It says plainly what was at stake
($100, top 50 share it) and what the last entry was (#193). It is a native
video file (15.5 s, 1920x1080, H.264 + AAC), well inside X's 140-second
limit for an account with no subscription.

The prepared post text carries make.fun as a link to the bounty page AND
the @makefunai tag, plus play code `makefun-chalet-river-hockey` exactly as
it stands, and fits X's 280 characters (about 212 counting links as X does).
The one open item: the video still has to be posted from the public account
@sui_sui_suiyo — the user does that, X blocks the cloud browser — and the
real post address then goes into `POST.json`.

## 3. Gate — GOOD, pending the real post URL

`POST.json` is a JSON object of 64 bytes with the right shape
(`https://x.com/<handle>/status/<id>`, digits only), and `main.ts` refuses
to run on a malformed one. Right now it holds a placeholder id of zeros —
not a real post — so the entry is not submittable until the real URL
replaces it after posting. Nothing else in the gate depends on the build.

## 4. Counts — NOT IN THE BUILD'S CONTROL

The house reads views/likes/reposts/quotes/replies through FxTwitter. What
the build can do is make a post people watch and share: the video opens on
a giant countdown (the hook in the first frame), runs 15 seconds, and ends
on make.fun's own card. No bought or botted engagement anywhere — that
would disqualify it.

## 5. Ranking — NOT IN THE BUILD'S CONTROL

Score is views + 10 x interactions at the deadline's reading, highest first.
Same as criterion 4: the build's only lever is a watchable video and a
post text that reads well in the feed.

## 6. Rewards — PLAUSIBLE

$20 / $11 / $7 / $5 / $3 for 1st–5th, $2 for 6th–14th, $1 for 15th–50th.
A valid entry with any real engagement has a genuine shot at the $1–$2
places, and the countdown format is the kind of clip that earns views.
No claim beyond that: the field size is unknown and engagement decides.

## 7. Disqualification — STRONG, one noted deviation

- On subject: yes — countdown, entries landing, leaderboard locking.
- End card: the official make.fun referral end card from the press pack
  manifest, used as it is, with my own referral code `m1r8n4pq` typed into
  its field. Two honest notes: (a) this ffmpeg could not decode the
  transparent webm's alpha channel (alpha reads 255 everywhere), so I used
  the press guide's own fallback — the solid-magenta mp4 played after the
  clip, which "keeps the transparent card's positions and timing"; (b) the
  code is set in Liberation Mono Bold, because neither JetBrains Mono nor
  Inter is installed on this machine; the guide names Inter Bold as the
  fallback and Liberation Mono Bold is the available bold monospace. The
  card itself is untouched: never redrawn, recoloured, cropped or cut.
- Video made in this recorded session: the ffmpeg commands, the frame
  checks and the two fixes are all in the transcript. Nothing was made by
  hand or outside it.
- Engagement is organic only.

## 8. Transcripts — STRONG

This session is recorded and shows the whole loop: reading the kit, the
creative decision and why, fetching the press-pack card, the ffmpeg render
commands, the frame-by-frame checks (two fixes: the countdown off-by-one
and the leaderboard swap timing), the end-card verification, and writing
the repository. The parent bundles this session for submission.

## 9. Payout — READY ON THE BUILD SIDE

Prizes pay in USDC on Solana. `.makefun/owner.json` names the entrant's
wallet, and the repository is public under the linked GitHub login. The
signing and claiming steps belong to submission, not the build.

## Verdict

Prize line on everything the build controls. Two human steps remain before
it can be submitted: post the video from @sui_sui_suiyo with the exact text
in `POST-TEXT.txt`, then replace the placeholder in `POST.json` with the
real post address. Nothing in the build needs improving first.

## Verification (local)

- `ffprobe video/nine-seconds.mp4`: 15.53 s, 1920x1080, H.264 + AAC, 437,081 bytes.
- Frames checked by eye: t=0.5 countdown 10, t=5.5 countdown 5 with the
  lead change, t=9.5 countdown 1, t=11 LOCKED, t=13.2 empty referral field
  with blinking caret, t=14.8 code `m1r8n4pq` in the field.
- `main.ts` run twice into separate output dirs: outputs byte-identical,
  both `POST.json` copies of the repository file.
- Kit check: see report (transcripts_present fails without a bundle, as
  expected; every other check passes).
