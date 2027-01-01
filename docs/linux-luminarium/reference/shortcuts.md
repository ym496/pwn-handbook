---
title: "Operators & Shortcuts — Linux Luminarium"
---

<div class="doc-eyebrow">linux luminarium · quick reference</div>

# Operators &amp; Keyboard Shortcuts

<p class="lead">Shell redirection, chaining, globs, variable syntax, terminal controls, and multiplexer keybindings.</p>

## Redirection &amp; Piping {#redir}

<div class="table-wrap">
<table>
<thead><tr><th>Operator</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td><code>&gt;</code> / <code>1&gt;</code></td><td>Redirect stdout to file (overwrite).</td></tr>
<tr><td><code>&gt;&gt;</code></td><td>Redirect stdout to file (append).</td></tr>
<tr><td><code>2&gt;</code></td><td>Redirect stderr to file.</td></tr>
<tr><td><code>2&gt;&amp;1</code></td><td>Redirect stderr into stdout.</td></tr>
<tr><td><code>&lt;</code></td><td>Redirect file into stdin.</td></tr>
<tr><td><code>|</code></td><td>Pipe stdout of left command into stdin of right.</td></tr>
<tr><td><code>&lt;(cmd)</code> / <code>&gt;(cmd)</code></td><td>Process substitution (read/write command as <code>/dev/fd/N</code>).</td></tr>
<tr><td><code>2&gt; &gt;(c1) | c2</code></td><td>Split-pipe stderr to <code>c1</code>, stdout to <code>c2</code>.</td></tr>
</tbody>
</table>
</div>

## Chaining, Vars &amp; Globs {#chain}

<div class="table-wrap">
<table>
<thead><tr><th>Syntax</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td><code>;</code> · <code>&amp;&amp;</code> · <code>||</code></td><td>Always next · run next if exit 0 · run next if exit ≠ 0.</td></tr>
<tr><td><code>cmd &amp;</code></td><td>Start command in background.</td></tr>
<tr><td><code>$(cmd)</code></td><td>Command substitution (nestable; prefer over backticks).</td></tr>
<tr><td><code>$?</code> · <code>$1 $2</code> · <code>$VAR</code></td><td>Last exit code · script positional args · variable expansion.</td></tr>
<tr><td><code>*</code> · <code>?</code> · <code>[ab]</code> · <code>[!ab]</code></td><td>Any chars · 1 char · char set · negated char set.</td></tr>
<tr><td><code>.</code> · <code>..</code> · <code>~</code></td><td>Current dir · parent dir · home dir (leading only).</td></tr>
</tbody>
</table>
</div>

## Terminal, <code>screen</code> &amp; <code>tmux</code> Keys {#keys}

<div class="table-wrap">
<table>
<thead><tr><th>Shortcut</th><th>Where</th><th>Action</th></tr></thead>
<tbody>
<tr><td><code>↑</code> / <code>↓</code></td><td>Shell</td><td>Previous / next command in history.</td></tr>
<tr><td><code>TAB</code> / <code>TAB TAB</code></td><td>Shell</td><td>Autocomplete / list options (files &amp; commands).</td></tr>
<tr><td><code>Ctrl-C</code></td><td>Terminal</td><td>Interrupt (kill) foreground process.</td></tr>
<tr><td><code>Ctrl-Z</code></td><td>Terminal</td><td>Suspend foreground process (resume with <code>fg</code>/<code>bg</code>).</td></tr>
<tr><td><code>Ctrl-D</code></td><td>Terminal</td><td>EOF / exit current shell or multiplexer window.</td></tr>
<tr><td><code>Ctrl-A</code> + <code>d/c/n/p/0–9/"</code></td><td><code>screen</code></td><td>Detach, new, next, prev, jump, window menu.</td></tr>
<tr><td><code>Ctrl-B</code> + <code>d/c/n/p/0–9/w</code></td><td><code>tmux</code></td><td>Detach, new, next, prev, jump, window picker.</td></tr>
<tr><td><code>/</code> · <code>?</code> · <code>n</code> · <code>N</code> · <code>q</code></td><td><code>man</code></td><td>Search fwd/back, next/prev match, quit.</td></tr>
</tbody>
</table>
</div>
