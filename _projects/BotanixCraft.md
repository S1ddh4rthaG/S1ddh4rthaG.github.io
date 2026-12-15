---
name: BotanixCraft
tools: [Three.js, React, Solidity, Spiderchain]
image: /assets/imgs/BotanixCraft.png
description: A browser-based 3D editor, game player and marketplace built for SpiderHack.
---

# BotanixCraft

## SpiderHack 2024 · Third place and Most Creative Award

I wanted to keep the gap between editing a level and playing it as small as possible. In BotanixCraft, you can move an object, change the lighting and try the level without leaving the browser.

## Inside the editor

I used React for the editor controls and React Three Fiber to connect them to the Three.js scene. The editor shows lighting changes as you make them. In play mode, collision detection determines where the player can move.

## Publishing a game

The marketplace lets creators list a finished game and players buy a licence with their wallet. Solidity contracts on Spiderchain keep track of who owns each licence.

{% include elements/button.html link="https://botanix-craft-engine.vercel.app/" text="Open the editor" %}
{% include elements/button.html link="https://dorahacks.io/buidl/10893" text="SpiderHack submission" %}
