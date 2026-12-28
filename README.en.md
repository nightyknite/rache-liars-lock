# RACHE: LIAR'S LOCK

A face-to-face psychological browser game against RACHE, a dark-punk girl with a subculture streak. Three boxes sit on the table between you — find the one with the golden key, and each correct guess opens one stage of the lock on her heart. The girl who had you wrapped around her finger slowly loses her composure and starts to open up.

**[Play in your browser](https://nightyknite.github.io/rache-liars-lock/)** (PC and mobile, no install needed — Japanese / English toggle in game)

![RACHE: LIAR'S LOCK title screen](docs/title.svg)

[日本語版 README](README.md)

## Rules

There are three small boxes on the table:

- One holds the **golden key**
- One is **empty**
- One holds a **trap**

Only RACHE knows what is inside. She will lie and use her reactions to mislead you.

1. RACHE makes one statement about the boxes (it may be true or a lie)
2. Before opening a box, you may use up to 3 actions to draw out her reactions
3. Open one box
   - Key: one stage of her heart's lock opens
   - Empty: a miss. She teases you
   - Trap: you lose one heart
4. Open all 3 stages of the lock to clear the game, and RACHE shares one of her true feelings (8 patterns)
5. Lose all your hearts and it ends with "See you tomorrow"

The first round is a practice round with no bluffs, explaining how to read her reactions as you go. From the second round on, bluffs are mixed in, and she gets harder to read as the lock opens.

## Actions

| Action | How it works | How to read it |
| --- | --- | --- |
| Feint | Once per round. Point at a box to see her reaction — the strongest information | If she tries to stop you, it might be the key. If she encourages you, it might be the trap |
| Ask | Ask what is inside a chosen box | Her answer may be a lie. Compare it with her first statement to spot contradictions |
| Provoke | Get her worked up until she blurts out something close to the truth | Watch which box she avoids — the avoided box tends to hold the key |
| Wait in silence | Let her get bored until her gaze slips | See which box her eyes drift to — she tends to look at the key |

Her reactions are tendencies, not guarantees. Repeating the same action makes her reactions duller as she gets used to it, so mix your actions and combine all 3 clues before opening the box that most likely holds the key.

After you open a box, the game reveals the contents of all three boxes and whether each clue was genuine or a bluff. You can learn why you missed, pick up on her habits, and use them next time.

![RACHE expression sheet](docs/expressions.svg)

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
