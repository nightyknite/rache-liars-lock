# RACHE: LIAR'S LOCK

A face-to-face psychological browser game against RACHE, a dark-punk girl. She hides a golden key in her right hand, her left hand, or her hair. Each time you find it, one stage of the lock on her heart opens, and the girl who had you wrapped around her finger slowly loses her composure and starts to open up.

**[Play in your browser](https://nightyknite.github.io/rache-liars-lock/)** (PC and mobile, no install needed — Japanese / English toggle in game)

[日本語版 README](README.md)　/　[Play on itch.io](https://nightyknite.itch.io/rache-liars-lock)

![RACHE: LIAR'S LOCK title screen](docs/screenshot-title.svg)

## Story

Beyond the keyhole is a small room where lost keys are kept. RACHE is its keeper, and the rules say a key may only be handed to someone who truly needs it — so she tests you with lies and reactions. You arrived in your sleep, on a night when you lost something important.

## Modes

- **STORY MODE**: Seven days of games with RACHE, uncovering her secrets and true feelings. She remembers how you play and adapts to your habits. Autosaves, resumes mid-story, and branches into four endings.
- **QUICK PLAY**: Open the three stages of her heart's lock in a short session.
- **COLLECTION / RECORDS**: 20 confessions to collect, plus records and 10 achievements.
- Three difficulty levels: EASY / NORMAL / HARD.

## Rules

RACHE hides something in three places:

- The **golden key** (right hand, left hand, or hair)
- An **empty** place
- A **trap** (a thumbtack, a surprise bug — her idea of a joke)

Only RACHE knows what is where. She will lie and use her reactions to mislead you. Her mood also changes every round, and the meaning of her gaze and gestures changes with it.

- **Careless**: her gaze goes to the key; the place she avoids when provoked, and the place she stops you from picking, are both the key
- **Guarded**: her gaze deliberately avoids the key; she avoids the key when provoked, but stops you at the trap to lure you in
- **Clingy**: her gaze goes to the key; she avoids the trap when provoked (she is worried about you), and stops you at the trap

Read which RACHE you are facing before you read where the key is. Her mood shows in her opening line and gestures.

1. RACHE makes one statement (it may be true or a lie)
2. Before the reveal, you may use up to 3 actions to draw out her reactions
3. Pick one place and make her reveal it
   - Key: one stage of her heart's lock opens
   - Empty: a miss. She teases you
   - Trap: you lose one heart
4. Open all 3 stages of the lock to clear the game; a dedicated ending screen shows one of her true feelings (8 patterns)
5. Lose all your hearts and it ends with "See you tomorrow"

Finding the key with at most one action restores one heart. Sometimes trusting your gut beats probing forever.

The first round is a practice round that explains how to read her mood as you go. Reading guides stay until the first lock opens; from the second lock on, your clue memo keeps only the facts.

## Actions

| Action | How it works | How to read it |
| --- | --- | --- |
| Feint | Once per round. Point at a place to see her reaction — the strongest information | What stopping you means depends on her mood: the key when Careless, the trap when Guarded or Clingy |
| Ask | Ask what is in a chosen place | Her answer may be a lie. Compare it with her first statement to spot contradictions |
| Provoke | Get her worked up until she blurts out something close to the truth | Watch which place she avoids — that also depends on her mood |
| Wait in silence | Let her get bored until her gaze slips | See where her eyes drift. Only when Guarded does she deliberately look away from the key |

Her reactions are tendencies, not guarantees. Repeating the same action makes her reactions duller as she gets used to it, so mix your actions and combine your clues.

After the reveal, the game shows all three places, her mood that round, and whether each clue followed her mood's rules. You can learn why you missed, pick up on her habits, and use them next time.

![Gameplay screen](docs/screenshot-game.svg)

## Character: RACHE

- Black bob with purple inner color, small horns, piercings, a silver necklace
- Black long-sleeved top, red plaid skirt, bare legs, chunky black platform boots
- Odd eyes: one red eye with a keyhole pupil, one purple eye with a gear
- Languid and provocative, speaks in short lines
- Strong-willed and loves teasing. She lies to hide her embarrassment, but she is kind underneath

> "Huh. Not bad."
> "Wait, you actually believed that?"
> "I'm not even mad."
> "...You're leaving?"

## Running locally

No build step needed. Serve the repository root and open the URL shown, or just open `index.html` directly (all images are embedded).

```sh
python3 -m http.server 8765 --bind 127.0.0.1
# open http://127.0.0.1:8765/
```

## Structure

- `index.html`: the game itself (HTML/CSS/JavaScript, single file with embedded images)
- `docs/`: images for the README

No external libraries or server. Published with GitHub Pages (main branch).
