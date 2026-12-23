import { createElement } from "react";
import { createRoot } from "react-dom/client";

/** Svelte action that renders a React component: use:react={[Component, props]} */
export function react(node, [component, props]) {
  const root = createRoot(node);
  root.render(createElement(component, props));
  return {
    update: ([nextComponent, nextProps]) => root.render(createElement(nextComponent, nextProps)),
    destroy: () => root.unmount(),
  };
}
