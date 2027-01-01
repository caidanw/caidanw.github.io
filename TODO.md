# After launch

Left over from the redesign. Mockups are in Paper: [caidan.dev — Design Review](https://app.paper.design/file/01M5BD241Y723HEW9QFE14JMBR).

## Agreed

- [ ] Add capcat to the work page.

## Known gaps

- [ ] **Orbit Simulation opens on one small planet.** Open on a busier preset with long trails, closer to its thumbnail.
- [ ] **Posts end with nowhere to go.** Add the next post and a "Reply on Bluesky" link. Mockup: Paper page 04.
- [ ] **Experiment controls on phones** hide behind a small "+" that's easy to miss.
- [ ] **Drafts can't be previewed in `npm run dev`.** They need a `_` prefix to stay unpublished. An Astro content collection would make `draft: true` work.
- [ ] **Security alerts for `domutils` and `css-what`.** Waiting on an svgo or Astro release. Build-time only.

## Ideas, not decided

- [ ] One shared layout for all experiments: previous/next links, a caption, and the same controls panel. Mockup: Paper page 03.
- [ ] Use Display P3 on the ASCII Clouds page too, to match the homepage green.
- [ ] Recapture the Boids and Stipple Studio thumbnails larger; they're soft on high-resolution screens.
