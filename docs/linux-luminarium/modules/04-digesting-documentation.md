---
title: "04 · Digesting Documentation — Linux Luminarium"
---

<div class="doc-eyebrow">linux luminarium · module 04 <span class="tag tag-info">7 challenges</span></div>

# Digesting Documentation

<p class="lead">Reading flags/options, navigating and searching <code>man</code> pages, finding hidden manuals via <code>man man</code>, <code>--help</code>, and <code>help</code> for shell builtins.</p>

## Option Styles {#args}

<ul>
<li>Standalone flags: <code>ls -a</code>, <code>cmd --giveflag</code></li>
<li>Options that take their own argument: <code>find -name foo</code>, <code>cmd --printfile /etc/hostname</code></li>
</ul>

## <code>man</code> Pages {#man}

<p>Pass the <strong>entry name</strong>, never a file path (<code>man yes</code>, <em>not</em> <code>man /usr/bin/yes</code>). Stored in <code>/usr/share/man</code>.</p>
<ul>
<li>Key sections: <strong>NAME</strong>, <strong>SYNOPSIS</strong> (<code>[optional]</code>, <code>MANDATORY</code>, <code>MULTI...</code>), <strong>DESCRIPTION</strong>, <strong>SEE ALSO</strong>.</li>
<li>Navigation keys inside <code>man</code>: arrow keys, <code>PgUp</code>/<code>PgDn</code>, <strong><code>q</code></strong> to quit.</li>
<li>Searching inside <code>man</code>: <strong><code>/pattern</code></strong> (search forward), <strong><code>?pattern</code></strong> (search backward), <strong><code>n</code></strong> (next match), <strong><code>N</code></strong> (previous match).</li>
<li>Searching the manpage database itself: read <code>man man</code> — e.g. <strong><code>man -k keyword</code></strong> (or <code>apropos</code>) finds pages by description even if you don't know the name!</li>
</ul>

## <code>--help</code> vs. Shell Builtins (<code>help</code>) {#help}

<ul>
<li>External programs without man pages usually support <code>--help</code> (or <code>-h</code>, rarely <code>-?</code>).</li>
<li><strong>Shell builtins</strong> (like <code>cd</code>, <code>echo</code>, <code>read</code>, <code>export</code>, <code>test</code>) run inside bash itself, not as separate binaries. Use <strong><code>help</code></strong> to list all builtins, or <strong><code>help cd</code></strong> for docs on one builtin.</li>
</ul>
