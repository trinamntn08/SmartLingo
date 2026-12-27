import { Platform } from 'react-native';

// Keep native layouts in the shared theme. These enhancements apply to the web preview and its modals.
export function WebStyles() {
  if (Platform.OS !== 'web') return null;
  return <style>{`
    @font-face { font-family: "DM Sans"; font-style: normal; font-weight: 100 1000;
      font-display: swap; src: url('/design/dm-sans.woff2') format('woff2'); }
    :is(#root, [aria-modal]) :is(div, span, h1, h2, h3, input, textarea, select, label, a) { font-family: "DM Sans", system-ui, sans-serif; }
    :is(#root, [aria-modal]) :is(div, span, h1, h2, h3, label, a) { overflow-wrap: anywhere; }
    :is(#root, [aria-modal]) :is(input, textarea, select, a, [role=button], [role=checkbox]):focus-visible {
      outline: 3px solid #246944; outline-offset: 2px;
    }
    /* A button can become disabled before blur fires. Track actual browser focus without resizing it. */
    :is(#root, [aria-modal]) [role=button]:focus { border-color: #246944; }
    #root #learner-page { outline: none; }
    #root [id][tabindex="-1"] { scroll-margin-block: 18px; }
    #root [data-testid="mobile-tabs"] { padding-bottom: env(safe-area-inset-bottom); }
    body input::placeholder, body textarea::placeholder { color: #707671; }
    body input::file-selector-button { cursor: pointer; border: 0; border-radius: 7px; color: #23624F; background: #E4F3EA;
      font: inherit; font-weight: 600; padding: 7px 10px; margin-right: 10px; }
    [data-testid=topic-navigation] * { scrollbar-width: thin; scrollbar-color: #DEDCD5 transparent; }
    @media (prefers-reduced-motion: no-preference) {
      body [role=button] { transition: background-color 140ms, box-shadow 140ms, opacity 140ms; }
    }
    @media (hover: hover) {
      [data-testid=topic-navigation] [role=button][aria-selected=false]:hover { background-color: #F7F6F1; }
      body [role=button]:not([aria-disabled=true]):hover { filter: brightness(.97); }
    }
  `}</style>;
}
