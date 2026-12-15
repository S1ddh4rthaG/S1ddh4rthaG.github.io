---
name: sudoAPTos
tools: [MetaMask Snaps, React, TypeScript, Aptos SDK]
image: /assets/imgs/sudoAPTos.png
description: A MetaMask Snap for Aptos accounts, token balances and Move contract calls.
---

# sudoAPTos

## 12th Inter IIT Tech Meet · Eighth place

For my second Inter IIT Tech Meet, I worked on another MetaMask Snap. [FoxTagger]({{ '/projects/fox-tagger' | relative_url }}) organised past payments. This time we focused on what you see before you sign one.

## An Aptos account in MetaMask

The Snap derives an Aptos account from the wallet you already use. Our React app uses the Aptos SDK to show its token balances, NFTs and transaction history.

## Reviewing a contract call

When an app calls a Move contract, the Snap decodes the request so you can review the function and its arguments in MetaMask. Once you approve it, the Snap signs the transaction and sends it to Aptos.

{% include elements/button.html link="https://github.com/S1ddh4rthaG/sudoAPTos" text="Source code on GitHub" %}
