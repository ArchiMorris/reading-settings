import { createRequire } from 'module';
import { jsxs, jsx } from 'preact/jsx-runtime';

createRequire(import.meta.url);

// src/components/styles/reading-settings.scss
var reading_settings_default = '@charset "UTF-8";\n/* ==========================================================================\n   \u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0447\u0442\u0435\u043D\u0438\u044F \u0434\u043B\u044F Quartz\n   \u0412\u0441\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u044D\u0442\u043E \u0430\u0442\u0440\u0438\u0431\u0443\u0442\u044B data-rs-* \u043D\u0430 <html>, \u0441\u0442\u0430\u0432\u044F\u0442\u0441\u044F \u0441\u043A\u0440\u0438\u043F\u0442\u043E\u043C.\n   !important \u043D\u0443\u0436\u0435\u043D \u043F\u043E\u0442\u043E\u043C\u0443, \u0447\u0442\u043E \u0441\u0442\u0438\u043B\u0438 \u043F\u043B\u0430\u0433\u0438\u043D\u043E\u0432 Quartz \u043B\u0435\u0436\u0430\u0442 \u0432 \u0441\u043B\u043E\u044F\u0445 (@layer),\n   \u0430 \u043F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 \u0442\u0435\u043C\u044B \u0438 \u0448\u0440\u0438\u0444\u0442\u043E\u0432 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u044B \u0432 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0445 \u0441\u043B\u043E\u044F\u0445: \u0431\u0435\u0437 !important\n   \u043F\u043E\u0440\u044F\u0434\u043E\u043A \u0441\u043B\u043E\u0451\u0432 \u043C\u043E\u0436\u0435\u0442 \u043F\u0435\u0440\u0435\u0431\u0438\u0442\u044C \u043D\u0430\u0448\u0438 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F.\n   ========================================================================== */\n/* ---------- \u0426\u0432\u0435\u0442\u043E\u0432\u044B\u0435 \u0441\u0445\u0435\u043C\u044B ---------- */\nhtml:root[data-rs-scheme=sepia] {\n  --light: #f3ead3 !important;\n  --lightgray: #e2d5b5 !important;\n  --gray: #9c8c6d !important;\n  --darkgray: #5a4632 !important;\n  --dark: #34261a !important;\n  --secondary: #8c4a1c !important;\n  --tertiary: #b8621f !important;\n  --highlight: rgba(140, 74, 28, 0.12) !important;\n  --textHighlight: #f2d27a99 !important;\n  color-scheme: light;\n}\n\nhtml:root[data-rs-scheme=paper] {\n  --light: #fcfbf8 !important;\n  --lightgray: #e9e6df !important;\n  --gray: #a39e92 !important;\n  --darkgray: #3a3a3a !important;\n  --dark: #161616 !important;\n  --secondary: #2f5d8a !important;\n  --tertiary: #4c8bc0 !important;\n  --highlight: rgba(47, 93, 138, 0.12) !important;\n  --textHighlight: #fff2a688 !important;\n  color-scheme: light;\n}\n\nhtml:root[data-rs-scheme=terminal] {\n  --light: #050a06 !important;\n  --lightgray: #10261a !important;\n  --gray: #2f7a46 !important;\n  --darkgray: #4dff88 !important;\n  --dark: #9dffc0 !important;\n  --secondary: #c8ff5a !important;\n  --tertiary: #e6ff9a !important;\n  --highlight: rgba(77, 255, 136, 0.12) !important;\n  --textHighlight: #4dff8855 !important;\n  --bodyFont: "IBM Plex Mono", ui-monospace, "Cascadia Code", Consolas, Menlo, monospace !important;\n  --headerFont: "IBM Plex Mono", ui-monospace, "Cascadia Code", Consolas, Menlo, monospace !important;\n  color-scheme: dark;\n}\n\n/* ---------- \u0412\u044B\u043D\u043E\u0441\u043D\u044B\u0435 \u0431\u043B\u043E\u043A\u0438 (callout) ----------\n   \u0423 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0442\u0438\u043F\u0430 \u0441\u0432\u043E\u0439 \u0446\u0432\u0435\u0442. \u0418\u043C\u0435\u043D\u0430 \u043F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0445 --color, --border, --bg\n   \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u044B \u043F\u043E \u0441\u0442\u0438\u043B\u044F\u043C \u0441\u0430\u0439\u0442\u0430. \u0414\u043B\u044F \u0441\u0445\u0435\u043C\u044B "\u043A\u0430\u043A \u043D\u0430 \u0441\u0430\u0439\u0442\u0435" \u0446\u0432\u0435\u0442\u0430 \u043D\u0435 \u0442\u0440\u043E\u0433\u0430\u0435\u043C. */\nhtml:root[data-rs-scheme=terminal] .callout[data-callout] {\n  --color: #4dff88 !important;\n  --border: #4dff8844 !important;\n  --bg: #4dff8810 !important;\n}\n\nhtml:root[data-rs-scheme=sepia] .callout[data-callout],\nhtml:root[data-rs-scheme=paper] .callout[data-callout] {\n  --color: #3f6fb5 !important;\n  --border: #3f6fb544 !important;\n  --bg: #3f6fb510 !important;\n}\n\nhtml:root[data-rs-scheme=terminal] .callout[data-callout=note] {\n  --color: #4dff88 !important;\n  --border: #4dff8844 !important;\n  --bg: #4dff8810 !important;\n}\n\nhtml:root[data-rs-scheme=terminal] .callout[data-callout=abstract] {\n  --color: #4dffd0 !important;\n  --border: #4dffd044 !important;\n  --bg: #4dffd010 !important;\n}\n\nhtml:root[data-rs-scheme=terminal] .callout[data-callout=info] {\n  --color: #4de8ff !important;\n  --border: #4de8ff44 !important;\n  --bg: #4de8ff10 !important;\n}\n\nhtml:root[data-rs-scheme=terminal] .callout[data-callout=todo] {\n  --color: #6ab7ff !important;\n  --border: #6ab7ff44 !important;\n  --bg: #6ab7ff10 !important;\n}\n\nhtml:root[data-rs-scheme=terminal] .callout[data-callout=tip] {\n  --color: #b8ff4d !important;\n  --border: #b8ff4d44 !important;\n  --bg: #b8ff4d10 !important;\n}\n\nhtml:root[data-rs-scheme=terminal] .callout[data-callout=success] {\n  --color: #7dff7d !important;\n  --border: #7dff7d44 !important;\n  --bg: #7dff7d10 !important;\n}\n\nhtml:root[data-rs-scheme=terminal] .callout[data-callout=question] {\n  --color: #ffe24d !important;\n  --border: #ffe24d44 !important;\n  --bg: #ffe24d10 !important;\n}\n\nhtml:root[data-rs-scheme=terminal] .callout[data-callout=warning] {\n  --color: #ffb84d !important;\n  --border: #ffb84d44 !important;\n  --bg: #ffb84d10 !important;\n}\n\nhtml:root[data-rs-scheme=terminal] .callout[data-callout=failure] {\n  --color: #ff6b6b !important;\n  --border: #ff6b6b44 !important;\n  --bg: #ff6b6b10 !important;\n}\n\nhtml:root[data-rs-scheme=terminal] .callout[data-callout=danger] {\n  --color: #ff4d4d !important;\n  --border: #ff4d4d44 !important;\n  --bg: #ff4d4d10 !important;\n}\n\nhtml:root[data-rs-scheme=terminal] .callout[data-callout=bug] {\n  --color: #ff4d9a !important;\n  --border: #ff4d9a44 !important;\n  --bg: #ff4d9a10 !important;\n}\n\nhtml:root[data-rs-scheme=terminal] .callout[data-callout=example] {\n  --color: #c792ff !important;\n  --border: #c792ff44 !important;\n  --bg: #c792ff10 !important;\n}\n\nhtml:root[data-rs-scheme=terminal] .callout[data-callout=quote] {\n  --color: #9aa5a0 !important;\n  --border: #9aa5a044 !important;\n  --bg: #9aa5a010 !important;\n}\n\nhtml:root[data-rs-scheme=sepia] .callout[data-callout=note] {\n  --color: #3f6fb5 !important;\n  --border: #3f6fb544 !important;\n  --bg: #3f6fb510 !important;\n}\n\nhtml:root[data-rs-scheme=paper] .callout[data-callout=note] {\n  --color: #3f6fb5 !important;\n  --border: #3f6fb544 !important;\n  --bg: #3f6fb510 !important;\n}\n\nhtml:root[data-rs-scheme=sepia] .callout[data-callout=abstract] {\n  --color: #2f8f8f !important;\n  --border: #2f8f8f44 !important;\n  --bg: #2f8f8f10 !important;\n}\n\nhtml:root[data-rs-scheme=paper] .callout[data-callout=abstract] {\n  --color: #2f8f8f !important;\n  --border: #2f8f8f44 !important;\n  --bg: #2f8f8f10 !important;\n}\n\nhtml:root[data-rs-scheme=sepia] .callout[data-callout=info] {\n  --color: #2e86a8 !important;\n  --border: #2e86a844 !important;\n  --bg: #2e86a810 !important;\n}\n\nhtml:root[data-rs-scheme=paper] .callout[data-callout=info] {\n  --color: #2e86a8 !important;\n  --border: #2e86a844 !important;\n  --bg: #2e86a810 !important;\n}\n\nhtml:root[data-rs-scheme=sepia] .callout[data-callout=todo] {\n  --color: #3d6fa8 !important;\n  --border: #3d6fa844 !important;\n  --bg: #3d6fa810 !important;\n}\n\nhtml:root[data-rs-scheme=paper] .callout[data-callout=todo] {\n  --color: #3d6fa8 !important;\n  --border: #3d6fa844 !important;\n  --bg: #3d6fa810 !important;\n}\n\nhtml:root[data-rs-scheme=sepia] .callout[data-callout=tip] {\n  --color: #2f8f5a !important;\n  --border: #2f8f5a44 !important;\n  --bg: #2f8f5a10 !important;\n}\n\nhtml:root[data-rs-scheme=paper] .callout[data-callout=tip] {\n  --color: #2f8f5a !important;\n  --border: #2f8f5a44 !important;\n  --bg: #2f8f5a10 !important;\n}\n\nhtml:root[data-rs-scheme=sepia] .callout[data-callout=success] {\n  --color: #3a8f3a !important;\n  --border: #3a8f3a44 !important;\n  --bg: #3a8f3a10 !important;\n}\n\nhtml:root[data-rs-scheme=paper] .callout[data-callout=success] {\n  --color: #3a8f3a !important;\n  --border: #3a8f3a44 !important;\n  --bg: #3a8f3a10 !important;\n}\n\nhtml:root[data-rs-scheme=sepia] .callout[data-callout=question] {\n  --color: #b98a1f !important;\n  --border: #b98a1f44 !important;\n  --bg: #b98a1f10 !important;\n}\n\nhtml:root[data-rs-scheme=paper] .callout[data-callout=question] {\n  --color: #b98a1f !important;\n  --border: #b98a1f44 !important;\n  --bg: #b98a1f10 !important;\n}\n\nhtml:root[data-rs-scheme=sepia] .callout[data-callout=warning] {\n  --color: #c0702a !important;\n  --border: #c0702a44 !important;\n  --bg: #c0702a10 !important;\n}\n\nhtml:root[data-rs-scheme=paper] .callout[data-callout=warning] {\n  --color: #c0702a !important;\n  --border: #c0702a44 !important;\n  --bg: #c0702a10 !important;\n}\n\nhtml:root[data-rs-scheme=sepia] .callout[data-callout=failure] {\n  --color: #b23a3a !important;\n  --border: #b23a3a44 !important;\n  --bg: #b23a3a10 !important;\n}\n\nhtml:root[data-rs-scheme=paper] .callout[data-callout=failure] {\n  --color: #b23a3a !important;\n  --border: #b23a3a44 !important;\n  --bg: #b23a3a10 !important;\n}\n\nhtml:root[data-rs-scheme=sepia] .callout[data-callout=danger] {\n  --color: #a82828 !important;\n  --border: #a8282844 !important;\n  --bg: #a8282810 !important;\n}\n\nhtml:root[data-rs-scheme=paper] .callout[data-callout=danger] {\n  --color: #a82828 !important;\n  --border: #a8282844 !important;\n  --bg: #a8282810 !important;\n}\n\nhtml:root[data-rs-scheme=sepia] .callout[data-callout=bug] {\n  --color: #b23a6a !important;\n  --border: #b23a6a44 !important;\n  --bg: #b23a6a10 !important;\n}\n\nhtml:root[data-rs-scheme=paper] .callout[data-callout=bug] {\n  --color: #b23a6a !important;\n  --border: #b23a6a44 !important;\n  --bg: #b23a6a10 !important;\n}\n\nhtml:root[data-rs-scheme=sepia] .callout[data-callout=example] {\n  --color: #7a4fa8 !important;\n  --border: #7a4fa844 !important;\n  --bg: #7a4fa810 !important;\n}\n\nhtml:root[data-rs-scheme=paper] .callout[data-callout=example] {\n  --color: #7a4fa8 !important;\n  --border: #7a4fa844 !important;\n  --bg: #7a4fa810 !important;\n}\n\nhtml:root[data-rs-scheme=sepia] .callout[data-callout=quote] {\n  --color: #7a6f5d !important;\n  --border: #7a6f5d44 !important;\n  --bg: #7a6f5d10 !important;\n}\n\nhtml:root[data-rs-scheme=paper] .callout[data-callout=quote] {\n  --color: #7a6f5d !important;\n  --border: #7a6f5d44 !important;\n  --bg: #7a6f5d10 !important;\n}\n\n/* ---------- \u0428\u0440\u0438\u0444\u0442\u044B (\u0438\u0434\u0443\u0442 \u043F\u043E\u0441\u043B\u0435 \u0441\u0445\u0435\u043C: \u044F\u0432\u043D\u044B\u0439 \u0432\u044B\u0431\u043E\u0440 \u0448\u0440\u0438\u0444\u0442\u0430 \u0441\u0438\u043B\u044C\u043D\u0435\u0435 \u0441\u0445\u0435\u043C\u044B) ---------- */\nhtml:root[data-rs-font=serif] {\n  --bodyFont: Georgia, "Times New Roman", "Noto Serif", serif !important;\n  --headerFont: Georgia, "Times New Roman", "Noto Serif", serif !important;\n}\n\nhtml:root[data-rs-font=sans] {\n  --bodyFont: system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif !important;\n  --headerFont: system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif !important;\n}\n\nhtml:root[data-rs-font=mono] {\n  --bodyFont: ui-monospace, "Cascadia Code", Consolas, Menlo, monospace !important;\n  --headerFont: ui-monospace, "Cascadia Code", Consolas, Menlo, monospace !important;\n}\n\n/* ---------- \u0420\u0430\u0437\u043C\u0435\u0440 \u0442\u0435\u043A\u0441\u0442\u0430 (\u043C\u0430\u0441\u0448\u0442\u0430\u0431\u0438\u0440\u0443\u0435\u0442 \u0432\u0441\u0451, \u0447\u0442\u043E \u0437\u0430\u0434\u0430\u043D\u043E \u0432 rem) ---------- */\nhtml:root[data-rs-size=s] {\n  font-size: 90%;\n}\n\nhtml:root[data-rs-size=l] {\n  font-size: 112%;\n}\n\nhtml:root[data-rs-size=xl] {\n  font-size: 125%;\n}\n\nhtml:root[data-rs-size=xxl] {\n  font-size: 140%;\n}\n\n/* ---------- \u041C\u0435\u0436\u0441\u0442\u0440\u043E\u0447\u043D\u044B\u0439 \u0438\u043D\u0442\u0435\u0440\u0432\u0430\u043B ---------- */\nhtml:root[data-rs-lh=tight] .center article :is(p, li, blockquote, td, th, dt, dd) {\n  line-height: 1.4 !important;\n}\n\nhtml:root[data-rs-lh=loose] .center article :is(p, li, blockquote, td, th, dt, dd) {\n  line-height: 1.85 !important;\n}\n\nhtml:root[data-rs-lh=xloose] .center article :is(p, li, blockquote, td, th, dt, dd) {\n  line-height: 2.15 !important;\n}\n\n/* ---------- \u0428\u0438\u0440\u0438\u043D\u0430 \u0442\u0435\u043A\u0441\u0442\u043E\u0432\u043E\u0439 \u043E\u0431\u043B\u0430\u0441\u0442\u0438 ----------\n   \u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u0441\u0440\u0435\u0434\u043D\u044F\u044F \u043A\u043E\u043B\u043E\u043D\u043A\u0430 850px. \u0423 .center \u0432 Quartz \u0441\u0442\u043E\u0438\u0442 min-width: 100%,\n   \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0434\u043B\u044F \u0443\u0437\u043A\u043E\u0439 \u0448\u0438\u0440\u0438\u043D\u044B \u0435\u0433\u043E \u043D\u0443\u0436\u043D\u043E \u0441\u0431\u0440\u043E\u0441\u0438\u0442\u044C, \u0438\u043D\u0430\u0447\u0435 max-width \u043D\u0435 \u0441\u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442. */\nhtml:root[data-rs-width=narrow] #quartz-body > .center {\n  max-width: 40rem;\n  min-width: 0;\n  width: 100%;\n  justify-self: center;\n}\n\nhtml:root[data-rs-width=wide] #quartz-root.page,\nhtml:root[data-rs-width=wide] #quartz-root.page > #quartz-body {\n  max-width: 1800px !important;\n}\n\nhtml:root[data-rs-width=full] #quartz-root.page,\nhtml:root[data-rs-width=full] #quartz-root.page > #quartz-body {\n  max-width: none !important;\n}\n\n/* ---------- \u041A\u043E\u043D\u0442\u0440\u0430\u0441\u0442 (\u043F\u043E\u0441\u043B\u0435 \u0441\u0445\u0435\u043C, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440\u044B \u0441\u043F\u0435\u0446\u0438\u0444\u0438\u0447\u043D\u0435\u0435) ---------- */\nhtml:root[data-rs-contrast=high][saved-theme=dark]:not([data-rs-scheme]) {\n  --light: #000000 !important;\n  --lightgray: #5a5a5a !important;\n  --gray: #c4c4c4 !important;\n  --darkgray: #ffffff !important;\n  --dark: #ffffff !important;\n  --secondary: #ffb347 !important;\n  --tertiary: #ffd08a !important;\n}\n\nhtml:root[data-rs-contrast=high][saved-theme=light]:not([data-rs-scheme]) {\n  --light: #ffffff !important;\n  --lightgray: #767676 !important;\n  --gray: #4a4a4a !important;\n  --darkgray: #000000 !important;\n  --dark: #000000 !important;\n  --secondary: #8a3a00 !important;\n  --tertiary: #6b2c00 !important;\n}\n\nhtml:root[data-rs-contrast=high][data-rs-scheme=sepia] {\n  --lightgray: #b9a780 !important;\n  --gray: #5e5038 !important;\n  --darkgray: #1f140a !important;\n  --dark: #000000 !important;\n}\n\nhtml:root[data-rs-contrast=high][data-rs-scheme=paper] {\n  --lightgray: #bdbab0 !important;\n  --gray: #555555 !important;\n  --darkgray: #000000 !important;\n  --dark: #000000 !important;\n}\n\nhtml:root[data-rs-contrast=high][data-rs-scheme=terminal] {\n  --gray: #4dbf74 !important;\n  --darkgray: #7dffa8 !important;\n  --dark: #d6ffe4 !important;\n}\n\n/* ---------- \u0411\u043E\u043A\u043E\u0432\u044B\u0435 \u043F\u0430\u043D\u0435\u043B\u0438 (\u0442\u043E\u043B\u044C\u043A\u043E \u043D\u0430 \u0448\u0438\u0440\u043E\u043A\u0438\u0445 \u044D\u043A\u0440\u0430\u043D\u0430\u0445) ---------- */\n@media (min-width: 801px) {\n  html:root[data-rs-left=off] #quartz-body > .left.sidebar {\n    display: none !important;\n  }\n  html:root[data-rs-right=off] #quartz-body > .right.sidebar {\n    display: none !important;\n  }\n}\n/* ==========================================================================\n   \u041F\u0430\u043D\u0435\u043B\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043A\n   \u0426\u0432\u0435\u0442\u0430 \u0431\u0435\u0440\u0443\u0442\u0441\u044F \u0438\u0437 \u043F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0445 \u0442\u0435\u043C\u044B, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u043F\u0430\u043D\u0435\u043B\u044C \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u0435\u0442 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u0443\u044E \u0441\u0445\u0435\u043C\u0443.\n   ========================================================================== */\n.rs-root {\n  position: fixed;\n  right: 1rem;\n  bottom: 1rem;\n  z-index: 300;\n  font-family: var(--bodyFont);\n}\n\n.rs-toggle {\n  display: grid;\n  place-items: center;\n  width: 2.75rem;\n  height: 2.75rem;\n  padding: 0;\n  border: 1px solid var(--lightgray);\n  border-radius: 50%;\n  background: var(--light);\n  color: var(--secondary);\n  font-family: var(--headerFont);\n  font-size: 1.05rem;\n  font-weight: 700;\n  cursor: pointer;\n}\n\n.rs-toggle:hover {\n  border-color: var(--secondary);\n}\n\n.rs-toggle:focus-visible,\n.rs-opt:focus-visible,\n.rs-reset:focus-visible {\n  outline: 2px solid var(--secondary);\n  outline-offset: 2px;\n}\n\n.rs-panel {\n  display: none;\n  position: absolute;\n  right: 0;\n  bottom: 3.5rem;\n  box-sizing: border-box;\n  width: min(21rem, 100vw - 2rem);\n  max-height: min(34rem, 100vh - 6rem);\n  overflow-y: auto;\n  padding: 1rem;\n  border: 1px solid var(--lightgray);\n  border-radius: 10px;\n  background: var(--light);\n  color: var(--darkgray);\n}\n\n.rs-root[data-open=true] .rs-panel {\n  display: block;\n}\n\n.rs-title {\n  margin: 0 0 0.85rem;\n  color: var(--dark);\n  font-family: var(--headerFont);\n  font-size: 1.05rem;\n  font-weight: 700;\n}\n\n.rs-group {\n  min-width: 0;\n  margin: 0 0 0.85rem;\n  padding: 0;\n  border: 0;\n}\n\n.rs-group legend {\n  padding: 0;\n  margin: 0 0 0.35rem;\n  color: var(--gray);\n  font-size: 0.85rem;\n}\n\n.rs-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.35rem;\n}\n\n.rs-opt {\n  flex: 1 1 auto;\n  padding: 0.35rem 0.6rem;\n  border: 1px solid var(--lightgray);\n  border-radius: 6px;\n  background: transparent;\n  color: var(--darkgray);\n  font: inherit;\n  font-size: 0.9rem;\n  cursor: pointer;\n}\n\n.rs-opt:hover {\n  border-color: var(--gray);\n}\n\n.rs-opt[aria-pressed=true] {\n  border-color: var(--secondary);\n  background: var(--highlight);\n  color: var(--secondary);\n}\n\n.rs-reset {\n  width: 100%;\n  margin-top: 0.25rem;\n  padding: 0.5rem 0.75rem;\n  border: 1px solid var(--lightgray);\n  border-radius: 6px;\n  background: transparent;\n  color: var(--darkgray);\n  font: inherit;\n  font-size: 0.9rem;\n  cursor: pointer;\n}\n\n.rs-reset:hover {\n  border-color: var(--secondary);\n  color: var(--secondary);\n}';

// src/components/scripts/settings.inline.ts
var settings_inline_default = '(function(){var i="rs-settings",f=["scheme","font","size","lh","width","contrast","left","right"],v=801;function l(){try{var e=localStorage.getItem(i);return e?JSON.parse(e):{}}catch{return{}}}function g(e){try{localStorage.setItem(i,JSON.stringify(e))}catch{}}var o=l();function c(){var e=document.getElementById("quartz-body");if(e){e.style.removeProperty("grid-template-columns"),e.style.removeProperty("justify-content");var t=o.left==="off",r=o.right==="off";if(!(!t&&!r||window.innerWidth<v)){var a=getComputedStyle(e).gridTemplateColumns.split(" ").filter(Boolean),n;if(a.length===3)n=[],t||n.push(a[0]),n.push(a[1]),r||n.push(a[2]);else if(a.length===2&&t)n=[a[1]];else return;e.style.gridTemplateColumns=n.join(" "),e.style.justifyContent="center"}}}function m(){var e=document.querySelectorAll("[data-rs-set]");Array.prototype.forEach.call(e,function(t){var r=t.getAttribute("data-rs-set"),a=t.getAttribute("data-rs-value");t.setAttribute("aria-pressed",String((o[r]||"default")===a))})}function s(){var e=document.documentElement;f.forEach(function(t){var r=o[t];r&&r!=="default"?e.setAttribute("data-rs-"+t,r):e.removeAttribute("data-rs-"+t)}),c(),m()}function u(e){var t=document.querySelector(".rs-root");if(t){t.setAttribute("data-open",e?"true":"false");var r=t.querySelector(".rs-toggle");r&&r.setAttribute("aria-expanded",e?"true":"false")}}if(!window.__rsBound){window.__rsBound=!0,document.addEventListener("click",function(e){var t=e.target;if(!(!t||!t.closest)){var r=t.closest("[data-rs-set]");if(r){o[r.getAttribute("data-rs-set")]=r.getAttribute("data-rs-value"),g(o),s();return}if(t.closest("[data-rs-reset]")){o={};try{localStorage.removeItem(i)}catch{}s();return}var a=document.querySelector(".rs-root");a&&(t.closest(".rs-toggle")?u(a.getAttribute("data-open")!=="true"):t.closest(".rs-root")||u(!1))}}),document.addEventListener("keydown",function(e){e.key==="Escape"&&u(!1)});var d;window.addEventListener("resize",function(){clearTimeout(d),d=setTimeout(c,120)})}document.addEventListener("nav",function(){o=l(),s()}),s()})();\n';

// src/components/scripts/before.inline.ts
var before_inline_default = '(function(){try{var a=localStorage.getItem("rs-settings");if(!a)return;for(var n=JSON.parse(a),c=document.documentElement,e=["scheme","font","size","lh","width","contrast","left","right"],t=0;t<e.length;t++){var r=n[e[t]];r&&r!=="default"&&c.setAttribute("data-rs-"+e[t],r)}}catch{}})();\n';
var GROUPS = [
  {
    key: "scheme",
    legend: "\u0426\u0432\u0435\u0442\u043E\u0432\u0430\u044F \u0441\u0445\u0435\u043C\u0430",
    choices: [
      ["default", "\u041A\u0430\u043A \u043D\u0430 \u0441\u0430\u0439\u0442\u0435"],
      ["sepia", "\u0421\u0435\u043F\u0438\u044F"],
      ["paper", "\u0411\u0443\u043C\u0430\u0433\u0430"],
      ["terminal", "\u0422\u0435\u0440\u043C\u0438\u043D\u0430\u043B"]
    ]
  },
  {
    key: "font",
    legend: "\u0428\u0440\u0438\u0444\u0442",
    choices: [
      ["default", "\u041A\u0430\u043A \u043D\u0430 \u0441\u0430\u0439\u0442\u0435"],
      ["serif", "\u0421 \u0437\u0430\u0441\u0435\u0447\u043A\u0430\u043C\u0438"],
      ["sans", "\u0411\u0435\u0437 \u0437\u0430\u0441\u0435\u0447\u0435\u043A"],
      ["mono", "\u041C\u043E\u043D\u043E"]
    ]
  },
  {
    key: "size",
    legend: "\u0420\u0430\u0437\u043C\u0435\u0440 \u0442\u0435\u043A\u0441\u0442\u0430",
    choices: [
      ["s", "\u041C\u0435\u043B\u043A\u0438\u0439"],
      ["default", "\u041E\u0431\u044B\u0447\u043D\u044B\u0439"],
      ["l", "\u041A\u0440\u0443\u043F\u043D\u044B\u0439"],
      ["xl", "\u041E\u0447\u0435\u043D\u044C \u043A\u0440\u0443\u043F\u043D\u044B\u0439"],
      ["xxl", "\u041E\u0433\u0440\u043E\u043C\u043D\u044B\u0439"]
    ]
  },
  {
    key: "lh",
    legend: "\u041C\u0435\u0436\u0441\u0442\u0440\u043E\u0447\u043D\u044B\u0439 \u0438\u043D\u0442\u0435\u0440\u0432\u0430\u043B",
    choices: [
      ["tight", "\u041F\u043B\u043E\u0442\u043D\u044B\u0439"],
      ["default", "\u041E\u0431\u044B\u0447\u043D\u044B\u0439"],
      ["loose", "\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439"],
      ["xloose", "\u041E\u0447\u0435\u043D\u044C \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439"]
    ]
  },
  {
    key: "width",
    legend: "\u0428\u0438\u0440\u0438\u043D\u0430 \u0442\u0435\u043A\u0441\u0442\u0430",
    choices: [
      ["narrow", "\u0423\u0437\u043A\u0430\u044F"],
      ["default", "\u041E\u0431\u044B\u0447\u043D\u0430\u044F"],
      ["wide", "\u0428\u0438\u0440\u043E\u043A\u0430\u044F"],
      ["full", "\u041D\u0430 \u0432\u0441\u044E \u0448\u0438\u0440\u0438\u043D\u0443"]
    ]
  },
  {
    key: "contrast",
    legend: "\u041A\u043E\u043D\u0442\u0440\u0430\u0441\u0442",
    choices: [
      ["default", "\u041E\u0431\u044B\u0447\u043D\u044B\u0439"],
      ["high", "\u041F\u043E\u0432\u044B\u0448\u0435\u043D\u043D\u044B\u0439"]
    ]
  },
  {
    key: "left",
    legend: "\u041B\u0435\u0432\u0430\u044F \u043F\u0430\u043D\u0435\u043B\u044C (\u043D\u0430 \u0448\u0438\u0440\u043E\u043A\u0438\u0445 \u044D\u043A\u0440\u0430\u043D\u0430\u0445)",
    choices: [
      ["default", "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C"],
      ["off", "\u0421\u043A\u0440\u044B\u0442\u044C"]
    ]
  },
  {
    key: "right",
    legend: "\u041F\u0440\u0430\u0432\u0430\u044F \u043F\u0430\u043D\u0435\u043B\u044C (\u043D\u0430 \u0448\u0438\u0440\u043E\u043A\u0438\u0445 \u044D\u043A\u0440\u0430\u043D\u0430\u0445)",
    choices: [
      ["default", "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C"],
      ["off", "\u0421\u043A\u0440\u044B\u0442\u044C"]
    ]
  }
];
var ReadingSettings_default = ((_opts) => {
  const Component = () => {
    return /* @__PURE__ */ jsxs("div", { class: "rs-root", "data-open": "false", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          class: "rs-toggle",
          "aria-label": "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0447\u0442\u0435\u043D\u0438\u044F",
          "aria-expanded": "false",
          "aria-controls": "rs-panel",
          title: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0447\u0442\u0435\u043D\u0438\u044F",
          children: "\u0410\u0430"
        }
      ),
      /* @__PURE__ */ jsxs("div", { class: "rs-panel", id: "rs-panel", role: "dialog", "aria-label": "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0447\u0442\u0435\u043D\u0438\u044F", children: [
        /* @__PURE__ */ jsx("p", { class: "rs-title", children: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0447\u0442\u0435\u043D\u0438\u044F" }),
        GROUPS.map((group) => /* @__PURE__ */ jsxs("fieldset", { class: "rs-group", children: [
          /* @__PURE__ */ jsx("legend", { children: group.legend }),
          /* @__PURE__ */ jsx("div", { class: "rs-row", children: group.choices.map(([value, label]) => /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              class: "rs-opt",
              "data-rs-set": group.key,
              "data-rs-value": value,
              "aria-pressed": value === "default" ? "true" : "false",
              children: label
            },
            `${group.key}-${value}`
          )) })
        ] }, group.key)),
        /* @__PURE__ */ jsx("button", { type: "button", class: "rs-reset", "data-rs-reset": "true", children: "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438" })
      ] })
    ] });
  };
  Component.css = reading_settings_default;
  Component.beforeDOMLoaded = before_inline_default;
  Component.afterDOMLoaded = settings_inline_default;
  return Component;
});

export { ReadingSettings_default as ReadingSettings };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map