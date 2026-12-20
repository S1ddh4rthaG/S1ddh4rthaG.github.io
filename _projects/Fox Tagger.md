---
name: FoxTagger
tools: [MetaMask Snaps, React, TypeScript, Gatsby, XMTP]
image: /assets/imgs/FoxTagger.png
description: A budgeting tool for MetaMask that tracks spending across wallet addresses and supports payment requests in ETH.
---

# FoxTagger

## 11th Inter IIT Tech Meet · Silver Medal

We built FoxTagger so a single budget could cover payments to several wallets. Each address can carry more than one tag, and each tag has its own spending limit.

{% assign project = site.data.valley.first.entries | where: "id", "fox-tagger" | first %}
{% include elements/figure.html image=project.photo.path alt=project.photo.alt caption="Our FoxTagger team in the lab, 2023." %}

## A budget for a tag

Say you pay three different people for meals. Tag all three addresses **Food** and set one spending limit. Each payment counts towards the same total, and FoxTagger lets you know when you reach it.

The Snap keeps a separate set of tags and totals for each sending account. It remembers the last transaction it checked and whether it’s already sent an alert.

## The companion app

We used React and Gatsby to chart spending by tag. We also added payment requests over XMTP. If you cover dinner, you can ask a friend for their share in ETH.

{% include elements/button.html link="https://github.com/shree675/FoxTagger" text="Source code on GitHub" %}
