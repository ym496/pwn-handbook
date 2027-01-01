---
title: "Plain-English Glossary — Linux Luminarium"
---

<div class="doc-eyebrow">linux luminarium · quick reference</div>

# Plain-English Glossary

<p class="lead">Concise reminders for key Linux terms covered across Linux Luminarium.</p>
<div class="filter-bar"><input class="filter-input" type="text" placeholder="Filter terms..." data-filter-table=".filterable tbody tr" /></div>
<div class="table-wrap">
<table class="filterable">
<thead><tr><th>Term</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td><strong>Builtin</strong></td><td>A command handled internally inside bash (<code>cd</code>, <code>read</code>, <code>echo</code>, <code>export</code>, <code>help</code>) — works even without <code>$PATH</code> or binaries on disk.</td></tr>
<tr><td><strong><code>cwd</code></strong></td><td>Current working directory — the folder your shell/process is currently in; base for relative paths.</td></tr>
<tr><td><strong>Exit Code</strong></td><td>Integer returned when a command ends (<code>0</code> = success, non-zero = error); stored in <code>$?</code>.</td></tr>
<tr><td><strong>File Descriptor (FD)</strong></td><td>Number identifying an open I/O stream (<code>0</code>=stdin, <code>1</code>=stdout, <code>2</code>=stderr).</td></tr>
<tr><td><strong>FIFO (Named Pipe)</strong></td><td>Persistent pipe file created with <code>mkfifo</code> (<code>p</code> in <code>ls -l</code>). Passes bytes in memory and blocks until both reader and writer connect.</td></tr>
<tr><td><strong>Fork Bomb</strong></td><td>A process/script that spawns copies of itself exponentially until the kernel process table fills up.</td></tr>
<tr><td><strong>Glob</strong></td><td>Wildcard pattern (<code>*</code>, <code>?</code>, <code>[]</code>) expanded by bash into matching filenames before launching the command.</td></tr>
<tr><td><strong>Hard / Soft Link</strong></td><td>Hard link = second name for the same file data. Soft (symbolic) link (<code>ln -s</code>) = file storing the path to another file.</td></tr>
<tr><td><strong><code>PATH</code></strong></td><td>Colon-separated list of directories searched in order for bare command names.</td></tr>
<tr><td><strong>PID / PPID</strong></td><td>Process ID / Parent Process ID — unique integer identifying each running process (and who spawned it).</td></tr>
<tr><td><strong>Process Substitution</strong></td><td><code>&lt;(cmd)</code> / <code>&gt;(cmd)</code> — bash hooks a command's stdout/stdin to a temporary <code>/dev/fd/N</code> pipe path.</td></tr>
<tr><td><strong>Shebang (<code>#!</code>)</strong></td><td>First line of a script telling the Linux kernel which interpreter to run it with (e.g. <code>#!/bin/bash</code>).</td></tr>
<tr><td><strong>Sticky Bit (<code>+t</code>)</strong></td><td>Directory permission (shown as <code>t</code>, e.g. <code>/tmp</code>) letting only file owners delete/rename their own files in a shared writable directory.</td></tr>
<tr><td><strong>SUID Bit (<code>u+s</code>)</strong></td><td>Executable permission (shown as <code>s</code>) causing a program to run with the file <em>owner's</em> privileges (e.g. <code>root</code>).</td></tr>
<tr><td><strong>Truncation vs. Append</strong></td><td><code>&gt;</code> erases existing file contents first; <code>&gt;&gt;</code> adds new data onto the end.</td></tr>
</tbody>
</table>
</div>
