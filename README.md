# Furn Zaatar

Manakeesh from a 1987 wood oven, ordered ahead and picked up hot.

**Live demo:** [English](https://naderdweik.github.io/furn-zaatar/) · [العربية](https://naderdweik.github.io/furn-zaatar/ar/)

> **Concept project.** Furn Zaatar is a fictional business, not a real client. This site was designed and built as a portfolio piece by Nibnee.

![Furn Zaatar, English version](screenshots/en.webp)

<details>
<summary>Arabic version</summary>

![Furn Zaatar, Arabic version](screenshots/ar.webp)

</details>

## The brief (fictional)

A much-loved neighbourhood bakery with a Friday queue around the corner, and orders arriving as scattered phone calls and Instagram messages.

## The solution

A warm, bilingual site with a tap-to-order menu that turns a basket into a tidy WhatsApp order with a pickup time: no app, no commission.

## Features

- Illustrated menu with sticky categories
- Basket that remembers your order
- Pickup slots based on real opening hours
- Order sent as a formatted WhatsApp message
- Item options with live pricing (size, extras, quantity)
- Delivery by Amman area with a minimum order
- Order status timeline that follows your order
- Live “oven open” status in Amman time
- Full Arabic version, right to left

## Pages

Home · Menu · Our story · Visit

## Built with

- [Astro](https://astro.build) and TypeScript
- [GSAP](https://gsap.com) for animation
- English (`/`) and right-to-left Arabic (`/ar`)

## Run it locally

Needs Node 22.12 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static build in dist/
```

## Code layout

- `src/site/`: the website itself: page sections, content in both languages, and artwork
- `src/layouts/Shell.astro`: HTML shell, photo credits and language switch
- `src/pages/`: the English and Arabic routes

Photos are from [Unsplash](https://unsplash.com), loaded from its CDN, with photographers credited in the site footer.
