import { useEffect, useRef } from 'react';
import { createApp, reactive, h } from 'vue';

/**
 * React-to-Vue 3 Bridge Component ("Vue Island").
 * Mounts any Vue 3 Single File Component (.vue) seamlessly inside React,
 * keeping reactive props synchronized and forwarding Vue emits to React handlers.
 */
export default function VueIsland({ component, props = {}, events = {}, className = '' }) {
  const containerRef = useRef(null);
  const vueStateRef = useRef(null);
  const appRef = useRef(null);
  const eventsRef = useRef(events);
  eventsRef.current = events;

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !component) return;

    const reactiveProps = reactive({ ...props });
    vueStateRef.current = reactiveProps;

    const app = createApp({
      render() {
        const eventListeners = {};
        for (const key of Object.keys(eventsRef.current)) {
          const listenerKey = `on${key.charAt(0).toUpperCase()}${key.slice(1)}`;
          eventListeners[listenerKey] = (...args) => {
            eventsRef.current[key]?.(...args);
          };
        }
        return h(component, { ...reactiveProps, ...eventListeners });
      },
    });

    app.mount(el);
    appRef.current = app;

    return () => {
      app.unmount();
      appRef.current = null;
      vueStateRef.current = null;
    };
  }, [component]);

  useEffect(() => {
    if (!vueStateRef.current) return;
    Object.keys(props).forEach((key) => {
      vueStateRef.current[key] = props[key];
    });
  }, [props]);

  return <div ref={containerRef} className={className} />;
}

