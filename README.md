# seeonwall

Show shoppers a poster on their own wall, at true scale, before they buy.

This package loads the [seeonwall.com](https://seeonwall.com) widget into a
JavaScript storefront — Hydrogen, Next.js, Nuxt, or any app that builds its own
product pages. If your shop is a Shopify theme or a WooCommerce site, install the
app or the plugin instead; you do not need this package.

## Install

```bash
npm install seeonwall
```

You need a shop id from the [SeeOnWall dashboard](https://seeonwall.com).

## React

```tsx
import { useSeeOnWall, SeeOnWallButton } from 'seeonwall/react'

function ProductPage({ product }) {
  useSeeOnWall({ shopId: 'YOUR_SHOP_ID' })

  return (
    <SeeOnWallButton
      posterUrl={product.image}
      posterTitle={product.title}
      posterWidth={50}
      posterHeight={70}
      posterSizes={['30x40', '50x70', '70x100']}
    />
  )
}
```

`useSeeOnWall` loads the widget and stops it when the last component using it
unmounts. It counts its callers, so calling it in several components is safe, and
it survives StrictMode's double-invoked effects.

`SeeOnWallButton` renders an empty mount and lets the widget put the button
inside. It deliberately does not render its own button — that keeps the logo,
the allowed-domain check, the theme match and the localised label in the code
that already implements all four.

React is a peer dependency, so you use whichever version you already have.

### Button props

Everything in `PosterParams`, plus:

| prop | | |
|---|---|---|
| `posterUrl` / `hostedLink` | string | Give one. `hostedLink` is the token or the whole link of a hosted preview from the dashboard; the preview then takes the poster, sizes and frames from it. |
| `mode` | `auto` \| `2d` \| `ar` | The view mode of this button. Absent: the shop default. |
| `ar` | boolean | `false` turns AR off for this poster; `true` turns it on where the shop shows AR on chosen products only. |
| `printDepth`, `printEdge` | | The depth of the print (`"4cm"`, at most 10 cm) and its sides (`wrap`, `mirror` or `#rrggbb`), for the 3D view and AR. |
| `posterSizes` | `string[]` or `string` | An array is joined with commas for you. `'Large=50x70cm'` names a size: the size button shows the name with the size beside it. |
| `offers` | `PosterOffer[]` | What you sell of this poster, for the action at the end of the preview. |
| `sizesFrom` | `auto` or a selector | Reads the sizes from a size control on the page instead. |
| `className`, `style` | | Applied to the mount element. |
| `variant` | `solid` \| `outline` \| `glyph` \| `icon` | The shape of the button. Default `solid`. |
| `fullWidth` | boolean | Stretches the button to the width of its container. |
| `backgroundColor`, `textColor`, `borderRadius`, `borderColor` | | Button appearance. |
| `buttonClassName` | | Your theme's classes, added after the widget's own. |
| `buttonText` | string or object | Your own label, for one language or for each. |
| `matchButton` | selector | Copies shape, size and typography from one of your own buttons. |
| `matchColors` | boolean | Also copies its colours. |

### Button shapes

`variant` says which parts of the button are painted; the colour props say what colour
they are. The two are independent, so any shape can carry your colours or your theme's.

| | |
|---|---|
| `solid` | A filled button with a label. The default. |
| `outline` | The same box with no fill. |
| `glyph` | The mark and the label, with no box. Reads as a secondary action. |
| `icon` | The mark alone, 40px square. It fits beside Add to cart rather than under it. |

```tsx
<SeeOnWallButton posterUrl={product.image} variant="glyph" />
```

Every shape carries the same SeeOnWall mark. A shape decides what is drawn around the mark,
not whether it is there — `icon` is simply the shape with nothing else left. On the free plan
the mark is drawn in the brand orange rather than the colour of the label beside it; that is
the whole of the free-plan branding, and it shows on the shapes with no fill of their own.

The three shapes with no fill take their colour from the text around them, so they suit a
light or a dark theme with nothing to set. That also decides which colour props have
somewhere to land: `backgroundColor` reaches `solid` alone, and `borderColor` and
`borderRadius` do not reach `glyph`. `textColor` reaches every shape — it paints the label,
the mark, and the `outline` border when `borderColor` is absent. Passing a colour a shape
cannot use is harmless; it applies again as soon as you change back to a shape that can.

`glyph` and `icon` ignore `matchButton`: they draw no box to match, and they take the host
page's own font. `outline` still matches shape, size and typography, but not colours — a
colour picked against a filled Add to cart disappears on your page background.

A matched button also takes the width of the button it copies: a pixel floor when your theme
sizes that button to its own content, so a longer label still fits, and the full width of the
row when your theme stretches it, so the pair stays side by side at every breakpoint.

`fullWidth` stretches `solid`, `outline` and `glyph` to the width of the element that holds
them. `icon` stays 40px square whatever you pass — a wide button with one mark in it is a
target a shopper cannot read.

Under `icon` the label is still resolved and translated as usual. It becomes the button's
accessible name and its tooltip, so a screen reader still announces it.

### The label

The widget labels the button itself, in each of the languages it knows, and follows
`<html lang>` at runtime. Pass `buttonText` when your own wording should win:

```tsx
<SeeOnWallButton posterUrl={product.image} buttonText="Preview on my wall" />

<SeeOnWallButton
  posterUrl={product.image}
  buttonText={{ en: 'Preview on my wall', de: 'An meiner Wand ansehen' }}
/>
```

A string is used in every language. An object replaces the label of the languages it names
and leaves the rest translated, so a shop that has wording for two of its languages keeps the
widget's wording for the others. The keys are the languages in `BUTTON_TEXT_LANGS`, exported
from the package: `en`, `pl`, `de`, `es`, `fr`, `it`, `pt`, `nl`, `sv`, `nb`, `da`, `fi`, `cs`, `sk`, `uk`, `ru`. A shopper on any
other language reads the English label, and your English override if you set one.

Under `icon` the label is still resolved and translated — it becomes the accessible name and
the tooltip — so this prop reaches a screen reader on a button that shows no text.

### Buying from the preview

The preview ends with the shopper looking at the poster on their wall, in a size and a frame they
chose. `offers` says what you sell, so the preview can carry them to it:

```tsx
<SeeOnWallButton
  posterUrl={product.image}
  posterSizes={['30x40', '50x70']}
  offers={[
    { key: '4471', width: 30, height: 40, framePreset: null, purchaseUrl: '/cart/add?id=4471' },
    { key: '4472', width: 50, height: 70, framePreset: null, purchaseUrl: '/cart/add?id=4472' },
    { key: '4473', width: 50, height: 70, framePreset: 'Oak', purchaseUrl: '/cart/add?id=4473' },
  ]}
/>
```

Each offer is one thing you sell: a size, and the name of a frame you published in the SeeOnWall
dashboard or `null` for a print with no frame. A frame the shopper made in the preview matches the
`null` offer of its size, because the shop sells them the print alone. The `key` is yours — a variant id, a SKU, whatever
your storefront acts on. SeeOnWall gives it back to you and never reads it.

The widget matches the size and the frame the shopper selected against this list, on your page.
The list never reaches the preview, so no storefront identifier goes into the iframe.

| what the shopper selected | the button says |
|---|---|
| an offer with a `purchaseUrl` | **Add to cart**, and the browser opens that URL |
| an offer with a `productUrl`, or a product page | **View product** |
| a frame of their own, on an offer with `framePreset: null` | the same as that offer |
| a mat in a frame you sell, or no match at all | nothing |

Matching is exact or it is nothing. A size matches within 2 mm, a frame matches its preset name,
and a selection that matches two offers matches none — the widget never picks the first of two. A
preview and a cart line that disagree is worse than a shopper who chooses the frame once more.

A URL that adds the item is the whole integration. There is no SeeOnWall SDK call to make and no
JavaScript to write, and a shop with no offers keeps the preview it has today.

#### Adding to the cart yourself

If your storefront adds to the cart without leaving the page, take the request over:

```ts
import { on } from 'seeonwall'

const unsubscribe = on('purchase-request', (event) => {
  event.preventDefault() // From here the request is yours.
  addToCart(event.detail.selectionKey)
    .then(() => { window.location.assign('/cart') })
    .catch(() => { event.detail.navigateFallback() })
})
```

The event is a cancelable `seeonwall:purchase-request` on `window`, sent before the widget would
navigate. `preventDefault()` takes the request; anything else leaves the widget to open the
purchase URL as usual.

`navigateFallback()` goes to the product page, and never to the purchase URL: a request that
failed in an unknown way may have added the item already. It acts one time, and only while that
preview is still the one on screen.

Navigation is how the widget knows the request succeeded — the preview closes when the page starts
to leave. A listener that neither navigates nor falls back leaves the shopper looking at the
preview, and the action comes back after eight seconds.

The event fires on a desktop preview. On a phone the preview is a tab of its own, and it navigates
itself to the URL your offer gave; there is no listener on the shop tab, because a phone freezes
that tab and a click that depended on it would do nothing. When the browser blocks that tab after a
tap — an in-app browser, a popup blocker — the shop tab itself goes to the preview, which then links
back to the product page.

### Sizes from a control on the page

Some shops keep the print size in the size control the shopper uses — a dropdown or a set of
radio buttons an add-on plugin renders — and not in the product record. `sizesFrom` reads the
sizes from that control:

```tsx
<SeeOnWallButton posterUrl={product.image} sizesFrom="auto" />
<SeeOnWallButton posterUrl={product.image} sizesFrom="#size-field select" />
```

`auto` searches the form around the mount, then the product around it, and no wider, so a
listing page cannot answer for one product with the control of the product beside it. It takes
a `select`, or a group of radio buttons or checkboxes, whose option labels read as sizes:
`60x40cm`, `Medium (50x70cm)`, `Small - 30x40cm` and `30x40cm +€10.00` all yield their size. A
selector names one control and skips the search.

The control wins against `posterSizes`, `posterWidth` and `posterHeight`, because it holds the
size the shopper picked and those props were written before they picked one. A control showing
no selection gives the list alone, and the preview opens on the smallest size in it. The widget
re-reads the control on every click, so you register no listener and re-render nothing.

Most storefronts built with this package know their sizes and should pass them in
`posterSizes`. Reach for `sizesFrom` when the size control belongs to a plugin or to a part of
the page you do not control.

### A mat in the product

When the print you sell comes in a mat, `posterMat` shows it in the preview:

```tsx
<SeeOnWallButton posterUrl={product.image} posterSizes="30x40" posterMat="21x30:30x40" />
```

| `posterMat` | |
|---|---|
| `"3"` or `"50x70:5"` | A mat of that width inside the size. The artwork is smaller. |
| `"21x30:30x40"` | The 21x30 print in a 30x40 mat. The mat goes around the print. |
| `"30x40:21x30"` | A 30x40 with a 21x30 window. The mat goes inside the size. |

A number without a unit is in the size unit. `posterMatColor` sets the colour as `#RRGGBB`, and
the mat is white without it. The visualizer ignores a value it cannot read, so an error gives a
preview with no mat.

### The frames the shopper can pick

`frameOptions` limits the frames in the preview to the ones you sell. Each entry is the name of a
frame you published in the SeeOnWall dashboard, or `null` for no frame:

```tsx
<SeeOnWallButton posterUrl={product.image} posterSizes="50x70" frameOptions={['Black', 'Oak', null]} />
```

With one entry, the preview always shows that frame and hides the frame controls. `[null]` suits a
product image that already shows the frame. Without the prop, the frame setting of your shop in the
dashboard applies. A list that is not valid is ignored, and the shopper can pick any frame.

When the size of the product is the outer size of the framed piece, add `frameSizeIncluded`. The
preview then draws the artwork smaller by two frame widths, so the framed piece keeps the size in
every frame. It applies only when `frameOptions` names at least one frame.

### A poster that hangs alone

The shopper can add other posters to the wall in the preview. `galleryWall={false}` keeps this
poster alone on its wall, for a piece that is not sold as part of a set:

```tsx
<SeeOnWallButton posterUrl={product.image} galleryWall={false} />
```

### A set of several pieces

When one image shows a set, `posterInset` marks each piece: `left,top,width,height` in percent of
the image, with a `;` between the pieces. A set has 2 to 8 pieces, and they cannot overlap.
`posterSizes` is then the size of one piece.

```tsx
<SeeOnWallButton
  posterUrl={product.image}
  posterInset="8,22,24.5,33;37.8,22,24.5,33;67.4,22,24.5,33"
  posterSizes="50x70cm"
  layout="row"
  layoutGap={10}
  layoutLocked
/>
```

| prop | |
|---|---|
| `layout` | `row`, `col` or `grid`. `grid` needs 4 or more pieces. Absent: the layout of the pieces in the image. |
| `layoutGap` | The gap between the pieces in centimetres, 0 to 30. Absent: 5. |
| `layoutLocked` | `true` stops the shopper from changing the layout. |

The three props apply only to a set. The widget ignores a value that is not valid and writes a
warning in the browser console.

### Open in a sample room

`start="room"` opens the preview with the poster already in a sample room, instead of the first
screen where the shopper picks a wall. Each open is then a poster view. A shopper who already has
a wall goes to that wall.

```tsx
<SeeOnWallButton posterUrl={product.image} start="room" />
```

`start` also takes the id of one of your rooms, to open that room first. When the poster does not
fit that room, or the room is no longer in your list, the preview opens the best room instead. The
ids of your rooms are in `GET https://seeonwall.com/api/shops/YOUR_SHOP_ID/room-templates/published`.

```tsx
<SeeOnWallButton posterUrl={product.image} start="living-room-1" />
```

### Open on more artworks

`panel="shop"` opens the More artworks column of the preview at the start, so the shopper sees your
other posters next to the wall. It needs More artworks turned on for your shop, and it opens only
where the window is wide enough for a side column.

```tsx
<SeeOnWallButton posterUrl={product.image} panel="shop" />
```

### When the image and the size disagree

An image with other proportions than the size — one photo sold as 45x60 and as 80x120 — is
distorted to the size by up to 8%, and the remainder is cropped from its centre. This is
`posterFit="auto"`, the default. `posterFit="cover"` only crops, as CSS `object-fit: cover` crops.
`posterFit="stretch"` only distorts.

```tsx
<SeeOnWallButton posterUrl={product.image} posterSizes="45x60,80x120" posterFit="stretch" />
```

## Vanilla JavaScript

```js
import { load } from 'seeonwall'

await load({ shopId: 'YOUR_SHOP_ID' })
```

That is the whole setup. The package fetches the widget and starts it.

Then mark any element on the page as a button mount, and the widget puts a
"See on wall" button inside it:

```html
<div class="seeonwall-button"
     data-poster-url="https://example.com/poster.jpg"
     data-poster-width="50"
     data-poster-height="70"></div>
```

Mounts added later are picked up automatically, so client-side navigation works
without another call to `load()`.

The shapes above are `data-button-variant="outline" | "glyph" | "icon"` on the mount, and
`data-button-width="full"` stretches the button to its container. `data-sizes-from="auto"`, or a
selector in the same attribute, reads the sizes from a size control on the page.

`data-poster-mat` and `data-poster-mat-color` carry the mat above, `data-poster-fit`
the fit, `data-gallery-wall="off"` keeps the poster alone on its wall, `data-start="room"`
(or the id of a room) opens the preview in a sample room, and `data-panel="shop"` opens it on more
artworks. For a set, `data-poster-inset` marks the pieces, and `data-layout`, `data-layout-gap` and
`data-layout-locked="true"` carry the layout.

`data-poster-offers` carries the offers above as a JSON array, and works the same way:

```html
<div class="seeonwall-button"
     data-poster-url="https://example.com/poster.jpg"
     data-poster-sizes="30x40,50x70"
     data-poster-offers='[{"key":"4471","width":30,"height":40,"framePreset":null,"purchaseUrl":"/cart/add?id=4471"}]'></div>
```

`data-button-text-en`, and the same attribute for any other language of `BUTTON_TEXT_LANGS`,
replaces the label the widget would write.

The full list of `data-*` attributes — sizes, frames, passe-partout, per-button
language — is in the [integration docs](https://seeonwall.com/docs).

### Open the preview without a button

```js
import { open } from 'seeonwall'

open({
  posterUrl: 'https://example.com/poster.jpg',
  posterWidth: 50,
  posterHeight: 70,
  posterSizes: '30x40,50x70,70x100',
})
```

`open()` waits if the widget is still loading, so calling it on the same tick as
`load()` is safe.

### Clean up

```js
import { destroy } from 'seeonwall'

destroy()
```

Removes the buttons, styles, observers and listeners. Call it when you unmount
the part of your app that uses SeeOnWall.

## API

| | |
|---|---|
| `load(options)` | Fetches the widget and starts it. Returns a promise. Safe to call more than once — only the first call does work. |
| `open(params)` | Opens the preview for one poster. |
| `close()` | Closes the preview. |
| `setLanguage(lang)` | Changes language at runtime. Only needed if your language switcher does not update `<html lang>`. |
| `isSessionReady()` | Returns the cached readiness hint for the current shop session. It is for optional fast wall preview controls, never authorization. |
| `refreshSessionState()` | Refreshes the safe session hint and resolves to `none`, `creating`, `ready`, or `expired`. |
| `on('session-change', listener)` | Reacts to session changes in this or another same-origin shop tab. Returns an unsubscribe function. |
| `on('purchase-request', listener)` | Reacts to **Add to cart** in a desktop preview, to add the item yourself. Returns an unsubscribe function. |
| `openCataloguePreview(params)` | Previews one poster on the wall the shopper already prepared. Resolves to `{ opened: true }` or a reason. |
| `whenLoaded()` | Resolves once the widget is available, including when `load()` has not been called yet. |
| `destroy()` | Stops the widget and removes everything it added. |
| `snippetVersion()` | The loaded widget version, or `null`. Useful in bug reports. |

From `seeonwall/react`:

| | |
|---|---|
| `useSeeOnWall(options)` | Loads the widget for as long as a component needs it. Same options as `load()`. |
| `SeeOnWallButton` | Renders a mount for the widget's button. |
| `useSessionReady()` | `true` while the shopper has a wall ready for this shop. Re-renders when that changes. |

### `load(options)`

| option | | |
|---|---|---|
| `shopId` | required | Your shop id. |
| `lang` | optional | A BCP-47 tag, e.g. `"de"`. Omit it and the language follows `<html lang>`. |
| `sizeUnit` | optional | `"cm"` (default) or `"in"`. The fallback for sizes that do not state a unit. |
| `embedUrl` | optional | A different visualizer origin. Only if you proxy the embed. |

TypeScript types ship with the package. `PosterParams`, `PosterOffer`, `PosterFit` and
`SizeUnit` are exported.

### Storefront readiness

Use readiness only to decide whether to show optional catalogue-comparison controls. It is a cache hint; every protected SeeOnWall action still validates the session on the server.

```ts
import { isSessionReady, refreshSessionState, on } from 'seeonwall'

await refreshSessionState()
if (isSessionReady()) showCatalogueComparison()

const unsubscribe = on('session-change', updateCatalogueControls)
// Call unsubscribe() when the page or component is disposed.
//
// The listener also runs when the shopper comes back to your page after setting
// up a wall on a phone, which is the moment the controls first make sense.
```

In React, prefer the hook — it subscribes, unsubscribes and re-renders for you:

```tsx
import { useSessionReady } from 'seeonwall/react'

function CompareButton(props) {
  if (!useSessionReady()) return null
  return <button onClick={() => openCataloguePreview(props)}>See on your wall</button>
}
```

It returns `false` on the server and on the first paint, so server and client markup agree, and it
turns `true` once the widget loads and finds a stored session.

### Fast wall preview

`openCataloguePreview(params)` shows one poster on the wall the shopper set up earlier, without
repeating the photo step. Use it on listing and recommendation surfaces, where the shopper is
comparing products rather than configuring one.

It takes the same `PosterParams` as `open()`, and it never throws — a refusal comes back as a
reason, so a control that ignores the result looks like a button that does nothing.

```ts
import { isSessionReady, openCataloguePreview } from 'seeonwall'

// Show the control only once a wall exists; the first-time visitor has none.
if (isSessionReady()) {
  const result = await openCataloguePreview({
    posterUrl: 'https://cdn.myshop.com/posters/dune.jpg',
    posterTitle: 'Dune',
    posterWidth: '50cm',
    posterHeight: '70cm',
  })
  if (!result.opened) reportToShopper(result.reason)
}
```

| reason | |
|---|---|
| `no-ready-session` | The shopper has not set up a wall yet. Use `isSessionReady()` to avoid this one. |
| `session-expired` | The stored session is gone. Sessions last seven days. |
| `not-entitled` | The shop plan does not include fast wall preview. |
| `inactive-product` | The product is not active for SeeOnWall. Shopify and WooCommerce only. |
| `disabled` | The merchant turned fast wall preview off. Shopify and WooCommerce only. |
| `invalid-poster-data` | A missing poster URL, or a width or height that could not be read. |
| `poster-unavailable` | The artwork could not be prepared for preview. |
| `rate-limited` | Too many requests from this shopper. |
| `network-error` | The request did not complete. |
| `unsupported` | The widget on the page is older than this function. See below. |

Fast wall preview needs a paid SeeOnWall plan. Calling this function is itself the decision to show
it, so there is no separate switch for a script-tag storefront; the Shopify and WooCommerce apps keep
that choice in their own settings. Without a paid plan the call resolves with `not-entitled`.

The package fetches the widget at runtime rather than bundling it, so a browser can still hold a
copy from before this function existed. That copy resolves `unsupported` instead of failing, and it
keeps working for everything else. Treat `unsupported` as "not available here", not as an error.

## Notes

**Server rendering is safe.** Every function returns quietly when there is no
`document`, so importing this module on the server does not throw. Call `load()`
in an effect, or anywhere that runs after hydration.

**The widget is fetched at runtime, not bundled.** That is deliberate: fixes reach
your storefront without you reinstalling a package and redeploying.

**ESM only.** The package keeps module state, and a dual CommonJS build would give
some bundlers two copies of it.

**Already have the Shopify app installed?** If a copy of the widget is already on
the page, this package restarts it on your configuration rather than loading a
second one.

## License

MIT — see [LICENSE](./LICENSE).

The licence covers this package. Use of the seeonwall.com service needs an account
and is governed by its [Terms of Service](https://seeonwall.com/terms). SeeOnWall
is a trademark of Mateusz Dziurdziak; the MIT licence does not grant rights to the
name or logo.
