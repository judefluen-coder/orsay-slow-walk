# Orsay Slow Walk

**[Walk into the museum](https://judefluen-coder.github.io/orsay-slow-walk/?lang=en)** · [中文介绍](README.zh-CN.md) · [中文版漫游](https://judefluen-coder.github.io/orsay-slow-walk/) · [20-second film](https://github.com/judefluen-coder/orsay-slow-walk/releases/download/v3.1.0/orsay-20s.mp4)

A pixel-art walk through the Musée d’Orsay in Paris. Walk past the station clock, turn towards a painting and press **E** to see the brushwork. Close it and you’re still standing in front of the same wall.

<a href="https://judefluen-coder.github.io/orsay-slow-walk/?lang=en">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/images/clock.jpg">
    <img src="docs/images/clock-to-monet.webp" width="100%" alt="A pixel-art visitor walks from the station clock in Gallery 28 to Monet’s Poppies in Gallery 29.">
  </picture>
</a>

## Find a field of poppies

1. Open **Find art**, type **Poppies** and choose **Walk there**. Your visitor crosses the nave and takes the lift. Press a direction or tap **Pause** to take over.
2. Just past the clock, look for a patch of red. Face the picture and press **E** or tap **View**. Find the woman with the parasol and the child. Can you spot a second pair on the ridge?
3. Scroll down the guide to see both pairs up close and trace the diagonal between them. Compare the field with Millet’s *The Gleaners* and save it to your route.

The English preview covers navigation, search, 14 guided walks and selected artwork notes. Some works retain their French catalogue titles. The full essays, detailed research and parts of the interface are in Chinese. Switch languages in the header and resume your visit.

| Above the sculpture nave | Behind the clock at Café Campana |
|:--:|:--:|
| ![View across the gallery from the terrace](docs/images/nave.jpg) | ![Clock window overlooking Paris](docs/images/campana.jpg) |

## Pick a question

Choose a themed walk under **Find art**. At each stop, pick the detail you noticed first. A short reading responds to your choice. The previous image appears at the next stop for comparison.

| Walk | Look for |
| --- | --- |
| A day in Paris | The passing of time in a field, in a café and under the station clock |
| Van Gogh’s three blues | The distance between a river, a face and a church window |
| How white is snow? | Warm light and cool shadows across three winters |
| Beyond the stage | The machinery, musicians and waiting dancers behind a performance |

Prefer wandering? Use the **arrow keys** or **WASD**. On touch screens, tap for a step or hold to walk. Turn towards the near wall to see what you might have passed. **Map** shows connections and **My route** keeps places for later.

- **Time travel** takes you on foot to the former station. In the nave, switch between 1900, the 1930s, a theatre in 1979, construction in 1984 and the museum opening in 1986.
- **Light and sound** lets a simulated day pass in twelve minutes. Pause at dusk or set your own time.
- **My Orsay** keeps your favourites, the path you took and a palette from the works you chose. Save a print or, in supported browsers, record a 15-second film. Visit data stays in your browser. Clearing site data removes it.

[View the six posters and film](docs/press/) · [Release notes](CHANGELOG.md)

## How close is the walk to the real museum?

This independent interpretation uses the museum’s summer 2026 visitor plan, collection records and photographs. Its **98 walkable areas** include galleries, stairs, passages and cafés on six levels. The **322 viewing stops** include repeat locations, architecture and digital collection records. Door positions, distances, historical scenes and hanging arrangements are approximations. A digital stop does not imply that the original is on display. Check the [museum](https://www.musee-orsay.fr/) before visiting Paris.

## Run locally

The static build runs with a local web server. No frontend installation, API key or account is needed.

```sh
git clone https://github.com/judefluen-coder/orsay-slow-walk.git
cd orsay-slow-walk
python3 -m http.server 1873 --bind 127.0.0.1 --directory site
```

Open [the English walk](http://127.0.0.1:1873/?lang=en) or [the Chinese walk](http://127.0.0.1:1873/). Use Ctrl+C to stop the server.

This repository contains the standalone distribution, English overlay and packaging tools. The full editable museum project and internal review centre are maintained separately. Run `node check-static.mjs` to verify the published files. See [Contributing](CONTRIBUTING.md) for the file layout and build boundary.

## Code and credits

Original program code is [MIT licensed](LICENSE). Art, images, essays, translations and media have [separate terms](CONTENT.md). Follow the credits in the viewer or consult the [image inventory](docs/artwork-sources.json).

Found a missing doorway, a mistranslation or a better source? [Send a correction](https://github.com/judefluen-coder/orsay-slow-walk/issues/new/choose). If you enjoyed the walk, a GitHub star helps other visitors find it.
