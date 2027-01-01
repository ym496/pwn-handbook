---
title: "12 · Chaining Commands — Linux Luminarium"
---

<div class="doc-eyebrow">linux luminarium · module 12 <span class="tag tag-info">12 challenges</span></div>

# Chaining Commands

<p class="lead">Command chaining (<code>;</code>, <code>&amp;&amp;</code>, <code>||</code>), bash scripts, redirecting script output, shebangs (<code>#!</code>), script arguments (<code>$1</code>, <code>$2</code>), conditionals (<code>if</code>/<code>elif</code>/<code>else</code>/<code>fi</code>), and reading scripts.</p>

## Chaining Operators {#chaining}

<div class="table-wrap">
<table>
<thead><tr><th>Operator</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td><code>cmd1 ; cmd2</code></td><td>Run <code>cmd1</code>, then unconditionally run <code>cmd2</code> (like pressing Enter).</td></tr>
<tr><td><code>cmd1 &amp;&amp; cmd2</code></td><td>Run <code>cmd2</code> <strong>only if</strong> <code>cmd1</code> succeeded (exit code <code>0</code>).</td></tr>
<tr><td><code>cmd1 || cmd2</code></td><td>Run <code>cmd2</code> <strong>only if</strong> <code>cmd1</code> failed (non-zero exit code).</td></tr>
</tbody>
</table>
</div>

## Shell Scripts &amp; Shebangs (<code>#!</code>) {#scripts}

<ul>
<li>Put commands in a file (conventionally <code>.sh</code>) and run with <code>bash script.sh</code> — you can redirect/pipe the whole script: <code>bash script.sh | /challenge/solve</code>.</li>
<li>To run directly (<code>./script.sh</code>), add execute permission (<code>chmod +x script.sh</code>) and a <strong>shebang</strong> on the <strong>very first line</strong> (no blank lines/spaces before <code>#!</code>!):
<ul>
<li><code>#!/bin/bash</code> (bash), <code>#!/bin/sh</code> (POSIX shell), <code>#!/usr/bin/python3</code> (Python).</li>
</ul>
</li>
<li><strong>Positional arguments inside scripts:</strong> <code>$1</code> = 1st arg, <code>$2</code> = 2nd arg, <code>$3</code> = 3rd arg, etc.</li>
<li><strong>Reading scripts:</strong> use <code>file</code> first to verify it's text (not a binary), then <code>cat</code> it.</li>
</ul>

## Conditionals (<code>if</code> / <code>elif</code> / <code>else</code> / <code>fi</code>) {#conditionals}

```bash [bash — strict spacing rules!]
#!/bin/bash
if [ "$1" == "pwn" ]
then
    echo "college"
elif [ "$1" == "hack" ]
then
    echo "the planet"
else
    echo "unknown"
fi
```

<p><strong>Gotchas:</strong> spaces are <strong>required</strong> after <code>if</code>, after <code>[</code>, and before <code>]</code>! End with <code>fi</code>. Run <code>help test</code> to see all test operators.</p>
