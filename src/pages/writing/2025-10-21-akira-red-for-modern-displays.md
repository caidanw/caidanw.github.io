---
layout: src/layouts/BlogPost.astro
title: 'Akira Red for Modern Displays'
date: '2025-10-21T13:36:20-07:00'
description: 'Bringing beloved colors from pop culture into the P3 color gamut'
---

**TLDR;** I created a tool that I call [Chromatic Breach](https://caidan.dev/artifacts/001-chromatic-breach/) that allows you to take various colors from pop culture and chroma boost them into the P3 color gamut while still retaining the same feeling.

Below is my journey of why and how I came about creating this tool.

For my new pet project website, [artifacts/](https://caidan.dev/artifacts/), I was toying around with colors and eventually landed on a neutral greyscale for most of the background and text and Akira red for the accent color.

![CSS color variables: seven oklch grays from white to black, and Akira red as #e12120](../../assets/writing/akira-red-for-modern-displays/color-palette.png)

As you can see from the color palette above, I've been playing around with the [oklch](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/oklch) color space. However, Akira red was first defined as a HEX code. I wanted Akira red as an oklch color, which is pretty simple to convert. Soon after converting I had the idea to shift Akira red into the P3 color gamut to take advantage of modern displays.

How would we shift a color from the SRGB color gamut over into the P3 gamut? Well the `c` in `lch` stands for chroma. Which is similar to the saturation value of `hsl`. So I experimented with modifying the color and discovered the process of which I'm now calling "Chroma Boosting".

Here's what it looks like when you chroma boost Akira red, with increments of `0.025`. I personally like a chroma boost of `+0.027` for Akira red, which brings it into P3 while still keeping the _feeling_.

![Chromatic Breach comparing the original #E12120 with a +0.027 chroma boost, above swatches boosted from +0.025 to +0.150](../../assets/writing/akira-red-for-modern-displays/chromatic-breach.png)

_Note that your display may not support the P3 color gamut._

You can test this by visiting my tool [Chromatic Breach](https://caidan.dev/artifacts/001-chromatic-breach/) where it'll tell you if your device is supported.

Some notes about this tool:

- Boosting the color too far often distorts the characteristics of the color to the point where it may no longer _feel_ the like the same color. I've found that the 0.025-0.050 chroma boost is the best for retaining that color feel.
- While you can put in any hex code you'd like, the color works best with already vibrant colors. Same goes for anything on the pure neutral grayscale (since technically the chroma value isn't used for pure grays). I've pre-loaded the tool with a handful of pop culture colors that are fun to play around with to get a sense of which chroma boost values work best.
- Due to the nature of how `oklch` is laid out, there will be a point where boosting the chroma more won't do anything for the color and you'll be clipped to the edge of the P3 color gamut. The best colors for chroma boosting are green, red, and blue in that order.
- There is a handy little CSS snippet generator if you'd like to use the color on your site, which includes a fallback to the original HEX code if the display doesn't support the P3 gamut.
- If you're on a MacBook, make sure to turn off True Tone and Night Shift to get the best experience and prevent the chroma boosting from not working.

Thanks for reading, I'll be creating more fun tools like this in the future on my [artifacts/](https://caidan.dev/artifacts/) site.
