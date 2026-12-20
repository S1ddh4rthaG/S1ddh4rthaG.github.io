---
name: BNBCraft
tools: [React, BNB Greenfield, Solidity, opBNB]
image: /assets/imgs/BNBCraft.png
description: Create and sell games on BNB Chain, with all game assets stored on BNB Greenfield.
---

# BNBCraft

## BNB Chain Q1 Hackathon 2024 · Potential Award

We brought the game editor and store from [BotanixCraft]({{ '/projects/botanixcraft' | relative_url }}) to BNB Chain. Creators can publish a game straight from the editor, and players can buy a copy and transfer it to another player.

## Where the game lives

When a creator publishes a game, the editor uploads its models, textures and scripts to BNB Greenfield. A Solidity contract on opBNB handles purchases and issues a licence for each copy.

## Passing it on

The licence is an ERC-721 token. Before loading the game, BNBCraft checks which wallet holds it. Transferring the token changes who can play without moving any of the game files.

{% include elements/button.html link="https://dorahacks.io/buidl/10519" text="Hackathon submission" %}
{% include elements/button.html link="https://x.com/BNBCHAIN/status/1770566766499959100" text="Results from BNB Chain" %}
