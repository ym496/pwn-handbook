---
title: "08 · Data Manipulation — Linux Luminarium"
---

<div class="doc-eyebrow">linux luminarium · module 08 <span class="tag tag-info">6 challenges</span></div>

# Data Manipulation

<p class="lead">Unix-philosophy stream filters: <code>tr</code> (translate/delete), <code>head</code>, <code>cut</code>, and <code>sort</code> — plus other classic tools to keep on your radar.</p>

## Core Filters {#tools}

```bash [bash — tr, head, cut, sort]
# tr: translate character-by-character (stdin → stdout)
echo PWM.COLLAGE | tr MA NE              # → PWN.COLLEGE
/challenge/run | tr 'a-zA-Z' 'A-Za-z'    # swap case

# tr -d: delete characters (including newlines — quote "\n"!)
/challenge/run | tr -d '^%'
/challenge/run | tr -d "\n"              # join lines into one (escape \\ for literal \)

# head: keep first N lines (default: 10)
/challenge/pwn | head -n 7 | /challenge/college

# cut: extract column(s) by delimiter (-d) and field number (-f, 1-indexed)
/challenge/run | cut -d " " -f 2 | tr -d "\n"

# sort: sort lines alphabetically
sort /challenge/flags.txt
```

## Common <code>sort</code> Flags {#sort-flags}

<ul>
<li><code>-r</code> — reverse order (Z → A)</li>
<li><code>-n</code> — numeric sort (so <code>10</code> comes after <code>2</code>)</li>
<li><code>-u</code> — unique lines only (remove duplicates)</li>
<li><code>-R</code> — random shuffle order</li>
</ul>

## Other Filters Worth Knowing Later {#more}

<p style="color:var(--text-secondary);">
<code>awk</code> (column/script processing), <code>less</code> / <code>more</code> (pagers), <code>paste</code> (merge lines across files), <code>sed</code> (stream editing), <code>tail</code> (last N lines, inverse of <code>head</code>), <code>uniq</code> (dedupe adjacent lines).
</p>
