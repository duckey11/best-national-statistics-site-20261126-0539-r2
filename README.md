# NusaStat — Indonesia in Numbers

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node-22.18%2B-green.svg)](https://nodejs.org/)
[![make.fun entry](https://img.shields.io/badge/make.fun-entry-blue.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

A national statistics site for Indonesia: population, economy, prices, labour and all 38 provinces, 2015–2025. Static files under `app/`, no build step, no network requests. Charts are hand-drawn SVG; every control (year picker, IDR/USD toggle, sortable and searchable province table, province detail pages) works offline in a desktop or phone browser.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

## License

MIT. See [LICENSE](LICENSE).
