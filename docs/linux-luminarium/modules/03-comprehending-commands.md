---
title: "03 · Comprehending Commands — Linux Luminarium"
---

<div class="doc-eyebrow">linux luminarium · module 03 <span class="tag tag-info">15 challenges</span></div>

# Comprehending Commands

<p class="lead">Every everyday file, search, comparison, directory, and link command in Linux.</p>

## Core File &amp; Directory Commands {#core-cmds}

<div class="table-wrap">
<table>
<thead><tr><th>Command</th><th>What It Does</th><th>Key Notes</th></tr></thead>
<tbody>
<tr><td><code>cat f1 [f2 ...]</code></td><td>Concatenate &amp; print files.</td><td>With no args, echoes stdin back to stdout.</td></tr>
<tr><td><code>grep TEXT file</code></td><td>Print lines containing <code>TEXT</code>.</td><td>Essential for huge files (flags start with <code>pwn.college</code>).</td></tr>
<tr><td><code>diff file1 file2</code></td><td>Compare two files line by line.</td><td><code>2c2</code> changed, <code>1a2</code> added; <code>&lt;</code> = file1, <code>&gt;</code> = file2.</td></tr>
<tr><td><code>ls [dir]</code></td><td>List directory entries.</td><td><code>ls -a</code> reveals hidden dotfiles (names starting with <code>.</code>).</td></tr>
<tr><td><code>touch file</code></td><td>Create an empty file (or update mtime).</td><td>Can take multiple filenames or paths.</td></tr>
<tr><td><code>rm file</code></td><td>Delete a file.</td><td>(Flags <code>-r</code>, <code>-f</code> appear in Module 16.)</td></tr>
<tr><td><code>mv SRC DST</code></td><td>Move or rename a file/directory.</td><td>Original path no longer exists.</td></tr>
<tr><td><code>cp SRC DST</code></td><td>Copy a file, keeping original.</td><td>If <code>DST</code> is a directory, copies inside using <code>SRC</code>'s name.</td></tr>
<tr><td><code>mkdir dir</code></td><td>Create a new directory.</td><td><code>mkdir /tmp/pwn</code></td></tr>
<tr><td><code>find [path] -name NAME</code></td><td>Recursively search filesystem.</td><td>Defaults to <code>.</code>; ignore Permission Denied errors when searching <code>/</code>.</td></tr>
<tr><td><code>file path</code></td><td>Identify what type of file <code>path</code> is.</td><td>Distinguishes ASCII text, symlinks, ELF binaries, etc.</td></tr>
</tbody>
</table>
</div>

## Hard Links vs. Symbolic (Soft) Links — <code>ln -s</code> {#links}

<div class="split">
<div>

#### Hard Link

<p style="font-size:0.87rem; color:var(--text-secondary); margin:0;">A second name pointing directly to the <em>same underlying file data</em> (like "Apt 2" and "Unit 2"). Simpler conceptually, but has edge-case gotchas.</p>
</div>
<div>

#### Symbolic / Soft Link (most common)

<p style="font-size:0.87rem; color:var(--text-secondary); margin:0;">A tiny special file storing the <em>path</em> to another file (like mail forwarding). Linux transparently follows it on open.</p>
</div>
</div>

```bash [bash — creating & inspecting symlinks]
# Syntax: ln -s TARGET LINK_NAME   (remove existing LINK_NAME first!)
ln -s /flag /home/hacker/not-the-flag
file /home/hacker/not-the-flag
# → /home/hacker/not-the-flag: symbolic link to /flag
```
