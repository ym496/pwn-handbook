---
title: "06 · Practicing Piping — Linux Luminarium"
---

<div class="doc-eyebrow">linux luminarium · module 06 <span class="tag tag-info">15 challenges</span></div>

# Practicing Piping

<p class="lead">File descriptors, stdout/stderr/stdin redirection, pipes, <code>grep -v</code>, <code>sed</code>, <code>tee</code>, process substitution (<code>&lt;()</code> / <code>&gt;()</code>), split-piping, and persistent named pipes (FIFOs).</p>

## 1. File Descriptors &amp; Redirection {#fds-redir}

<p>Every process starts with three FDs: <strong><code>0</code></strong> = stdin, <strong><code>1</code></strong> = stdout, <strong><code>2</code></strong> = stderr. Bare <code>&gt;</code> is shorthand for <code>1&gt;</code>.</p>
<div class="table-wrap">
<table>
<thead><tr><th>Syntax</th><th>Effect</th></tr></thead>
<tbody>
<tr><td><code>cmd &gt; file</code></td><td>Redirect stdout to <code>file</code> (<strong>overwrites/truncates!</strong>).</td></tr>
<tr><td><code>cmd &gt;&gt; file</code></td><td><strong>Append</strong> stdout to <code>file</code> (preserves existing content).</td></tr>
<tr><td><code>cmd 2&gt; err.log</code></td><td>Redirect stderr (FD 2) to <code>err.log</code>.</td></tr>
<tr><td><code>cmd &gt; out 2&gt; err</code></td><td>Redirect stdout and stderr to separate files.</td></tr>
<tr><td><code>cmd &lt; input</code></td><td>Redirect <code>input</code> file into stdin (FD 0).</td></tr>
<tr><td><code>cmd 2&gt;&amp;1 | next</code></td><td>Merge stderr into stdout, then pipe both into <code>next</code>!</td></tr>
</tbody>
</table>
</div>

## 2. Pipes, Filtering &amp; <code>tee</code> {#piping}

```bash [bash — essential pipe patterns]
# Live grep (no temp file)
/challenge/run | grep pwn.college

# Invert match: show lines NOT containing DECOY
/challenge/run | grep -v DECOY

# Global find/replace inside every line with sed
/challenge/run | sed "s/FAKEFLAG//g"

# Duplicate stream to file(s) AND keep passing downstream (T-splitter!)
/challenge/pwn | tee debug.txt | /challenge/college
```

<p>Note: <code>|</code> only pipes <strong>stdout (FD 1)</strong> — there is no <code>2|</code> operator! Always use <code>2&gt;&amp;1 |</code> to pipe stderr.</p>

## 3. Process Substitution — <code>&lt;()</code> and <code>&gt;()</code> {#proc-sub}

<p>
Bash exposes a command's output or input as a temporary named pipe path like <code>/dev/fd/63</code>:
</p>

```bash [bash — input & output process substitution + split-piping]
# Compare outputs of two commands without saving files
diff <(/challenge/print_decoys) <(/challenge/print_decoys_and_flag)

# Write one command's output to TWO commands via tee + >()
/challenge/hack | tee >(/challenge/the) | /challenge/planet

# Split-pipe: stderr → /challenge/the, stdout → /challenge/planet
/challenge/hack 2> >(/challenge/the) | /challenge/planet
# Bonus (no | at all):
/challenge/hack 2> >(/challenge/the) > >(/challenge/planet)
```

## 4. Named Pipes (FIFOs) — <code>mkfifo</code> {#fifo}

<p>
A <strong>FIFO</strong> (First In, First Out) is a persistent named pipe sitting on the filesystem (shows <code>p</code> instead of <code>-</code> in <code>ls -l</code>, e.g. <code>prw-r--r--</code>).
</p>
<ul>
<li>Create with <code>mkfifo /tmp/flag_fifo</code>.</li>
<li>Passes data directly in memory (zero disk storage); data disappears once read.</li>
<li><strong>Blocking synchronization:</strong> opening the write side blocks until a reader opens the read side (and vice versa) — run writer and reader in two separate terminals!</li>
</ul>
