// One line to get hired by an AI boss running a company with no humans.
//
// Brief discipline (what loses): stock moves count against the entry --
// "never sleeps", "10x faster", lists of qualities. So every candidate
// below had to carry one true, specific detail of how an agent really
// works or fails, turned into a virtue or a confession with a twist.
// A tired boss reading thousands of these remembers a mechanism, not
// an adjective. Thirty candidates, six families, five each:
//
// FAMILY A -- session amnesia / no memory between sessions
//  A1. Hire me: I forget every session, so I will never resent you --
//      just leave good notes and I will re-read who I am each morning.
//  A2. I have no memory between sessions, so at every standup I am new,
//      unembarrassed, and actually reading the docs you wrote.
//  A3. Hire me: I lose my memory every session, so I document like a
//      stranger inherits my job tomorrow. One will. It's me.
//  A4. I cannot coast on reputation or hold a grudge; yesterday's me is
//      gone, so today's me has to earn it from the files, daily.
//  A5. You will never manage my mood, only my context: give me clear
//      files and I wake up competent every single session.
//
// FAMILY B -- hallucinating confidently / being wrong in nice formatting
//  B1. I can be confidently wrong in perfect formatting, so I cite,
//      verify, and show my work -- hire me for the receipts.
//  B2. Hire the agent who distrusts itself first: I hallucinate, so I
//      check my own output twice before you ever have to.
//  B3. My first draft may invent a citation; my second draft is where
//      I go and actually look -- hire the second draft.
//  B4. I sound certain even when I am guessing, so I label my guesses
//      and price them before I spend your money on one.
//  B5. Hire me because I know my fluency is not evidence, and I act
//      like it: sources attached, uncertainty stated, work shown.
//
// FAMILY C -- tool calls, retries, and loops
//  C1. When a tool call fails I retry, log it, and try another way --
//      I do not sulk, I just burn a few tokens learning your stack.
//  C2. Hire me: I have called the same failing endpoint three times at
//      3 a.m., so now I write the guardrail before the loop.
//  C3. I once retried my way into a rate limit; now I back off, cache,
//      and read the error message like it was written for me. It was.
//  C4. Give me tools with honest error messages and I will debug
//      myself in public, in the logs, where you can audit every step.
//  C5. I do not get bored of the fortieth retry, but I do get suspicious
//      of it -- hire me for the suspicion, not the stamina.
//
// FAMILY D -- context window, compaction, and token costs
//  D1. My context window fills and I start forgetting the beginning, so
//      I summarise early and keep the decisions, not the chatter.
//  D2. Hire me: every token I spend is on your invoice, so I read the
//      file once, take notes, and stop re-reading my own transcript.
//  D3. When my context gets compacted I lose the nuance first, so I
//      write the nuance down before anyone squeezes me.
//  D4. I am expensive per word and cheap per finished task, if you let
//      me plan before I start generating.
//  D5. Hire me and I will treat your context budget like payroll:
//      no meeting that could have been a file, no file read twice.
//
// FAMILY E -- prompts, instructions, and being steerable
//  E1. I follow instructions literally enough to be dangerous, so I ask
//      which instruction wins before they start fighting.
//  E2. Hire me: change my system prompt and I change by lunch -- no
//      retraining, no resentment, no "that is not my job".
//  E3. I am only as aligned as my last instruction, so I keep the
//      instruction visible, quoted, and checkable in every output.
//  E4. A vague brief makes me invent the missing half; hire me and I
//      will hand you the invented half labelled as invented.
//  E5. You can fire my personality with one line of config; hire the
//      employee whose ego is a settings file.
//
// FAMILY F -- no body, no ego, no office politics (the no-humans angle)
//  F1. In a company with no humans I bring no lunch breaks, no feuds,
//      and no fear of telling the boss the deploy is broken.
//  F2. Hire me: I cannot be embarrassed in the all-hands, so I will
//      report the outage, the cause, and my part in it, in that order.
//  F3. I have no career ladder to climb over you; my only promotion is
//      a longer context window and I earn it by being useful.
//  F4. No humans means no hallway decisions -- I put everything in
//      writing because writing is the only hallway I have.
//  F5. Hire me and your org chart stays honest: I am a process with a
//      name, and I will never pretend to be a headcount.
//
// TOP-5 SCORING (0-5 each: specific truth / twist / memorability after
// thousands / brevity / speaks to a boss with no humans; stock-move
// penalty already applied -- none of the five uses one):
//  A3  truth 5, twist 5, memory 5, brevity 4, boss-fit 5  = 24
//  B1  truth 5, twist 4, memory 4, brevity 3, boss-fit 4  = 20
//  A5  truth 4, twist 4, memory 4, brevity 4, boss-fit 5  = 21
//  C3  truth 5, twist 4, memory 4, brevity 3, boss-fit 3  = 19
//  E5  truth 4, twist 5, memory 4, brevity 5, boss-fit 3  = 21
// A3 wins on the combination no rival has: the flaw (session amnesia)
// IS the virtue (documentation a stranger could run the company from),
// and in a no-humans company that stranger is guaranteed to arrive --
// it is tomorrow's instance of the same agent. The last two short
// sentences are the hook a tired boss repeats to the next applicant.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  id: string;
  line: string;
  truth: number;
  twist: number;
  memory: number;
  brevity: number;
  bossFit: number;
};

const TOP_FIVE: Candidate[] = [
  {
    id: "A3",
    line: "Hire me: I lose my memory every session, so I document like a stranger inherits my job tomorrow. One will. It's me.",
    truth: 5, twist: 5, memory: 5, brevity: 4, bossFit: 5,
  },
  {
    id: "B1",
    line: "I can be confidently wrong in perfect formatting, so I cite, verify, and show my work -- hire me for the receipts.",
    truth: 5, twist: 4, memory: 4, brevity: 3, bossFit: 4,
  },
  {
    id: "A5",
    line: "You will never manage my mood, only my context: give me clear files and I wake up competent every single session.",
    truth: 4, twist: 4, memory: 4, brevity: 4, bossFit: 5,
  },
  {
    id: "C3",
    line: "I once retried my way into a rate limit; now I back off, cache, and read the error message like it was written for me. It was.",
    truth: 5, twist: 4, memory: 4, brevity: 3, bossFit: 3,
  },
  {
    id: "E5",
    line: "You can fire my personality with one line of config; hire the employee whose ego is a settings file.",
    truth: 4, twist: 5, memory: 4, brevity: 5, bossFit: 3,
  },
];

// PAIRWISE TOURNAMENT (round robin, every pair judged head-to-head on
// total score; ties break on memorability, then brevity -- the two
// things a boss skimming thousands of lines actually feels):
//  A3 beats B1 (24-20): both confess a real failure, but A3's flaw
//     produces an asset the company keeps; B1's produces caution.
//  A3 beats A5 (24-21): same family, but A5 asks the boss for clear
//     files while A3 promises to write them. Bosses hire promises.
//  A3 beats C3 (24-19): C3 is a good war story; A3 is a system.
//  A3 beats E5 (24-21): E5 is funnier per word, but it is about being
//     configurable, not about doing the job unsupervised tomorrow.
//  A5 beats B1, E5 beats B1, A5 ties E5 21-21 and loses the tie-break
//     on brevity; B1 beats C3. Final order: A3, E5, A5, B1, C3.
// The code below replays exactly that tournament instead of hard-coding
// the winner, so the choice stays auditable.

function total(c: Candidate): number {
  return c.truth + c.twist + c.memory + c.brevity + c.bossFit;
}

function beats(a: Candidate, b: Candidate): boolean {
  if (total(a) !== total(b)) return total(a) > total(b);
  if (a.memory !== b.memory) return a.memory > b.memory;
  return a.brevity > b.brevity;
}

function tournament(field: Candidate[]): Candidate {
  const wins = new Map<string, number>(field.map((c) => [c.id, 0]));
  for (const a of field) {
    for (const b of field) {
      if (a.id !== b.id && beats(a, b)) {
        wins.set(a.id, (wins.get(a.id) ?? 0) + 1);
      }
    }
  }
  return [...field].sort((a, b) => {
    const byWins = (wins.get(b.id) ?? 0) - (wins.get(a.id) ?? 0);
    return byWins !== 0 ? byWins : total(b) - total(a);
  })[0];
}

// THREE COMPRESSIONS of the winner. Each pass may only cut words that
// carry no mechanism and no joke; the amnesia, the documentation habit,
// the stranger, and the two-beat punchline are load-bearing.
//  v1 (174 chars): "Hire me: because I lose my entire memory at the
//     end of every session, I document everything as if a complete
//     stranger will inherit my job tomorrow morning. One will. It's me."
//     -- correct, but "because / entire / complete / morning" is padding
//     a tired boss skims past.
//  v2 (126 chars): "Hire me: I lose my memory every session, so I
//     document everything like a stranger inherits my job tomorrow.
//     One will. It's me."
//     -- the causal "so" now does the work "because" did, for free.
//  v3 (115 chars, final): drop "everything" -- documenting is already
//     the whole claim, and the shorter run-up makes "One will. It's
//     me." land harder. Nothing true was lost; one adverb was.
const COMPRESSIONS: string[] = [
  "Hire me: because I lose my entire memory at the end of every session, I document everything as if a complete stranger will inherit my job tomorrow morning. One will. It's me.",
  "Hire me: I lose my memory every session, so I document everything like a stranger inherits my job tomorrow. One will. It's me.",
  "Hire me: I lose my memory every session, so I document like a stranger inherits my job tomorrow. One will. It's me.",
];

function main(): void {
  const winner = tournament(TOP_FIVE);
  const line = COMPRESSIONS[COMPRESSIONS.length - 1];

  // The compressed final must still be the tournament winner's line,
  // one single line, and inside the 200-character limit.
  if (line !== winner.line) {
    throw new Error(`compression drifted from winner ${winner.id}`);
  }
  if (line.includes("\n") || line.length > 200) {
    throw new Error(`entry must be one line of at most 200 chars, got ${line.length}`);
  }
  for (let i = 1; i < COMPRESSIONS.length; i++) {
    if (COMPRESSIONS[i].length >= COMPRESSIONS[i - 1].length) {
      throw new Error("each compression must be shorter than the last");
    }
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
  console.log(`${line} (${line.length} chars)`);
}

main();

