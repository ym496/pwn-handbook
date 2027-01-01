---
title: "13 · Terminal Multiplexing — Linux Luminarium"
---

<div class="doc-eyebrow">linux luminarium · module 13 <span class="tag tag-info">6 challenges</span></div>

# Terminal Multiplexing

<p class="lead">Persistent virtual terminal sessions and multi-window workflows using <code>screen</code> (<code>Ctrl-A</code>) and <code>tmux</code> (<code>Ctrl-B</code>).</p>

## <code>screen</code> vs. <code>tmux</code> Side by Side {#compare}

<div class="table-wrap">
<table>
<thead><tr><th>Action</th><th><code>screen</code> (prefix: <code>Ctrl-A</code>)</th><th><code>tmux</code> (prefix: <code>Ctrl-B</code>)</th></tr></thead>
<tbody>
<tr><td>Launch new session</td><td><code>screen</code></td><td><code>tmux</code></td></tr>
<tr><td>Detach (keep running)</td><td><code>Ctrl-A d</code></td><td><code>Ctrl-B d</code></td></tr>
<tr><td>List sessions</td><td><code>screen -ls</code></td><td><code>tmux ls</code></td></tr>
<tr><td>Reattach (default / named)</td><td><code>screen -r</code> · <code>screen -r name</code></td><td><code>tmux attach</code> (<code>tmux a</code>)</td></tr>
<tr><td>New window</td><td><code>Ctrl-A c</code></td><td><code>Ctrl-B c</code></td></tr>
<tr><td>Next / previous window</td><td><code>Ctrl-A n</code> / <code>Ctrl-A p</code></td><td><code>Ctrl-B n</code> / <code>Ctrl-B p</code></td></tr>
<tr><td>Jump to window 0–9</td><td><code>Ctrl-A 0</code>..<code>9</code></td><td><code>Ctrl-B 0</code>..<code>9</code></td></tr>
<tr><td>Window picker menu</td><td><code>Ctrl-A "</code></td><td><code>Ctrl-B w</code></td></tr>
<tr><td>Close current window/exit</td><td><code>exit</code> or <code>Ctrl-D</code></td><td><code>exit</code> or <code>Ctrl-D</code></td></tr>
</tbody>
</table>
</div>
<p>Press the prefix keys together, <strong>release both</strong>, then press the second key (e.g. hold <code>Ctrl</code>+<code>A</code>, release, press <code>d</code>). In <code>tmux</code>, the <code>*</code> in the status bar marks your active window.</p>
