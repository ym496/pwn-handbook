---
title: "01 · Hello Hackers — Linux Luminarium"
---

<div class="doc-eyebrow">linux luminarium · module 01 <span class="tag tag-info">3 challenges</span></div>

# Hello Hackers

<p class="lead">Invoking commands, case sensitivity, passing arguments, and navigating shell command history.</p>

## Commands &amp; Arguments {#commands}

<ul>
<li><strong>First word</strong> = command; <strong>remaining space-separated words</strong> = arguments.</li>
<li>Linux commands and arguments are <strong>case-sensitive</strong> (<code>hello</code> ≠ <code>HELLO</code>).</li>
<li>When a command finishes, the shell prints the prompt again, ready for the next line.</li>
</ul>

```bash [bash]
whoami                 # prints current username (e.g. hacker)
echo Hello Hackers!    # prints all arguments separated by spaces
```

## Command History {#history}

<ul>
<li>Bash saves every command you run in history.</li>
<li>Use <strong><code>↑</code> / <code>↓</code> arrow keys</strong> to scroll through previously executed commands without retyping them.</li>
</ul>
