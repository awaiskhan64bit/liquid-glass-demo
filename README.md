# liquid glass demo

**Live demo:** https://liquid-glass-demo-six.vercel.app

A demo of [Liquid Glass UI](https://liquidglass.onemorethink.dev/docs) — React components drawn in WebGL2, where every piece of glass refracts what sits behind it.

## What is in the demo

Ten components, over a colourful moving background so the glass has something to bend:

- **GlassButton** — press; a button that swells under the pointer (tinted, in four colours and sizes)
- **GlassActionButton** — merge; an async action button whose arrow droplet melts into the body when pressed
- **GlassTabs** — travel; a segmented control whose selection slides as a lens
- **GlassBadge** — flow; a badge whose text flows through the glass
- **GlassCard** — hold; a card holding content over moving colour
- **GlassSlideToConfirm** — drag; slide the glass thumb to the end to confirm
- **RangeSlider** — slide; a glass slider
- **Switch** — flip; a glass on/off switch
- **Checkbox** — tick; a glass checkbox
- **GlassDialog** — rise; a glass dialog pane

## Run it

```bash
npm install
npm run dev
```
Build for production:

```bash
npm run build
```

Requires React 19 and Tailwind CSS v4.

## Credit

The glass components in `src/components/liquid-glass/` are copied verbatim from [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass) by Bilal Gürşen, MIT licensed. Do not edit them — customise only through props, `className`, and the `--glass-tint` CSS variable.

## Licence

MIT — see [LICENCE](LICENCE).
