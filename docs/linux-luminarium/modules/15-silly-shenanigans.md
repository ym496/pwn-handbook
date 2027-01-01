---
title: "15 · Silly Shenanigans — Linux Luminarium"
---

<div class="doc-eyebrow">linux luminarium · module 15 <span class="tag tag-info">6 challenges</span></div>

# Silly Shenanigans

<p class="lead">Six classic multi-user Linux security mistakes you'll see again in real life and future belt dojos: <code>.bashrc</code> backdoors, input sniffing, world-writable directories, symlink attacks, sticky bit, <code>ps</code> arg leaks, and world-readable configs.</p>

## The 6 Multi-User Security Lessons {#attacks}

<div class="table-wrap">
<table>
<thead><tr><th>#</th><th>Mistake / Attack</th><th>Why It Works &amp; How to Defend</th></tr></thead>
<tbody>
<tr>
<td>1</td>
<td><strong>Writable <code>~/.bashrc</code></strong></td>
<td>Bash executes <code>~/.bashrc</code> on every shell startup — appending commands gives persistence / code execution as that user.</td>
</tr>
<tr>
<td>2</td>
<td><strong>Sniffing Input via <code>PATH</code> Hijack</strong></td>
<td>Combine writable <code>.bashrc</code> + <code>PATH</code> prepend with a fake executable script (e.g. fake <code>flag_checker</code>) that prints the expected prompt and echoes/logs stdin!</td>
</tr>
<tr>
<td>3</td>
<td><strong>World-Writable Directory (<code>chmod a+w</code>)</strong></td>
<td>Write permission on a <strong>directory</strong> lets anyone <strong>delete and replace</strong> files inside it — even files owned by someone else with read-only permissions!</td>
</tr>
<tr>
<td>4</td>
<td><strong>Symlink Attack &amp; Sticky Bit</strong></td>
<td>In a shared writable dir without the sticky bit, replace <code>evil-commands.txt</code> with a symlink (<code>ln -s /home/zardus/.bashrc ...</code>). When the victim appends to it, they poison their own <code>.bashrc</code>! Fix: <strong>sticky bit (<code>chmod +t dir</code>)</strong> — shown as <code>t</code> in <code>drwxrwxrwt</code> (like <code>/tmp</code>), allowing only file owners to delete/rename.</td>
</tr>
<tr>
<td>5</td>
<td><strong>Secrets in Process Arguments</strong></td>
<td><code>ps aux</code> / <code>ps -ef</code> are visible to other users on the same machine — never pass passwords or secrets as CLI arguments!</td>
</tr>
<tr>
<td>6</td>
<td><strong>World-Readable Configs</strong></td>
<td><code>~/.bashrc</code> is often world-readable (<code>-rw-r--r--</code>) by default! Storing API keys or secrets there leaks them to any local user.</td>
</tr>
</tbody>
</table>
</div>
