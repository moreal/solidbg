# solidbg

*solidbg* is a simple web application that shows only a solid-color background and allows users to change the color with a picker.

I made this project to keep my monitor awake without breaking my concentration. It was also helpful when reading eBooks with R... ebook reader app, which doesn't support fixed-width rendering.

## Development

```sh
yarn install
yarn dev
```

### Visual regression tests

The stories in Storybook (`yarn storybook`) are compared with the screenshots in `tests/visual`:

```sh
yarn playwright install chromium
yarn test:visual
```

The screenshots were taken on Linux. On another platform, run `yarn test:visual:update` on `main` first to take your own.
