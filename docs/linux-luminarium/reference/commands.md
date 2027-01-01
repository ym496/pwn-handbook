---
title: "Linux Command Cheatsheet — Linux Luminarium"
---

<div class="doc-eyebrow">linux luminarium · quick reference</div>

# Linux Command Cheatsheet

<p class="lead">Every command and key flag across all 16 Linux Luminarium modules.</p>
<div class="filter-bar"><input class="filter-input" type="text" placeholder="Filter commands (e.g. grep, chmod, tr, screen, find)..." data-filter-table=".filterable tbody tr" /></div>
<div class="table-wrap">
<table class="filterable">
<thead><tr><th>Command</th><th>Key Flags / Usage</th><th>Purpose</th></tr></thead>
<tbody>
<tr><td><code>whoami</code></td><td><code>whoami</code></td><td>Print current username. (L01)</td></tr>
<tr><td><code>echo</code></td><td><code>echo text</code> / <code>echo $VAR</code> / <code>echo *</code></td><td>Builtin: print args, expand vars/globs. (L01, L07, L16)</td></tr>
<tr><td><code>cd</code></td><td><code>cd /path</code> / <code>cd</code> (home)</td><td>Builtin: change working directory. (L02)</td></tr>
<tr><td><code>cat</code></td><td><code>cat f1 [f2...]</code></td><td>Print/concatenate files (or echo stdin). (L03)</td></tr>
<tr><td><code>grep</code></td><td><code>grep str file</code> · <code>grep -v str</code></td><td>Filter matching lines (<code>-v</code> inverts). (L03, L06)</td></tr>
<tr><td><code>diff</code></td><td><code>diff f1 f2</code> · <code>diff &lt;(c1) &lt;(c2)</code></td><td>Line-by-line file/output diff. (L03, L06)</td></tr>
<tr><td><code>ls</code></td><td><code>ls -a</code> · <code>ls -l</code> · <code>ls -ld dir</code></td><td>List entries (<code>-a</code> dotfiles, <code>-l</code> perms). (L03, L11)</td></tr>
<tr><td><code>touch</code></td><td><code>touch file</code></td><td>Create empty file. (L03)</td></tr>
<tr><td><code>rm</code></td><td><code>rm file</code> · <code>rm -rf dir</code></td><td>Remove files/dirs (<code>-r</code> recursive, <code>-f</code> force). (L03, L16)</td></tr>
<tr><td><code>mv</code> / <code>cp</code></td><td><code>mv SRC DST</code> · <code>cp SRC DST</code></td><td>Move/rename or copy files. (L03)</td></tr>
<tr><td><code>mkdir</code></td><td><code>mkdir dir</code></td><td>Create directory. (L03)</td></tr>
<tr><td><code>find</code></td><td><code>find / -name flag</code></td><td>Recursively search filesystem. (L03)</td></tr>
<tr><td><code>ln</code></td><td><code>ln -s TARGET LINK</code></td><td>Create symbolic link. (L03, L15)</td></tr>
<tr><td><code>file</code></td><td><code>file path</code></td><td>Identify file type (text, ELF, symlink). (L03, L12)</td></tr>
<tr><td><code>man</code></td><td><code>man cmd</code> · <code>man -k kw</code> · <code>man man</code></td><td>Read/search manual pages (<code>/ ? n N q</code>). (L04)</td></tr>
<tr><td><code>help</code></td><td><code>help</code> · <code>help cd</code> · <code>help test</code></td><td>Docs for bash builtins. (L04, L12)</td></tr>
<tr><td><code>sed</code></td><td><code>sed "s/old/new/g"</code></td><td>Stream search-and-replace. (L06)</td></tr>
<tr><td><code>tee</code></td><td><code>cmd | tee f1 [f2]</code> · <code>tee &gt;(c2)</code></td><td>Duplicate stdin to stdout &amp; files/procs. (L06)</td></tr>
<tr><td><code>rev</code></td><td><code>echo hi | rev</code></td><td>Reverse characters on each line. (L06)</td></tr>
<tr><td><code>mkfifo</code></td><td><code>mkfifo my_pipe</code></td><td>Create persistent named pipe (FIFO). (L06)</td></tr>
<tr><td><code>export</code> / <code>env</code></td><td><code>export K=V</code> · <code>env</code></td><td>Expose var to children / list exported vars. (L07)</td></tr>
<tr><td><code>read</code></td><td><code>read -p "P: " V</code> · <code>read V &lt; file</code></td><td>Builtin: read line from stdin/file into var. (L07, L16)</td></tr>
<tr><td><code>tr</code></td><td><code>tr abc xyz</code> · <code>tr -d "\n"</code></td><td>Translate or delete characters. (L08)</td></tr>
<tr><td><code>head</code></td><td><code>head -n N</code></td><td>Keep first N lines (default 10). (L08)</td></tr>
<tr><td><code>cut</code></td><td><code>cut -d " " -f 2</code></td><td>Extract delimited column (1-indexed). (L08)</td></tr>
<tr><td><code>sort</code></td><td><code>sort [-r -n -u -R]</code></td><td>Sort lines (reverse, numeric, unique, random). (L08)</td></tr>
<tr><td><code>ps</code></td><td><code>ps -ef</code> · <code>ps aux</code> · <code>ww</code> · <code>-o</code></td><td>List processes (<code>ww</code> avoids truncation). (L09)</td></tr>
<tr><td><code>kill</code></td><td><code>kill PID</code></td><td>Send default termination signal. (L09)</td></tr>
<tr><td><code>fg</code> / <code>bg</code></td><td><code>fg</code> · <code>bg</code></td><td>Resume job in foreground or background. (L09)</td></tr>
<tr><td><code>su</code> / <code>sudo</code></td><td><code>su [user]</code> · <code>sudo cmd</code></td><td>Switch user or run command as root. (L10)</td></tr>
<tr><td><code>john</code></td><td><code>john shadow</code> · <code>john --show</code></td><td>Crack password hashes. (L10)</td></tr>
<tr><td><code>id</code></td><td><code>id</code></td><td>Show UID, GID &amp; group memberships. (L11)</td></tr>
<tr><td><code>chown</code> / <code>chgrp</code></td><td><code>chown user f</code> · <code>chgrp grp f</code></td><td>Change file owner / group. (L11)</td></tr>
<tr><td><code>chmod</code></td><td><code>chmod u+s f</code> · <code>u=rw,g=r,o=-</code> · <code>+t</code></td><td>Change perms, SUID, sticky bit. (L11, L15)</td></tr>
<tr><td><code>screen</code></td><td><code>-ls</code> · <code>-r [name]</code></td><td>Terminal multiplexer (prefix <code>Ctrl-A</code>). (L13)</td></tr>
<tr><td><code>tmux</code></td><td><code>ls</code> · <code>attach</code> (<code>a</code>)</td><td>Terminal multiplexer (prefix <code>Ctrl-B</code>). (L13)</td></tr>
<tr><td><code>which</code></td><td><code>which cmd</code></td><td>Show which file in <code>$PATH</code> runs. (L14)</td></tr>
<tr><td><code>yes</code></td><td><code>yes | head</code></td><td>Repeatedly output <code>y</code> forever. (L16)</td></tr>
</tbody>
</table>
</div>
