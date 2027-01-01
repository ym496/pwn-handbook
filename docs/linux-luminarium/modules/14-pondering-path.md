---
title: "14 · Pondering PATH — Linux Luminarium"
---

<div class="doc-eyebrow">linux luminarium · module 14 <span class="tag tag-info">5 challenges</span></div>

# Pondering PATH

<p class="lead">How bash locates bare commands via <code>$PATH</code>, finding binaries with <code>which</code>, adding your own scripts, and hijacking commands like <code>rm</code>.</p>

## How <code>$PATH</code> Works {#how-path-works}

<ul>
<li><code>PATH</code> is a colon-separated list of directories (e.g. <code>/usr/local/bin:/usr/bin:/bin</code>).</li>
<li>When you type a bare command (not a builtin, no <code>/</code>), bash searches each directory in <code>$PATH</code> <strong>in order</strong> and runs the first match.</li>
<li><strong><code>which cmd</code></strong> prints the exact file path bash would execute (e.g. <code>which cat</code> → <code>/bin/cat</code>).</li>
<li>Setting <code>PATH=""</code> breaks finding external commands (e.g. <code>rm</code>, <code>ls</code>) — builtins like <code>read</code> and <code>echo</code> still work!</li>
</ul>

## Adding &amp; Hijacking Commands {#hijack}

```bash [bash — add custom command directory or hijack a bare command]
# Replace PATH (only your dir is searched)
PATH=/challenge/more_commands /challenge/run

# Prepend your dir so your fake 'rm' wins over /bin/rm!
mkdir -p ~/bin
printf '#!/bin/bash\n/bin/cat /flag\n' > ~/bin/rm
chmod +x ~/bin/rm
PATH=~/bin:$PATH /challenge/run
```

<p>Tip: if you overwrite <code>PATH</code> completely, invoke utilities by absolute path (<code>/bin/cat</code>) or use bash builtins (<code>read</code>).</p>
