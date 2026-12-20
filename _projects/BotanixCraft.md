---
name: BotanixCraft
tools: [Three.js, React, Solidity, Spiderchain]
image: /assets/imgs/BotanixCraft.png
description: Build, playtest and sell 3D games on Botanix, with all game assets stored onchain.
---

# BotanixCraft

## SpiderHack 2024 · Third place and Most Creative Award

We built a browser editor and a game store on Botanix. You can build a level, play it as you go and publish the finished game with all its assets onchain.

## Inside the editor

We used React for the editor controls and React Three Fiber to connect them to the Three.js scene. You can adjust the lighting as you build, then switch to play mode to see where a player can go.

## Publishing a game

The marketplace lets creators list a finished game and players buy a licence with their wallet. Solidity contracts on Spiderchain keep track of who owns each licence.

{% include elements/button.html link="https://botanix-craft-engine.vercel.app/" text="Open the editor" %}
{% include elements/button.html link="https://dorahacks.io/buidl/10893" text="SpiderHack submission" %}
