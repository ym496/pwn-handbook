---
title: "10 · Untangling Users — Linux Luminarium"
---

<div class="doc-eyebrow">linux luminarium · module 10 <span class="tag tag-info">4 challenges</span></div>

# Untangling Users

<p class="lead">Switching users with <code>su</code>, password hashes in <code>/etc/shadow</code>, cracking leaks with John the Ripper, <code>sudo</code>, and pwn.college Privileged Mode.</p>

## Switching Users — <code>su</code> {#su}

<ul>
<li><code>su</code> (no args) — start a <code>root</code> shell (prompts for root password).</li>
<li><code>su zardus</code> — switch to user <code>zardus</code> (prompts for that user's password).</li>
<li><code>su</code> works because <code>/usr/bin/su</code> is a <strong>SUID root</strong> binary (<code>-rwsr-xr-x</code>).</li>
</ul>

## <code>/etc/passwd</code> vs. <code>/etc/shadow</code> &amp; Cracking {#shadow}

<ul>
<li>Passwords used to live in world-readable <code>/etc/passwd</code>; they moved to root-only <strong><code>/etc/shadow</code></strong>.</li>
<li>Colon-separated format: <code>username:hash:...</code>
<ul>
<li><code>*</code> or <code>!</code> → password login disabled.</li>
<li>Empty field → no password set!</li>
<li><code>$6$salt$hash</code> → one-way SHA-512 crypt hash.</li>
</ul>
</li>
<li>Crack leaked shadow files with <strong>John the Ripper</strong>: <code>john ./leaked-shadow</code> (and <code>john --show ./leaked-shadow</code> to re-display cracked passwords).</li>
</ul>

## <code>sudo</code> &amp; Privileged Mode {#sudo}

<ul>
<li><strong><code>sudo</code></strong> ("substitute user, do") runs a single command as <code>root</code> based on policies in <code>/etc/sudoers</code> — replacing shared root passwords on modern systems.</li>
<li>In pwn.college, <strong>Privileged Mode</strong> (closed lock icon; prompt ends in <code>~practice</code>) gives you <code>sudo</code> access for debugging with a <em>placeholder</em> flag that cannot be submitted.</li>
</ul>
