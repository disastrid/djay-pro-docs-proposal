---
id: crossfader-fx
title: Crossfader FX
sidebar_label: Crossfader FX
description: Configure Crossfader FX transitions, effect types, duration controls, and tempo sync behavior in djay Pro.
tags: [pro, crossfader, transitions, modulation]
---

import ProBadge from '@site/src/components/ProBadge';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Admonition from '@theme/Admonition';
import Link from '@docusaurus/Link';

# Crossfader FX <ProBadge />

Crossfader FX is a set of automated transition effects that are applied as you fade between two tracks, such as a filter, volume curve, or EQ. These effects also include ways of mixing individual parts like vocals or drums using Neural Mix™. You can apply Crossfader FX when you move the crossfader, and when you trigger the fader to move automatically using Auto Fade. These effects add interest and variety to transitions between two tracks, and offer creative possibilities to the crossfade that's core to every DJ set.

:::note
Crossfader FX is a real-time tool that offers creative possibilities for crossfading between two tracks. If you’re looking for an explanation of the Crossfader and how it helps you route audio, <Link to="/docs/routing/crossfader">find that here</Link>.
:::

## Turning Crossfader FX on and off

You can turn Crossfader FX on and off in two ways:

- **In the Crossfader FX menu.** Click the arrow beside the crossfader to open the menu, and enable/disable Crossfader FX with the toggle.
- **In Settings.** In `Settings > Mixer`, use the **Enable Crossfader FX** toggle.

<div style={{display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'center', padding: '14px', margin: '1.25rem 0', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(128, 128, 128, 0.25)', borderRadius: '12px'}}>
  <img src={useBaseUrl('/img/crossfader_menu_01.png')} alt="The Crossfader FX button to the right of the crossfader" style={{flex: '1 1 240px', maxWidth: '48%', maxHeight: '300px', objectFit: 'contain', borderRadius: '8px'}} />
  <img src={useBaseUrl('/img/crossfader_menu_02.png')} alt="Open Crossfader FX menu" style={{flex: '1 1 240px', maxWidth: '48%', maxHeight: '300px', objectFit: 'contain', borderRadius: '8px'}} />
</div>

*Figure 2 — Left: The Crossfader FX button is to the right of the crossfader. Right: Click the trigger to open the menu, where you can turn Crossfader FX on and off, choose the effect you want to use, and trigger Auto Fade.*

## Using Auto Fade

You can move the crossfader yourself with the Crossfader FX applied, but you can also set the crossfader to Auto Fade, meaning it moves automatically over a specific amount of time. You can also control how the two tracks sync.

There are three elements to this, all found at the bottom of the Crossfader FX menu:

- **Tempo Blend.** Turning Tempo Blend on automatically syncs two tracks with different BPMs during the transition, allowing a smooth glide from the outgoing track’s BPM to the incoming track’s BPM.
- **Choose the duration.** At the bottom you can select the duration of the transition in bars:
  - `0` (instantaneous)
  - `1`, `2`, `4`, `8`, `16`, or `32` bars
  - `Phrase` (lasting for the rest of the current song section)
- **Trigger Auto Fade.** Click the Auto Fade trigger to start the transition. *Note: For faster access to Auto Fade, use the arrow keys on your keyboard to trigger the transition.*

<div style={{display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'center', padding: '14px', margin: '1.25rem 0', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(128, 128, 128, 0.25)', borderRadius: '12px'}}>
  <img src={useBaseUrl('/img/controls_01.png')} alt="Auto Fade trigger at the bottom of the Crossfader FX menu" style={{flex: '1 1 240px', maxWidth: '48%', maxHeight: '300px', objectFit: 'contain', borderRadius: '8px'}} />
  <img src={useBaseUrl('/img/controls_02.png')} alt="Duration selector at the bottom of the Crossfader FX menu" style={{flex: '1 1 240px', maxWidth: '48%', maxHeight: '300px', objectFit: 'contain', borderRadius: '8px'}} />
</div>

*Figure 3 — Inside the Crossfader FX menu scroll to the bottom. Left: Auto Fade trigger. Click this to start the transition over your chosen duration. Right: Duration selector. Use this to specify how long the Auto Fade transition lasts.*

## Try it (interactive demo)

This is a simplified interface that shows you how transitions work through visualisations. You can choose the duration, and click the `<` and `>` buttons on either side of the crossfader to trigger it, or drag the crossfader yourself.

<iframe
  src={useBaseUrl('/demos/crossfader-fx-diagram.html')}
  title="Interactive Crossfader FX & Neural Mix Schematic"
  style={{width: '100%', height: '820px', border: '1px solid #232730', borderRadius: '8px', background: '#0D0F12'}}
  allow="autoplay"
/>

## Crossfader FX tips

- **Watch for clashing low ends and vocals:** Standard volume fades can make two kick drums or two lead vocals collide across the middle of a transition. Use EQ (for a low-end bass swap), Neural Mix (Vocal Cut), or Neural Mix (Drum Cut) to keep the mix clean.
- **Crossfader FX vs. the standard crossfader:** The crossfader itself handles signal routing between decks, and Crossfader FX applies real-time processing on top of that movement. Turning Crossfader FX off returns the slider to a plain volume fade without affecting your deck assignment or line-fader curve.
- **Use Phrase duration for cleaner drops:** Choosing Phrase for your Auto Fade duration instead of a fixed bar count (like 4 or 8 bars) ensures the transition finishes right at the end of the outgoing track's current section, giving the incoming track a clean intro. This is helpful when mixing unprepped tracks without manual cue points.