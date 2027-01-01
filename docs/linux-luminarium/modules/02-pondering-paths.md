---
title: "02 · Pondering Paths — Linux Luminarium"
---

<div class="doc-eyebrow">linux luminarium · module 02 <span class="tag tag-info">8 challenges</span></div>

# Pondering Paths

<p class="lead">The root directory <code>/</code>, absolute vs. relative paths, <code>cd</code>, <code>.</code> and <code>..</code>, why naked <code>run</code> fails in the current directory, and <code>~</code> home expansion.</p>

## Absolute vs. Relative Paths {#abs-rel}

<ul>
<li><strong>Absolute path</strong> — starts with <code>/</code> (the root directory), e.g. <code>/pwn</code> or <code>/challenge/run</code>. Always refers to the same file regardless of your current directory.</li>
<li><strong>Relative path</strong> — does <em>not</em> start with <code>/</code>; interpreted relative to your <strong>current working directory (<code>cwd</code>)</strong>.</li>
<li>Every process tracks its own <code>cwd</code>; change your shell's <code>cwd</code> with <code>cd /path</code>.</li>
</ul>

## Special Entries: <code>.</code> and <code>..</code> {#dots}

<ul>
<li><strong><code>.</code></strong> = the current directory itself (<code>/challenge</code>, <code>/challenge/.</code>, and <code>/challenge/././</code> are identical).</li>
<li><strong><code>..</code></strong> = the parent directory one level up (from <code>/tmp/a/b/c</code>, <code>../my_file</code> reaches <code>/tmp/a/b/my_file</code>).</li>
<li><strong>Safety rule:</strong> Linux does <em>not</em> search <code>cwd</code> for bare command names. Inside <code>/challenge</code>, typing <code>run</code> gives <code>command not found</code> — you must type <strong><code>./run</code></strong> explicitly! (This prevents accidentally executing rogue programs named like <code>ls</code>.)</li>
</ul>

## Home Directory &amp; <code>~</code> Expansion {#home}

<ul>
<li>Your home directory is typically <code>/home/&lt;username&gt;</code> (<code>/home/hacker</code> in dojos).</li>
<li><code>~</code> expands to the <strong>absolute path</strong> of your home directory — <strong>only when leading</strong> (<code>~/~</code> becomes <code>/home/hacker/~</code>, not nested!).</li>
<li><code>cd</code> with no arguments jumps straight to your home directory.</li>
<li>In the default prompt <code>hacker@dojo:~$</code>, the segment before <code>$</code> displays your current working directory.</li>
</ul>
