/**
 * The poster contract, and the languages that a button label can carry. This
 * file is a copy of the definitions in the snippet. The source files are
 * `integration-snippet/src/config.ts`, `integration-snippet/src/sizeParser.ts`
 * and `integration-snippet/src/i18n.ts`.
 *
 * The package repeats these types. It does not import them. This package has
 * its own public repository, because npm provenance must attest to it. The
 * repository of the snippet is private.
 *
 * A check in the snippet repository compares this file with the source. The
 * check fails when the two files disagree. The check finds a difference, but it
 * cannot prevent one. Thus you must change the source file first. Then copy the
 * new text to this file. Do not do this in the opposite order.
 *
 * The check compares four declarations: `SizeUnit`, `PosterParams`,
 * `PosterOffer` and `BUTTON_TEXT_LANGS`. Each of them is an exact copy. Do not edit the wording
 * inside them, or the check fails. The comments above them are the comments of
 * this package, and the check does not read them.
 */

export type SizeUnit = 'cm' | 'in'

/** The view mode of a button: `2d` shows no AR, `auto` adds AR, `ar` shows AR only. */
export type ViewMode = 'auto' | '2d' | 'ar'

/** How the preview puts the image into a size of other proportions (ADR 260, ADR 276). */
export type PosterFit = 'auto' | 'cover' | 'stretch'

export interface PosterParams {
  /** Empty for a mount that names a hosted link instead (ADR 372). */
  posterUrl: string
  /**
   * The token of a hosted preview link, from `data-hosted-link` (ADR 372). The preview gets the
   * poster from the link when it opens. Only set when the mount has no `data-poster-url`.
   */
  hostedLink?: string
  posterTitle?: string
  /**
   * The unit for a value in this object that does not give one. Refer to
   * ADR 094. The default is "cm".
   *
   * A value that gives its own unit does not change. Examples are "24cm",
   * "10in" and "a4". Thus a shop-wide unit cannot change the meaning of a
   * number that was already complete.
   *
   * This value also selects the first unit for the wall, the frame and the mat.
   * The shopper can select a different unit in the visualizer.
   */
  sizeUnit?: SizeUnit
  /**
   * The width of the poster. Give one of these three forms:
   *
   * - A number in the unit of {@link sizeUnit}.
   * - A string with its own unit, for example "24cm", "10in", "29,7 cm" or '11"'.
   * - The name of a format, for example "a4". The width of A4 is 21cm.
   *
   * To declare a poster by name, write the same name in {@link posterHeight}.
   */
  posterWidth?: number | string
  /**
   * The height of the poster. The forms are those of {@link posterWidth}. The
   * height of A4 is 29.7cm.
   */
  posterHeight?: number | string
  /**
   * The sizes that the shopper can select. Write them in one string and put a
   * comma between them.
   *
   * Each item is a "WxH" pair or the name of a format. An item can give its own
   * unit. Examples are "30x40,50x70", "12x16in,18x24in" and "a4,a3,50x70cm". An
   * item without a unit uses {@link sizeUnit}.
   *
   * An item can start with a name and `=`, for example "Large=50x70cm" (ADR 284). The size
   * button shows the name with the size beside it. A name has at most 32 characters, and it
   * cannot contain `,` or `=`. The whole list has at most 1000 characters.
   *
   * The visualizer shows a size selector when there is more than one item.
   */
  posterSizes?: string
  /**
   * The part of the image that holds the artwork. Write four percentages and
   * put a comma between them: the left edge, the top edge, the width and the
   * height. Refer to ADR 092.
   *
   * Many shops sell with a mockup image. The print is in the middle of a
   * coloured field, and often it has a frame. The print becomes too small if
   * the visualizer uses the full image.
   *
   * The widget sends this value without a change. The visualizer reads it and
   * ignores a value that it cannot read. Thus an error in a theme setting gives
   * the full image. It does not stop the preview.
   */
  posterInset?: string
  /**
   * A mat that is part of the product (ADR 250), for each size:
   *
   * - `"3"` or `"50x70:5"`: a mat of that width inside the size; the artwork is smaller.
   * - `"21x30:30x40"`: the 21x30 print in a 30x40 mat; the mat goes around the print.
   * - `"30x40:21x30"`: a 30x40 with a 21x30 window; the mat goes inside the size.
   *
   * A size gives each axis its own width. A number without a unit is in the size unit.
   *
   * The widget sends this value without a change. The visualizer ignores what it cannot read.
   */
  posterMat?: string
  /** The colour of {@link posterMat}, as `#RRGGBB`. White when absent. */
  posterMatColor?: string
  /**
   * How the image goes into a size of other proportions (ADR 260, ADR 276). `cover` crops it, as
   * CSS `object-fit: cover` does. `stretch` distorts it. `auto` distorts it by up to 8% and crops
   * the remainder. The preview uses `auto` when absent.
   */
  posterFit?: PosterFit
  /**
   * The address of the product page for this poster.
   *
   * A bookmark uses this address. Without it, a bookmark uses the address of
   * the page that holds the button. Give this value on a list page or a search
   * page, where each poster has its own page.
   */
  productPageUrl?: string
  /**
   * The language for this button only. Write a BCP-47 tag, for example "pl" or
   * "de". The widget reads it from the `data-lang` attribute of the mount.
   *
   * The widget uses this language for the label of the button, and it sends the
   * language to the visualizer. This value replaces the language of the shop
   * for this button. It does not change the other buttons.
   */
  lang?: string
  /**
   * The width in centimetres of the frame that the preview starts with.
   *
   * The preview shows no frame if this value is absent or 0. Most shops sell a
   * print without a frame. Give this value only if the price on the page
   * includes a frame. The shopper can add a frame or remove it.
   */
  frameDefaultCm?: number
  /**
   * The colour of that frame, as a hex value, for example "#3E2723". The widget
   * ignores this value if {@link frameDefaultCm} is 0 or absent. The default is
   * black.
   */
  frameDefaultColor?: string
  /**
   * The name of a frame that this shop sells (ADR 162).
   *
   * The widget reads it from the `data-frame-preset` attribute of the mount. It selects a frame
   * from the catalogue of the shop, and the preview opens with the width and the colour of that
   * frame. This value beats {@link frameDefaultCm} and {@link frameDefaultColor}.
   *
   * The value is the name that the merchant gave the frame in the admin portal. A name that no
   * frame carries is ignored, and the two values above then apply.
   */
  framePreset?: string
  /**
   * The frames that the shopper can pick (ADR 282).
   *
   * The widget reads it from the `data-frame-options` attribute of the mount, as a JSON array.
   * Each entry is the name of a frame preset of the shop, or `null` for no frame. The preview
   * offers only these frames. With one entry, the preview shows that frame and hides the frame
   * controls. A list that is not valid is ignored whole, and the shopper can then pick any frame.
   * Without a list, the frame setting of the shop applies.
   */
  frameOptions?: (string | null)[]
  /**
   * True when the declared size of the poster includes the frame (ADR 282).
   *
   * The widget reads it from `data-frame-size-included="true"`. The preview then draws the
   * artwork smaller by two frame widths, so the frame and the artwork together have the declared
   * size. It applies only with a {@link frameOptions} list that names at least one preset.
   */
  frameSizeIncluded?: boolean
  /**
   * False when this poster always hangs alone on a wall (ADR 294).
   *
   * The widget reads it from `data-gallery-wall="off"`. The shopper then cannot add other
   * posters to a wall that shows this poster. Absent or true: the poster can share a wall.
   */
  galleryWall?: boolean
  /**
   * `room` opens a new preview with the poster in a sample room, in place of the first screen
   * with the choice of a wall (ADR 397). The id of a room opens that room, or the best room when
   * the poster does not fit it (ADR 422). The widget reads it from `data-start`. Each such open
   * is a poster view. Absent: the first screen.
   */
  start?: string
  /**
   * The layout of a set (ADR 425): `row`, `col` or `grid`. `grid` needs 4 or more pieces. The
   * widget reads it from `data-layout`. Absent: the layout of the rectangles.
   *
   * This and the two values below apply only when {@link posterInset} has 2 or more rectangles.
   */
  layout?: string
  /** The gap between the pieces of a set, in centimetres, 0 to 30 (ADR 425). From `data-layout-gap`. Absent: 5 cm. */
  layoutGap?: number | string
  /** True: the shopper cannot change the layout of the set (ADR 425). From `data-layout-locked`. */
  layoutLocked?: boolean | string
  /**
   * `shop` opens the More artworks column of the preview at the start, where the window has
   * room for it (ADR 423). The widget reads it from `data-panel`. Absent: the preview decides.
   */
  panel?: 'shop'
  /**
   * The view mode of this button (ADR 341 section 5): `2d` shows no AR, `auto` adds AR to the
   * photo and the room, `ar` shows AR only.
   *
   * The widget reads it from `data-mode`. Absent or unknown: the shop default applies. The shop
   * setting can still turn AR off.
   */
  mode?: ViewMode
  /**
   * False when this poster has no AR (ADR 341 section 7). True when it has AR on, which a shop
   * that shows AR on chosen products only needs (section 15).
   *
   * The widget reads it from `data-ar="off"` and `data-ar="on"`. Absent: the shop decides.
   */
  ar?: boolean
  /**
   * The depth of the print (ADR 341 section 14). For a canvas, it is the depth of the stretcher.
   *
   * The widget reads it from `data-print-depth`. A number is in the size unit of the button. A
   * text can have its own unit, for example "4cm" or "1.5in". The depth must be more than 0 and
   * at most 10 cm. Absent: the 3D view and AR show a paper print.
   */
  printDepth?: string | number
  /**
   * The sides of the print (ADR 341 section 14): `wrap` puts the outer part of the image on the
   * sides, `mirror` puts a mirror image of the edge on them, and `#rrggbb` gives them a colour.
   *
   * The widget reads it from `data-print-edge`. The sides show on a print with no frame or in a
   * float frame. Absent: the default of the shop applies.
   */
  printEdge?: string
  /**
   * What this shop sells of this poster, for the action at the end of the preview (ADR 235).
   *
   * The widget reads it from the `data-poster-offers` attribute of the mount, as a JSON array.
   * Each offer names one thing the shop sells: a size, and a frame that the shop published in its
   * catalogue or `null` for a print with no frame. A `null` offer also serves a custom frame of the
   * shopper (ADR 263). The `purchaseUrl` adds exactly that offer to the cart when a browser opens
   * it; the `productUrl` shows it. The widget matches the size and the frame that the shopper
   * selected against this list, and it never guesses: a selection that matches no offer, or two,
   * opens the product page instead.
   *
   * The list never reaches the visualizer. A list of more than 250 offers is ignored whole.
   * Up to 200 offers can have an `image`, in a stored list of up to 54,000 characters. Over a
   * limit, no offer image is used.
   */
  offers?: PosterOffer[]
}

/**
 * One thing the shop sells of this poster: a size, and a frame it published or no frame.
 *
 * The key is yours. SeeOnWall matches the selection of the shopper against this list and gives
 * the key back to you; it does not read the key. Thus the key can be a variant id, a SKU, or
 * anything else your storefront can act on.
 */
export interface PosterOffer {
  /** Opaque to SeeOnWall. The storefront adapter owns its meaning. 1–255 characters. */
  key: string
  /** The forms of {@link PosterParams.posterWidth}. */
  width: number | string
  /** The forms of {@link PosterParams.posterHeight}. */
  height: number | string
  /** The name of a published frame preset of this shop (ADR 162); null means explicitly unframed. */
  framePreset: string | null
  /** The product page, preferably with this offer preselected. Relative to the page is fine. */
  productUrl?: string
  /** An HTTP(S) URL which adds exactly this offer when navigated to. Required for "Add to cart". */
  purchaseUrl?: string
  /**
   * An https image of exactly this variant: this size in this frame (ADR 285). The preview shows
   * it when the shopper selects this size and frame, so a shop can show its own photo of each.
   */
  image?: string
  /**
   * `"inherit"` (the default): the preview draws the selected frame on {@link image}.
   * `"forbidden"`: the image already shows the frame, or must have none. The preview shows it as
   * it is, at the outer size of the variant.
   */
  drawFrame?: 'inherit' | 'forbidden'
  /** The name of this size on the size buttons of the preview. At most 32 characters. */
  label?: string
}

/**
 * The languages that a button can carry a label of your own in.
 *
 * The widget has a label for each of these languages, and a shop can replace
 * the label of any of them. Refer to `buttonText` in the React layer. A
 * language that is not in this list gets the English label, and the English
 * replacement if you give one.
 */
export const BUTTON_TEXT_LANGS = ['en', 'pl', 'de', 'es', 'fr', 'it', 'pt', 'nl', 'sv', 'nb', 'da', 'fi', 'cs', 'sk', 'uk', 'ru'] as const

/** One language of {@link BUTTON_TEXT_LANGS}. */
export type ButtonTextLang = (typeof BUTTON_TEXT_LANGS)[number]
