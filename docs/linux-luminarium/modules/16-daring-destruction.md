---
title: "16 · Daring Destruction — Linux Luminarium"
---

<div class="doc-eyebrow">linux luminarium · module 16 <span class="tag tag-info">5 challenges</span></div>

# Daring Destruction

<p class="lead">Understanding fork bombs, disk-space exhaustion (<code>yes</code>), <code>rm -rf /</code>, and surviving inside a wiped system using pure bash builtins.</p>

## Three Ways Systems Break {#hazards}

<ul>
<li><strong>Fork Bomb:</strong> an executable script that launches two background copies of itself (<code>./bomb &amp; ./bomb &amp;</code>), exponentially exhausting the kernel process table until no new process can start.</li>
<li><strong>Disk-Space Exhaustion:</strong> <strong><code>yes</code></strong> prints <code>y</code> endlessly (normally piped to auto-answer prompts). Redirecting <code>yes &gt; ~/junk</code> fills the home directory — the #1 cause of weird pwn.college container failures! Clean up with <code>rm ~/junk</code>.</li>
<li><strong><code>rm -rf /</code>:</strong> <code>-r</code> (recursive: directories &amp; contents) + <code>-f</code> (force: ignore errors/prompts). Wipes external binaries like <code>ls</code> and <code>cat</code>.</li>
</ul>

## Living Without <code>ls</code> or <code>cat</code> (Pure Bash Builtins) {#survive}

<p>Even if the entire filesystem's binaries are gone, an already-running bash shell still has its builtins:</p>

```bash [bash — replace ls and cat using builtins only]
# Replace ls:
echo *              # glob expands every filename in current directory
# (or double-TAB!)

# Replace cat:
read FLAG < /flag
echo $FLAG
```
