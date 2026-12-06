export const repo = 'https://github.com/michiapp/michi';
export const releases = `${repo}/releases`;
export const license = `${repo}/blob/main/LICENSE`;
export const site = 'https://michi.x1c.dev';
export const installCmd = 'curl -fsSL https://michi.x1c.dev/install.sh | sh';

export const nav: { label: string; href: string }[] = [
  { label: 'how', href: '#how' },
  { label: 'why', href: '#principles' },
  { label: 'cli', href: '#cli' },
];

export const actions: { label: string; href: string; primary: boolean }[] = [
  { label: 'github', href: repo, primary: true },
];

// The four prefixes. Each pane is the resolved-query trace shown under the
// address bar; `bar` is the typed query for the shared address bar.
export interface Pane {
  key: string;
  tab: string;
  bar: string;
  body: string;
}

export const panes: Pane[] = [
  {
    key: 'bangs',
    tab: '! bangs',
    bar: '<span class="pfx">!g</span> <span class="q">what is a mux</span><span class="caret"></span>',
    body: `<div class="trace">
      <div class="row"><span class="k">pattern</span><span class="v">!g &nbsp;<span class="tag">bang</span></span></div>
      <div class="row"><span class="k">match</span><span class="v"><b>google</b> &middot; rank 1 of 13,412 &middot; duckduckgo index</span></div>
      <div class="row"><span class="k">resolve</span><span class="v"><span class="ok">200 OK</span> &middot; 0.4 ms &middot; local</span></div>
      <div class="row"><span class="k">redirect</span><span class="v">https://google.com/search?q=what+is+a+mux</span></div>
    </div>`,
  },
  {
    key: 'shortcuts',
    tab: '# shortcuts',
    bar: '<span class="pfx">#</span><span class="q">repos</span><span class="caret"></span>',
    body: `<div class="trace">
      <div class="row"><span class="k">pattern</span><span class="v">#repos &nbsp;<span class="tag">shortcut</span></span></div>
      <div class="row"><span class="k">match</span><span class="v"><b>repos</b> &middot; exact alias</span></div>
      <div class="row"><span class="k">resolve</span><span class="v"><span class="ok">200 OK</span> &middot; 0.2 ms &middot; local</span></div>
      <div class="row"><span class="k">redirect</span><span class="v">https://github.com/orbitaljin?tab=repositories</span></div>
    </div>`,
  },
  {
    key: 'sessions',
    tab: '@ sessions',
    bar: '<span class="pfx">@</span><span class="q">dev</span><span class="caret"></span>',
    body: `<div class="trace">
      <div class="row"><span class="k">pattern</span><span class="v">@dev &nbsp;<span class="tag">session</span></span></div>
      <div class="row"><span class="k">opens</span><span class="v"><b>3</b> tabs &middot; <span class="ok">opened</span></span></div>
      <div class="row"><span class="k"></span><span class="v tabline"><i></i>http://localhost:5173</span></div>
      <div class="row"><span class="k"></span><span class="v tabline"><i></i>github.com/orbitaljin/michi</span></div>
      <div class="row"><span class="k"></span><span class="v tabline"><i></i>docs.astro.build</span></div>
    </div>`,
  },
  {
    key: 'history',
    tab: '$ history',
    bar: '<span class="pfx">$</span><span class="q">mux</span><span class="caret"></span>',
    body: `<div class="trace">
      <div class="row"><span class="k">search</span><span class="v">history &nbsp;<span class="tag">fuzzy</span></span></div>
      <div class="row"><span class="k">match</span><span class="v"><b>!g</b> what is a mux <span style="opacity:.6">&middot; 2h ago</span></span></div>
      <div class="row"><span class="k"></span><span class="v"><b>#repos</b> <span style="opacity:.6">&middot; today</span></span></div>
      <div class="row"><span class="k"></span><span class="v"><b>@dev</b> <span style="opacity:.6">&middot; yesterday</span></span></div>
      <div class="row"><span class="k">store</span><span class="v">~/.michi/michi.db &middot; sqlite</span></div>
    </div>`,
  },
];

export const principles: { n: string; title: string; body: string }[] = [
  {
    n: '01',
    title: 'Local and private',
    body: 'Queries, shortcuts and history live in a SQLite file at ~/.michi. Nothing leaves your machine.',
  },
  {
    n: '02',
    title: 'Blazing fast',
    body: 'A tiny background service. Bangs resolve in under a millisecond, with no network round trip.',
  },
  {
    n: '03',
    title: 'One prefix',
    body: 'Bangs, shortcuts, sessions and history share a bar. Every prefix is yours to change.',
  },
];

export const steps: { n: string; title: string; body: string }[] = [
  {
    n: '01',
    title: 'Run it',
    body: '<code class="font-mono text-fg">michi serve --detach</code> starts the service on port 5980 and leaves it running in the background.',
  },
  {
    n: '02',
    title: 'Make it your search engine',
    body: 'Paste <code class="font-mono text-fg">http://localhost:5980/search?q=%s</code> into your browser\'s search settings. No extension, no proxy.',
  },
  {
    n: '03',
    title: 'Type a prefix',
    body: '<code class="font-mono text-fg">!g</code> for a bang, <code class="font-mono text-fg">#repos</code> for a shortcut, <code class="font-mono text-fg">@dev</code> for tabs, <code class="font-mono text-fg">$</code> for history. Same address bar as always.',
  },
];

export const oses: { label: string; note?: string }[] = [
  { label: 'linux' },
  { label: 'macos', note: 'soon' },
  { label: 'wsl2' },
];
