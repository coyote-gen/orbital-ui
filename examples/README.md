# Examples

The same small page in seven setups: a team list, an invitation dialog with a form, and a dark theme. Compare any two to see what a framework changes.

| Folder | Framework | Language | Rendered on the server |
| --- | --- | --- | --- |
| [`react-router`](react-router) | React Router 8, framework mode | TypeScript | Yes |
| [`tanstack-start`](tanstack-start) | TanStack Start | TypeScript | Yes |
| [`astro`](astro) | Astro 7, as a React island | TypeScript | Yes |
| [`vite-javascript`](vite-javascript) | React with Vite | JavaScript | No |
| [`vue`](vue) | Vue 3 | JavaScript | No |
| [`svelte`](svelte) | Svelte 5 | JavaScript | No |
| [`html`](html) | None, one HTML file without a build | JavaScript | No |

The Next.js app is the [template itself](..).

## Run one

Copy a single folder:

```bash
npx degit coyote-gen/orbital-ui/examples/vue my-app
cd my-app
npm install
npm run dev
```

The `html` example has nothing to install. Serve the folder with any web server.

## Vue and Svelte

ORBITAL components are React components. In these two examples a file of about 20 lines, `from-react.js` or `react.js`, mounts them inside the page, so React is part of the download. That works well for a dialog, a form, or a date picker in an existing app. For a whole new app in Vue or Svelte, a library written for that framework is the better choice.

## PHP, Python, Ruby, and other servers

Start from `html/index.html`. The page reads its data from a JSON script tag, which your server can fill in. It loads fixed versions from two public CDNs, jsDelivr and esm.sh. For production, build the page with Vite and host the files yourself.
