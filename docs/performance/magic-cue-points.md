---
id: magic-cue-points
title: Magic Cue Points
sidebar_label: Magic Cue Points
sidebar_position: 2
description: Automatically place temporary cue points on key musical sections as soon as you load a track.
tags: [pro, cue-points, tracksense]
---

import ProBadge from '@site/src/components/ProBadge';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Admonition from '@theme/Admonition';

# Magic Cue Points <ProBadge />

Magic Cue Points are cue points that djay Pro automatically places on a track as soon as you load it, marking key musical moments like the start of a buildup, chorus, or drop. Instead of manually prepping every track before a set, you can jump straight into unfamiliar songs and mix on the fly. Magic Cue Points don’t affect any Hot Cues you’ve previously configured.

## Magic Cue Points: a distinct type

Besides Magic Cue Points, djay Pro has two other types of cue points: **Start Cues** (which set places you can jump to with the Cue button), and **Hot Cues** (cue points you set yourself and save on pads).

Magic Cue Points are distinct because they’re automated, rules-based cues generated when you load a song. When you load a track, [TrackSense](/docs/performance/tracksense) analyzes it and divides it into parts like verse, chorus, or drop. By turning on Magic Cue Points, you can load the start of these sections into a set of pads, so instead of using the Cue button you can skip around in the song quickly and easily.

You can recognize Magic Cue Points from the play icon in the pads and the markers on the waveforms. If they’re set by you, the play icons and markers are **solid**; if they’re set by Magic Cue Points, they’ll be **outlined**.

<div style={{display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'center', padding: '14px', margin: '1.25rem 0', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(128, 128, 128, 0.25)', borderRadius: '12px'}}>
  <img src={useBaseUrl('/img/cuepoints_01.png')} alt="Bank A showing DJ-set Hot Cues with solid play icons and solid waveform markers" style={{flex: '1 1 240px', maxWidth: '48%', maxHeight: '300px', objectFit: 'contain', borderRadius: '8px'}} />
  <img src={useBaseUrl('/img/cuepoints_02.png')} alt="Bank B showing automatically populated Magic Cue Points with outlined play icons and outlined waveform markers" style={{flex: '1 1 240px', maxWidth: '48%', maxHeight: '300px', objectFit: 'contain', borderRadius: '8px'}} />
</div>

*Figure 1. Left: Bank A with DJ-set Hot Cues. Cue points you create appear with **solid** play icons and waveform markers. Right: Bank B automatically populated with Magic Cue Points (Intro, Verse, Chorus, Drop, Outro). Automated cue points appear with **outlined** play icons and waveform markers.*

## Turning Magic Cue Points on or off

1. **Global setting:** Open `Settings > Magic Cue Points` and turn **Magic Cue Points** on.
2. **Per deck:** Click the **Magic Cue Points** <svg width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true" style={{display: 'inline-block', verticalAlign: '-0.125em'}}><path fill="currentColor" d="M17 2a1 1 0 0 1 1 1q0 1.477.087 2.06c.027.184.075.5.214.639s.455.187.639.214Q19.523 6 21 6a1 1 0 0 1 0 2q-1.477 0-2.06.087c-.184.027-.5.075-.639.214s-.187.455-.214.639Q18 9.523 18 11a1 1 0 0 1-2 0q0-1.477-.087-2.06c-.027-.184-.075-.5-.214-.639s-.455-.187-.639-.214Q14.477 8 13 8a1 1 0 0 1 0-2q1.477 0 2.06-.087c.184-.027.5-.075.639-.214s.187-.455.214-.639Q16 4.477 16 3a1 1 0 0 1 1-1M9 8a1 1 0 0 1 1 1c0 .617.162 1.223.422 1.78c.287.61.68 1.164 1.16 1.638c.474.48 1.028.873 1.638 1.16c.557.26 1.163.422 1.78.422a1 1 0 0 1 0 2c-.617 0-1.223.162-1.78.422c-.61.287-1.164.68-1.638 1.16a5.7 5.7 0 0 0-1.16 1.638c-.26.557-.422 1.163-.422 1.78a1 1 0 0 1-2 0c0-.617-.162-1.223-.422-1.78a5.7 5.7 0 0 0-1.16-1.638a5.7 5.7 0 0 0-1.638-1.16C4.223 16.162 3.617 16 3 16a1 1 0 0 1 0-2c.617 0 1.223-.162 1.78-.422a5.7 5.7 0 0 0 1.638-1.16a5.7 5.7 0 0 0 1.16-1.638C7.838 10.223 8 9.617 8 9a1 1 0 0 1 1-1" /></svg> button directly below the cue point pads to toggle them on or off for that deck.

## Setting your Magic Cue Points

There are two ways of setting Magic Cue Points: **Automatic** and **Custom**. Open `Settings > Magic Cue Points` to choose your method.

1. **Automatic:** djay Pro decides where cue points go. Choose how many to set (2, 4, or 8) and which bank to place them in (A or B). There’s also a toggle to hide your own Hot Cues when Magic Cue Points are on, or keep them visible.

<Admonition type="tip" title="Hardware pad fallback">
If you connect a hardware controller with fewer pads than your selected count, djay Pro switches to **Hardware Pads** automatically and restores your previous settings when you disconnect.
</Admonition>

2. **Custom:** You can set Magic Cue Points according to a preset you built manually, a built-in preset (**Mix Points**, **Vocal Sections**), or a rule set generated with **<svg width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true" style={{display: 'inline-block', verticalAlign: '-0.125em'}}><path fill="currentColor" d="M17 2a1 1 0 0 1 1 1q0 1.477.087 2.06c.027.184.075.5.214.639s.455.187.639.214Q19.523 6 21 6a1 1 0 0 1 0 2q-1.477 0-2.06.087c-.184.027-.5.075-.639.214s-.187.455-.214.639Q18 9.523 18 11a1 1 0 0 1-2 0q0-1.477-.087-2.06c-.027-.184-.075-.5-.214-.639s-.455-.187-.639-.214Q14.477 8 13 8a1 1 0 0 1 0-2q1.477 0 2.06-.087c.184-.027.5-.075.639-.214s.187-.455.214-.639Q16 4.477 16 3a1 1 0 0 1 1-1M9 8a1 1 0 0 1 1 1c0 .617.162 1.223.422 1.78c.287.61.68 1.164 1.16 1.638c.474.48 1.028.873 1.638 1.16c.557.26 1.163.422 1.78.422a1 1 0 0 1 0 2c-.617 0-1.223.162-1.78.422c-.61.287-1.164.68-1.638 1.16a5.7 5.7 0 0 0-1.16 1.638c-.26.557-.422 1.163-.422 1.78a1 1 0 0 1-2 0c0-.617-.162-1.223-.422-1.78a5.7 5.7 0 0 0-1.16-1.638a5.7 5.7 0 0 0-1.638-1.16C4.223 16.162 3.617 16 3 16a1 1 0 0 1 0-2c.617 0 1.223-.162 1.78-.422a5.7 5.7 0 0 0 1.638-1.16a5.7 5.7 0 0 0 1.16-1.638C7.838 10.223 8 9.617 8 9a1 1 0 0 1 1-1" /></svg> Learn from playlist ...**

Using the **<svg width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true" style={{display: 'inline-block', verticalAlign: '-0.125em'}}><path fill="currentColor" d="M17 2a1 1 0 0 1 1 1q0 1.477.087 2.06c.027.184.075.5.214.639s.455.187.639.214Q19.523 6 21 6a1 1 0 0 1 0 2q-1.477 0-2.06.087c-.184.027-.5.075-.639.214s-.187.455-.214.639Q18 9.523 18 11a1 1 0 0 1-2 0q0-1.477-.087-2.06c-.027-.184-.075-.5-.214-.639s-.455-.187-.639-.214Q14.477 8 13 8a1 1 0 0 1 0-2q1.477 0 2.06-.087c.184-.027.5-.075.639-.214s.187-.455.214-.639Q16 4.477 16 3a1 1 0 0 1 1-1M9 8a1 1 0 0 1 1 1c0 .617.162 1.223.422 1.78c.287.61.68 1.164 1.16 1.638c.474.48 1.028.873 1.638 1.16c.557.26 1.163.422 1.78.422a1 1 0 0 1 0 2c-.617 0-1.223.162-1.78.422c-.61.287-1.164.68-1.638 1.16a5.7 5.7 0 0 0-1.16 1.638c-.26.557-.422 1.163-.422 1.78a1 1 0 0 1-2 0c0-.617-.162-1.223-.422-1.78a5.7 5.7 0 0 0-1.16-1.638a5.7 5.7 0 0 0-1.638-1.16C4.223 16.162 3.617 16 3 16a1 1 0 0 1 0-2c.617 0 1.223-.162 1.78-.422a5.7 5.7 0 0 0 1.638-1.16a5.7 5.7 0 0 0 1.16-1.638C7.838 10.223 8 9.617 8 9a1 1 0 0 1 1-1" /></svg> Learn from Playlist ...** button lets you set Magic Cue Points according to how you’ve set them up yourself in other songs, extending your style to tracks you’ve never heard before.

<Admonition type="tip" title="Batch-save a playlist">
You can apply Magic Cue Points to every track in a playlist without loading them one by one:

1. Right-click a playlist or playlist folder in **My Collection**. *(Note: This must be a local collection on your computer, not a playlist from a streaming service.)*
2. Choose **Save Magic Cue Points**.
3. Pick **Automatic** or a preset (such as **Mix Points** or one of your own).
</Admonition>

## Using both your cue points and Magic Cue Points

In `Settings > Magic Cue Points`, use **Cue Point Bank** to choose whether Magic Cue Points fill **Bank A** (pads 1 to 8) or **Bank B** (pads 9 to 16). Then use **Hide existing user Cue Points** to control what happens on tracks that already have your saved cues:

- **Off:** Your own cue points stay on the pads. Toggle the **Magic Cue Points** button on the deck whenever you want to switch to them.
- **On:** Magic Cue Points fill the pads as soon as a track loads. Your own cue points are hidden, not deleted; turn off Magic Cue Points to bring them back.

<Admonition type="warning" title="Editing overwrites saved cues">
If **Hide existing user Cue Points** is **On** and you edit a Magic Cue Point on a track that already has your own cue points, djay Pro replaces your saved cues. A confirmation dialog asks you to click **Replace**, **Cancel**, or **Don't ask again**.
</Admonition>