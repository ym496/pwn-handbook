---
title: "09 · Processes and Jobs — Linux Luminarium"
---

<div class="doc-eyebrow">linux luminarium · module 09 <span class="tag tag-info">10 challenges</span></div>

# Processes and Jobs

<p class="lead">Listing processes (<code>ps</code>), killing them (<code>kill</code>), job control (<code>Ctrl-C</code>, <code>Ctrl-Z</code>, <code>fg</code>, <code>bg</code>, <code>&amp;</code>), process state flags, and exit codes (<code>$?</code>).</p>

## Listing &amp; Killing Processes {#ps}

```bash [bash — ps & kill]
ps -ef        # standard syntax: every process, full format (includes PPID!)
ps aux        # BSD syntax: all users, no-tty, %CPU & %MEM
ps -efww      # add ww to disable line truncation (also: ps auxww)
ps -o user,pid,stat,cmd   # custom columns

kill <PID>    # ask process to terminate cleanly (default SIGTERM)
```

<p><strong>Buffered pipes note:</strong> after killing a noisy writer feeding a FIFO, a few leftover lines may still drain out of the kernel buffer before stopping.</p>

## Foreground, Background &amp; Job Control {#jobs}

<div class="table-wrap">
<table>
<thead><tr><th>Key / Command</th><th>Effect</th></tr></thead>
<tbody>
<tr><td><code>Ctrl-C</code></td><td>Interrupt (kill) the foreground process.</td></tr>
<tr><td><code>Ctrl-Z</code></td><td>Suspend (pause) the foreground process and return your prompt.</td></tr>
<tr><td><code>fg</code></td><td>Resume a suspended or backgrounded job in the <strong>foreground</strong>.</td></tr>
<tr><td><code>bg</code></td><td>Resume a suspended job running in the <strong>background</strong>.</td></tr>
<tr><td><code>cmd &amp;</code></td><td>Launch <code>cmd</code> directly in the background (not suspended).</td></tr>
</tbody>
</table>
</div>

### Reading <code>STAT</code> in <code>ps</code>

<ul>
<li><strong><code>T</code></strong> — stopped / suspended (after <code>Ctrl-Z</code>).</li>
<li><strong><code>S</code></strong> — sleeping (waiting for input or timer; normal for <code>bash</code> or running <code>sleep</code>).</li>
<li><strong><code>R</code></strong> — actively running on CPU.</li>
<li><strong><code>+</code></strong> — in the foreground process group (absent when backgrounded).</li>
</ul>

## Process Exit Codes (<code>$?</code>) {#exit-codes}

<p>Every command exits with an integer code stored in <strong><code>$?</code></strong> (<code>0</code> = success, non-zero = failure or specific status). Read it immediately after running a command with <code>echo $?</code> (before another command overwrites it!).</p>
