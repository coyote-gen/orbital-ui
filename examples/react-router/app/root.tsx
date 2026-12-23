import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import "./styles.css";

export default function Root() {
  return (
    <html lang="en" data-orbital-theme="light">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width" />
        <Meta />
        <Links />
      </head>
      <body>
        <Outlet />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}
