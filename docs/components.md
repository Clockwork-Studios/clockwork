# Reusable editor components

Clockwork's components are plain HTML + theme CSS, not a fork of the Ghost editor. In Ghost, insert a native **HTML card** (type `/html`) and paste a component snippet. Edit the text, links and images in the card. Standard Ghost paragraphs, headings, images and other cards can sit between components. Choose the **Wide page** template for a full-width responsive layout; turn off "Show title and feature image" if your first card supplies the page's visual title.

The classes are in `assets/css/components.css` and are loaded by the theme. Use `cw-*` classes only inside the card; avoid inline layout styles. Asset URLs stored in Ghost content must be full URLs or site-relative paths; Handlebars helpers are not interpreted inside the editor. If an asset is revised, update its cache-versioned URL in the relevant card.

## Hero
```html
<header class="cw-hero">
  <div>
    <p class="cw-eyebrow">A short label</p>
    <h1>Title</h1>
    <p>Description.</p>
    <a class="cw-button" href="/about/">Learn more</a>
  </div>
  <img src="https://clockworkstudios.net/assets/branding/clockmark-stacked-dark.svg" alt="Illustration">
</header>
```

## Section and responsive cards
```html
<section class="cw-section" aria-labelledby="section-title">
  <p class="cw-eyebrow">01 / Details</p>
  <h2 id="section-title">Section title</h2>
  <p>Introduction.</p>
  <div class="cw-grid">
    <div class="cw-card">
      <div class="cw-preview cw-preview--light"><img src="image.svg" alt="Description"></div>
      <div class="cw-card-body"><h3>Card title</h3><p>Card content.</p></div>
    </div>
    <div class="cw-card">
      <div class="cw-card-body"><h3>Second card</h3><p>Card content.</p></div>
    </div>
  </div>
  <p class="cw-caption">Optional supporting information.</p>
</section>
```
Use `cw-grid--three` for three columns at desktop sizes, `cw-preview--dark` for dark backgrounds, `cw-preview--stacked` or `cw-preview--symbol` for alternative media sizing. Grids collapse on narrow screens.

## Palette/swatches
```html
<div class="cw-swatches">
  <div class="cw-swatch">
    <div class="cw-swatch-color" style="background:#631212"></div>
    <div class="cw-card-body"><h3>Oxblood</h3><code>#631212</code></div>
  </div>
</div>
```

## Comparison panels and icon row
```html
<div class="cw-panel-grid">
  <div class="cw-panel"><h3>Do</h3><ul><li>Example</li></ul></div>
  <div class="cw-panel"><h3>Avoid</h3><ul><li>Example</li></ul></div>
</div>
<div class="cw-inline-gallery">
  <figure><img src="icon.png" width="32" height="32" alt="Icon"><figcaption>32 px</figcaption></figure>
</div>
```
Use `cw-type-sample` for a typography example or text panel. Surround groupings with `cw-section`. Keep accessible headings, labels and alternative text appropriate to the content.
