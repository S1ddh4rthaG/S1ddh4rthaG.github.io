---
name: FoxTagger
tools: [MetaMask Snaps, React, TypeScript, Gatsby, XMTP]
image: /assets/imgs/FoxTagger.png
description: A MetaMask Snap that groups payments by tag, tracks spending limits and sends payment requests.
---

# FoxTagger

## 11th Inter IIT Tech Meet · Silver

For the MetaMask Snaps challenge, we built a way to group payments by what you bought, even when the money went to different wallets.

{% assign project = site.data.valley.first.entries | where: "id", "fox-tagger" | first %}
{% include elements/figure.html image=project.photo.path alt=project.photo.alt caption="Our FoxTagger team in the lab, 2023." %}

## A budget for a tag

Say you pay three different people for meals. Tag all three addresses **Food** and set one spending limit. Each payment counts towards the same total, and FoxTagger lets you know when you reach it.

The Snap keeps a separate set of tags and totals for each sending account. It remembers the last transaction it checked and whether it’s already sent an alert.

## The companion app

We used React and Gatsby to chart spending by tag. We also added payment requests over XMTP. If you cover dinner, you can ask a friend for their share in ETH.

{% include elements/button.html link="https://github.com/shree675/FoxTagger" text="Source code on GitHub" %}
