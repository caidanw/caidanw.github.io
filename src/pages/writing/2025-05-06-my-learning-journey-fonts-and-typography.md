---
layout: src/layouts/BlogPost.astro
title: 'My Learning Journey: Fonts and Typography'
date: '2025-05-06T18:34:31-07:00'
description: 'Fonts are everywhere - screens, signs, products, printed pages. Behind every letter is a blend of design, tech, and communication.'
---

Fonts are everywhere - screens, signs, products, printed pages. Behind every letter is a blend of design, tech, and communication. Whether you're building a brand or just picking a typeface for a poster, knowing your way around fonts can take your work from meh to amazing. I've been learning about typography recently, and here's what I've discovered.

## What Is a Font?

A font is basically a specific style and size of a typeface. It's the digital or physical representation of text that displays characters (or **glyphs**) that represent language sounds. Fonts need to be both functional and expressive. After learning about them for a bit, I've found they generally fall into a few main categories.

### Letters & Glyphs

Fonts are comprised of letters, which are glyphs used to represent sounds in language. While we usually refer to them as "letters", glyphs include everything - letters, punctuation, and special symbols. Most are made with just a few strokes and designed to be easy to recognize and read.

<figure class="on-white">

![Nine different drawings of the lowercase letter a](../../assets/writing/my-learning-journey-fonts-and-typography/a-small-glyphs.svg)

<figcaption>

_Different glyphs of the LATIN SMALL letter **A**. Unicode U+0061._

[_A-small glyphs.svg_](https://commons.wikimedia.org/wiki/File:A-small_glyphs.svg) by [Wickey-nl](https://commons.wikimedia.org/wiki/User:Wickey-nl) is licensed under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)

</figcaption>
</figure>

Letters represent parts of words and language, but glyphs are the specific drawing of a letter. You can use many different glyphs to represent the same letter, as shown above.

### Bitmap Fonts

Bitmap fonts are comprised of pixel-by-pixel representations of glyphs. They're often very small in file size and fast to render. This makes them perfect for space-constrained applications like BIOS chips and old-school video games.

<figure>

![“The quick brown fox jumps over the lazy dog 1234567890” in a pixel font](../../assets/writing/my-learning-journey-fonts-and-typography/pixelfont-bitmap.png)

<figcaption>

[_Pixelfont\_bitmap.png_](https://commons.wikimedia.org/wiki/File:Pixelfont_bitmap.png) by [Hendrike](https://commons.wikimedia.org/wiki/User:Hendrike) is licensed under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)

</figcaption>
</figure>

<figure>

![Names of AmigaOS bitmap fonts, each set in its own font at several sizes](../../assets/writing/my-learning-journey-fonts-and-typography/amigaos-bitmap-fonts.png)

<figcaption>

_Demo image showing different bitmap fonts included in AmigaOS 3.1. (Image has been upscaled 8x for modern displays.)_ [_AmigaOS\_3.1\_bitmap\_fonts.png_](https://commons.wikimedia.org/wiki/File:AmigaOS_3.1_bitmap_fonts.png) by [Morn](https://commons.wikimedia.org/wiki/User:Morn) is licensed under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)

</figcaption>
</figure>

The main issue is that they're hard to scale, often resulting in distorted or illegible text. Anti-aliasing helps by using shades of grey to trick our eyes into thinking there's a smooth line, though at larger sizes this can become messy and unreadable.

Very few are used in modern designs, with the exception being retro game fonts and other old school stylistic choices.

### Vector Fonts

Vector fonts are mathematical formulas that define the stroke and fill of a glyph. They're able to scale cleanly to any size without loosing clarity.

<figure class="on-white">

![The words Arial, Verdana, and Georgia, each in its own typeface](../../assets/writing/my-learning-journey-fonts-and-typography/core-fonts-for-the-web.png)

<figcaption>

_Arial, Verdana, and Georgia typed out in their own typefaces._

[_3\_Core\_Fonts\_for\_the\_web.png_](https://commons.wikimedia.org/wiki/File:3_Core_Fonts_for_the_web.png) by [Austin512](https://commons.wikimedia.org/wiki/User:Austin512) is licensed under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)

</figcaption>
</figure>

It may not be intuitive, but it's generally easier for computers to calculate the pixel coordinates of a vector font than with bitmaps. It's much easier to calculate the position and geometry of a few points on a vector image than to recall an entire pixel-by-pixel image, even at small sizes. Anti-aliasing is built-in because the computer can determine where it needs to round off certain pixels.

## What Is Typography?

Typography is the thoughtful blend of design and function in shaping text to be both legible and visually engaging. It's a must-have skill for graphic and digital design.

At its core, typography deals with **characters**, and the particular style of those characters is called a **typeface**. Each typeface has fonts with different weights, sizes, and styles.

## Types of Fonts

Fonts come in a bunch of categories, each with their own strengths and typical use cases.

### Serif

Serif fonts have decorative lines on the characters or "feet" at the ends of strokes, called _serifs_.

Originally, Gutenberg invented the printing press and modeled letters after handwritten and fancy calligraphy. Problem was that it took up a huge amount of space and wasn't very legible. Serif fonts were invented to be anti-traditionalist, but are today considered traditional, stable, and enduring of value. The first serif typeface was made by Nicolas Jenson in 1470, and was called the Roman type.

<figure class="on-white">

![AaBbCc in a serif typeface, with the serifs in red](../../assets/writing/my-learning-journey-fonts-and-typography/serif-highlighted.svg)

<figcaption>

[_Serif\_and\_sans-serif\_03.svg_](https://commons.wikimedia.org/wiki/File:Serif_and_sans-serif_03.svg) recreated by [Stannered](https://commons.wikimedia.org/wiki/User:Stannered), original by [Chmod007](https://en.wikipedia.org/wiki/User:Chmod007) is licensed under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)

</figcaption>
</figure>

Perfect if you want your design to seem _timeless_, avoid if you're designing something _contemporary_ or _playful_.

### Sans-Serif

Sans-serif fonts don't have those ornamental strokes that serif fonts do. The word _sans_ comes from French and means "without."

They have a modern look and clean feel, and are much more legible than serif fonts. Often they look a bit boring and generic, but that allows for much more flexibility and they can be used in a wide range of designs.

<figure class="on-white">

![AaBbCc in a sans-serif typeface](../../assets/writing/my-learning-journey-fonts-and-typography/sans-serif.svg)

<figcaption>

[_Serif\_and\_sans-serif\_01.svg_](https://commons.wikimedia.org/wiki/File:Serif_and_sans-serif_01.svg) recreated by [Stannered](https://commons.wikimedia.org/wiki/User:Stannered), original by [Chmod007](https://en.wikipedia.org/wiki/User:Chmod007) is licensed under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)

</figcaption>
</figure>

Most sans-serif fonts are **variable**, meaning you can adjust the sizing and thickness to create many variations with the same typeface. This lets you only need one typeface for your entire brand. They're much more legible, which is why they're the preferred choice for products, signs, billboards, keycaps, and so much more.

### Display

Display fonts are built for short chunks of text like headlines, logos, or posters. They can be serif, sans-serif, or something totally unique.

<figure>

![Umbra, a display font drawn only with shadows](../../assets/writing/my-learning-journey-fonts-and-typography/umbra.png)

![Astur, a display font made of wooden planks](../../assets/writing/my-learning-journey-fonts-and-typography/astur.png)

![Jim Crow, a striped display font with a drop shadow](../../assets/writing/my-learning-journey-fonts-and-typography/jim-crow.png)

![Willow, a tall, narrow display font](../../assets/writing/my-learning-journey-fonts-and-typography/willow.png)

<figcaption>

[_Umbra.png_](https://commons.wikimedia.org/wiki/File:Umbra.png)_,_ [_Astur.png_](https://commons.wikimedia.org/wiki/File:Astur.png)_,_ [_Jim\_Crow.png_](https://commons.wikimedia.org/wiki/File:Jim_Crow.png)_,_ [_Willow\_font.png_](https://commons.wikimedia.org/wiki/File:Willow_font.png) by [Chowbok](https://en.wikipedia.org/wiki/User:Chowbok) is licensed under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)

</figcaption>
</figure>

They're designed to be unique and stand out, but they don't work for paragraphs, labels, or buttons. Great for when you want a unique style for a small chunk of text.

### Script

Script fonts have refined subtle elegance. They're designed to look like traditional calligraphy: beautiful, classy, and timeless. They look elegant and are often used in invitations, fancy branding, or formal settings.

<figure class="on-white">

![Time Script, set in its own typeface](../../assets/writing/my-learning-journey-fonts-and-typography/time-script.png)

<figcaption>

[_Time\_Script\_(typeface\_name).png_](https://commons.wikimedia.org/wiki/File:Time_Script_%28typeface_name%29.png) by [Flamon](https://commons.wikimedia.org/wiki/User:Flamon) is licensed under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)

</figcaption>
</figure>

Not to be confused with handwritten typefaces, which are quite different.

### Handwritten

Handwritten fonts are usually created by a designer printing out letters in their own handwriting. They're much more playful but less elegant than script fonts.

They give you that unique human touch and work well in creative or informal contexts.

### Monospace

Every typeface is usually proportional, meaning the characters have different widths taking up more or less space. Monospace fonts force each character to take up the same width and space.

<figure>

![Three paragraphs about Server Mono, set in Server Mono](../../assets/writing/my-learning-journey-fonts-and-typography/server-mono.png)

<figcaption>

[_Server Mono_](https://servermono.com/) by [Caidan](https://bsky.app/profile/caidan.dev) is a screenshot

</figcaption>
</figure>

These fonts are often used for viewing code, but it's not uncommon to see them used practically or stylistically to give that retro or utilitarian vibe.

## Variability of Typefaces

Most modern fonts allow you to modify many features of the font, which is great for both utility and design flexibility.

### Font Size

One of the most fundamental aspects of modifying fonts, used for differentiating between titles, subtitles, and paragraphs. It's key for creating visual hierarchy.

Often measured in **pixels (px), points (pt), ems (em), and rems (rem)**.

### Optical Size

Not to be confused with font size, optical size refers to different vector sets depending on the font size. Usually done to increase legibility. Often times the computer will auto calculate this without needing to define it explicitly.

### Weight

To further increase the contrast and feel of a typeface, you can manipulate its weight. Which is essentially the boldness or thinness of a font.

Generally bolder fonts command more attention, used for titles and clickable elements. Thinner fonts are easier to read at small sizes, useful for paragraphs and labels.

Serif, handwritten, or script fonts usually only have two weight variants: regular and bold. Sans-serif and monospace fonts often have at least nine weight variants or are of variable weight, ranging from thin to black.

Two strategies for making these are either creating different fonts with varied weights, or by increasing the weight of the stroke around the vector image through a technique known as faux-bold.

### Italics

Italics are much easier to generate on the fly, because we can take the vector and bend/skew it slightly. Though there are many fonts that use an entirely different font for italics, which can be useful if you want to make it look different (e.g. changing serifs).

### Diacritics

Most fonts can get away with using generic diacritic marks (e.g. accent, umlaut, grave, macron, and cedilla), but some fonts will define their own diacritic marks for special characters (e.g. æ, œ) and stylistic purposes.

### Baseline, Capline, and x-height

- **Baseline**: The line on which the bottom of the characters are vertically aligned
- **Capline**: How tall the uppercase letters are
- **x-height**: How tall lowercase letters are (specifically the "x")

These dimensions affect how text aligns and feels on a page.

### Leading (Line Height)

In print typography, **leading** (pronounced _ledding_) determines the height between baselines. In digital design, this is called the **line-height**.

Default line height (in most applications) generally doesn't look good - it's usually 125% of the font size. While it's meant to look okay on most sizes, it doesn't fit one size perfectly.

Rule of thumb for line height is that it's inversely proportional to the font size. Smaller fonts need more leading for readability, while larger fonts can use tighter spacing. Though this is often typeface specific and usually requires some experimentation to find the right balance.

Fun fact: this term was derived from how much lead, the metal, was inserted between lines in print typesetting.

### Tracking (Letter Spacing)

In physical print, **tracking** is the uniform spacing between characters. In digital design, it's called **letter-spacing**.

It's also inversely proportional to size. The larger the font size, the more your eyes need to move to read the whole text. So by decreasing the tracking it can improve legibility and drastically alter the aesthetics of a design.

### Kerning

Besides monospace fonts, most will have different spaces between certain letter combinations. Kerning adjusts these spaces between specific pairs of letters to achieve visual balance. Well-kerned text just feels more polished and harmonious.

### Accessible Contrast

Color difference between your typography and background matters. To make sure everyone can read your text, especially people with visual impairments, maintain a strong **color contrast** between text and background.

Generally text is legible if you have a contrast ratio of 7:1 or greater. The Web Content Accessibility Guidelines (WCAG) recommend:

- **Minimum** contrast ratio: 4.5:1 for normal text
- **Enhanced** contrast ratio: 7:1 for maximum accessibility

## Final Thoughts

I'm still new to typography, but it's fascinating how it isn't just about picking a pretty font. It's about clarity, mood, tone, and communication. Understanding how fonts work, what makes them different, and how to control their variables can help anyone make their designs look more professional, even if you're not a designer like me.

Whether you're choosing a serif for a document, a sans-serif for a website, or a bold display font for a presentation, the main thing I've learned is that good typography doesn't shout. It speaks clearly and gets the job done. I'm definitely going to be paying more attention to fonts I encounter in the wild.
