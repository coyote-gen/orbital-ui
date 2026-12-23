import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { h, onBeforeUnmount, onMounted, onUpdated, ref } from "vue";

/**
 * Turns a React component into a Vue component. Attributes become props and
 * listeners become callbacks, so @invite arrives as onInvite.
 */
export function fromReact(component) {
  return {
    inheritAttrs: false,
    setup(_props, { attrs }) {
      const host = ref(null);
      let root;
      const render = () => root.render(createElement(component, { ...attrs }));
      onMounted(() => {
        root = createRoot(host.value);
        render();
      });
      onUpdated(render);
      onBeforeUnmount(() => root.unmount());
      return () => h("div", { ref: host });
    },
  };
}
