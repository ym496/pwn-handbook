---
title: "05 · File Globbing — Linux Luminarium"
---

<div class="doc-eyebrow">linux luminarium · module 05 <span class="tag tag-info">10 challenges</span></div>

# File Globbing

<p class="lead">Shell wildcard expansion (<code>*</code>, <code>?</code>, <code>[]</code>, negation) and safe Tab completion for files and commands.</p>

## Wildcard Patterns {#globs}

<div class="table-wrap">
<table>
<thead><tr><th>Glob</th><th>Matches</th><th>Example</th></tr></thead>
<tbody>
<tr><td><code>*</code></td><td>Zero or more characters (except <code>/</code> and leading <code>.</code>)</td><td><code>/ho*/*ck*</code> → <code>/home/hacker</code>, <code>*p*</code></td></tr>
<tr><td><code>?</code></td><td>Exactly <strong>one</strong> character</td><td><code>file_?</code> matches <code>file_a</code>, not <code>file_cc</code></td></tr>
<tr><td><code>[abc]</code></td><td>One character from the set</td><td><code>file_[ab]</code> → <code>file_a file_b</code></td></tr>
<tr><td><code>[!abc]</code> / <code>[^abc]</code></td><td>One character <strong>NOT</strong> in the set</td><td><code>file_[!ab]</code> → <code>file_c</code></td></tr>
</tbody>
</table>
</div>
<ul>
<li>If a glob matches <strong>zero files</strong>, bash leaves the literal glob text unchanged (by default).</li>
<li>Globs work across full paths (<code>/home/hacker/file_[ab]</code>) and multiple globs can appear in a single word (<code>/*fl*</code> → <code>/flag</code>).</li>
<li><strong>Gotcha with <code>!</code>:</strong> outside the first character inside <code>[]</code>, <code>!</code> triggers bash history expansion. <code>[^abc]</code> avoids that (though older POSIX shells only recognize <code>[!abc]</code>).</li>
</ul>

## Tab Completion {#tab}

<ul>
<li><strong>Safer than globs</strong> (especially before <code>rm</code>!): you see the exact expanded name before pressing Enter.</li>
<li>Single <code>TAB</code> expands until ambiguity; double <code>TAB</code> lists all matching options.</li>
<li>Works for <strong>both file paths and command names</strong> (e.g. <code>pwncollege&lt;TAB&gt;</code>).</li>
</ul>
