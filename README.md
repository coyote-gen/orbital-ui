# ORBITAL

48 accessible React components, a motion system, and design tokens, delivered as npm packages. This repository is the starter template: a Next.js app with eight finished screens.

[![Dashboard built with ORBITAL](.github/cover.png)](https://orbital-lab.cc)

**[Documentation](https://orbital-lab.cc/docs/introduction)** · [Components](https://orbital-lab.cc/docs/components) · [Screens](https://orbital-lab.cc/blocks) · [Studio](https://orbital-lab.cc/studio)

## Start from this template

Select **Use this template** at the top of this page, clone your new repository, and run:

```bash
npm install
npm run dev
```

Open http://localhost:3000. The first page links to every screen.

| Screen | Route | File |
| --- | --- | --- |
| Dashboard | `/dashboard` | `components/blocks/dashboard.tsx` |
| Order | `/orders/4821` | `components/blocks/order.tsx` |
| Inbox | `/inbox` | `components/blocks/inbox.tsx` |
| Settings | `/settings` | `components/blocks/settings.tsx` |
| Checkout | `/checkout` | `components/blocks/checkout.tsx` |
| Pricing | `/pricing` | `components/blocks/pricing.tsx` |
| Log in | `/login` | `components/blocks/login.tsx` |
| Sign up | `/signup` | `components/blocks/signup.tsx` |

The screens are yours to edit. They use sample data, and most take callbacks such as `onLogin` or `onPay` where you connect your own API.

## Add ORBITAL to an existing project

ORBITAL needs React 18 or 19. The [examples](examples) show it in React Router, TanStack Start, Astro, and Vite.

```bash
npm install @orbital-lab/react
```

Import the stylesheet once, at the root of the app:

```tsx
import "@orbital-lab/react/styles.css";
```

Then use the components:

```tsx
import { Button, Card, CardContent, CardHeader, CardTitle } from "@orbital-lab/react";

export function Invite() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Invite your team</CardTitle>
      </CardHeader>
      <CardContent>
        <Button>Send invitation</Button>
      </CardContent>
    </Card>
  );
}
```

The command line tool does the same setup, including Tailwind CSS, and can add single screens:

```bash
npx @orbital-lab/cli init
npx @orbital-lab/cli add dashboard
```

## Other frameworks and plain JavaScript

[`examples`](examples) holds the same small page in seven setups:

- **TypeScript:** [React Router](examples/react-router), [TanStack Start](examples/tanstack-start), [Astro](examples/astro)
- **JavaScript:** [React with Vite](examples/vite-javascript), [Vue](examples/vue), [Svelte](examples/svelte), and [one HTML file without a build](examples/html)

Copy one with `npx degit coyote-gen/orbital-ui/examples/vue my-app`. In Vue and Svelte the components still run on React, through a small adapter that is part of the example. If you started from the template, you can delete the `examples` folder.

## Change the design

Components read CSS variables, so a brand color or a corner radius is one line:

```css
:root {
  --orbital-color-primary: #1d4ed8;
  --orbital-radius-md: 0.25rem;
}
```

Set `data-orbital-theme="dark"` on any element for the dark theme. [Studio](https://orbital-lab.cc/studio) lets you try colors, radius, and motion, and writes the CSS for you.

## Packages

| Package | Contents |
| --- | --- |
| `@orbital-lab/react` | Styled components. Most apps only need this one. |
| `@orbital-lab/primitives` | The same keyboard, focus, and ARIA behavior without styles |
| `@orbital-lab/motion` | Enter, exit, and stagger animations |
| `@orbital-lab/themes` | Design tokens, light and dark themes, Tailwind CSS integration |
| `@orbital-lab/icons` | SVG icons |
| `@orbital-lab/cli` | Setup, updates, and version checks |

All packages share one version. To move a project to a new release, run `npx @orbital-lab/cli@latest update`.

## How it differs from copy and paste

Component source does not go into your project. You import a compiled package, change it through props, class names, and CSS variables, and receive fixes by updating a version. Only the screens are copied, because those are meant to be rewritten.

## Questions and bugs

Open an issue with the package version, your framework, and the smallest example that shows the problem.

## License

ORBITAL is not open source. You can use this template and the packages in your own projects, including commercial ones, but not resell them or publish them as a library or template. See [LICENSE.md](LICENSE.md).
