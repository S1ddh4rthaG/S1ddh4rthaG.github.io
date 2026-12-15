---
name: BNBCraft
tools: [React, BNB Greenfield, Solidity, opBNB]
image: /assets/imgs/BNBCraft.png
description: A game publishing tool that stores game files on BNB Greenfield and issues transferable licences on opBNB.
---

# BNBCraft

## BNB Chain Q1 Hackathon 2024 · Potential Award

BNBCraft lets you pass a digital game on to a friend much like you’d hand over a cartridge. The part that changes hands is the licence.

## Where the game lives

When a creator publishes a game, the editor uploads its models, textures and scripts to BNB Greenfield. A Solidity contract on opBNB handles purchases and issues a licence for each copy.

## Passing it on

The licence is an ERC-721 token. Before loading the game, BNBCraft checks which wallet holds it. Transferring the token changes who can play without moving any of the game files.

{% include elements/button.html link="https://dorahacks.io/buidl/10519" text="Hackathon submission" %}
{% include elements/button.html link="https://x.com/BNBCHAIN/status/1770566766499959100" text="Results from BNB Chain" %}
