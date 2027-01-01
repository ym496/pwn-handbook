---
title: "11 · Perceiving Permissions — Linux Luminarium"
---

<div class="doc-eyebrow">linux luminarium · module 11 <span class="tag tag-info">8 challenges</span></div>

# Perceiving Permissions

<p class="lead">File ownership (<code>chown</code>, <code>chgrp</code>, <code>id</code>), decoding <code>ls -l</code> modes (<code>rwx</code>), modifying &amp; setting permissions with <code>chmod</code>, and the SUID bit (<code>u+s</code>).</p>

## Ownership &amp; Groups {#ownership}

<ul>
<li><code>ls -l /flag</code> → <code>-r-------- 1 root root ...</code> (type, 9 mode bits, owner user, owner group).</li>
<li><code>id</code> — shows your UID, GID, and all group memberships (e.g. <code>27(sudo)</code> in Privileged Mode).</li>
<li><code>chown user file</code> — change owning user (normally root-only).</li>
<li><code>chgrp group file</code> — change owning group (normally owner + member of target group, or root).</li>
</ul>

## Decoding <code>rwx</code> Mode Bits {#rwx}

<p>After the file type char (<code>-</code> file, <code>d</code> dir, <code>c</code> char device, <code>p</code> FIFO), 9 chars represent <strong>u</strong>ser · <strong>g</strong>roup · <strong>o</strong>ther:</p>
<div class="table-wrap">
<table>
<thead><tr><th>Bit</th><th>On a File</th><th>On a Directory</th></tr></thead>
<tbody>
<tr><td><code>r</code></td><td>Read contents</td><td>List filenames (<code>ls</code>)</td></tr>
<tr><td><code>w</code></td><td>Modify contents</td><td>Create / rename / <strong>delete</strong> files inside!</td></tr>
<tr><td><code>x</code></td><td>Execute as a program</td><td>Enter / traverse (<code>cd</code>, access paths inside)</td></tr>
</tbody>
</table>
</div>

## <code>chmod</code> Symbolic Modes {#chmod}

```bash [bash — add/remove (+/-), set (=), and chain (,)]
chmod u+r file                   # add read for owner
chmod o+x /challenge/run         # add execute for others
chmod go-rwx *                   # remove all for group & other
chmod u=rw,g=r,o=- file          # overwrite: u=rw-, g=r--, o=---
chmod a=r,u=rw file              # set all=r, then override u=rw
```

## The SUID Bit (<code>u+s</code>) {#suid}

<p>
When a program has the <strong>Set User ID (SUID)</strong> bit set (shown as <strong><code>s</code></strong> instead of <code>x</code>: <code>-rwsr-xr-x</code>), any user who runs it executes it <strong>with the file owner's privileges</strong> (e.g. <code>root</code> for <code>su</code>, <code>sudo</code>, and pwn.college challenges).
</p>

```bash [bash]
chmod u+s /challenge/getroot     # set SUID bit (handle with extreme care!)
```
