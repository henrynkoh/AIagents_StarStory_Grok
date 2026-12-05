# Source Desk

In-house browser for oh henry’s AI-agent success-story series. It searches the 11 filed cases, pins a source pack, locks a fact sheet, drafts nine channels from those facts, and waits for a human Approve. It does not call an API, does not invent a metric, and does not publish.

Sample sentences were filed 1 December 2026 (Pacific) from the series source list. They are not a live page fetch.

## Run

From this folder:

```bash
node server.js
```

Or:

```bash
npm start
```

Open http://127.0.0.1:8787

The server listens on `127.0.0.1` only. `PORT` overrides 8787.

The same app is kept at `/agent/ai-browser` and `/cursor/stores/self/ai-browser`.

## What you can do

1. **Collect.** Search the built-in cards. Each row shows a title, a URL, one source sentence, and the access date. Open a card and pin sources. Klarna and Kalshi stay marked low swarm fit. Cotopaxi does too, until a second source describes the jobs.
2. **Source pack.** Choose which pinned case is the episode.
3. **Fact sheet.** Problem, who did which job, tools, results, confidence, and what the viewer can copy. A result number that is not in its source sentence is blocked. Lock the sheet when the checker is clear.
4. **Drafts.** YouTube, Google Blog, Naver Blog, Band, Tistory, Facebook, WhatsApp, Threads, and Instagram. Length, tone, and frame change. Facts do not. Naver, Band, and Tistory are the Korean pass. Turn on the Facebook preview to see a cut rejected for adding 99%.
5. **Approval.** A cut says “Ready to publish” only after Approve. That click does not send anything. The Auditor’s weakest points then open. Accept them onto the next episode card, or reject them.

`node js/selfcheck.js` checks that every filed number sits in its source sentence and that clean drafts do not add one.
