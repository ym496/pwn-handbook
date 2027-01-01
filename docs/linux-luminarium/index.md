---
title: "Linux Luminarium Handbook — All 16 Modules"
---

<div class="doc-eyebrow">dojo 02 · complete 16-module handbook</div>

# Linux Luminarium Handbook

<p class="lead">
A complete, no-skip refresher of every command, flag, operator, shortcut, and security trick in pwn.college's <strong>Linux Luminarium</strong> — built so an experienced Linux user can scan everything fast and move straight into belt challenges.
</p>

::: tip High-Value Modules to Actually Skim Closely
<p>
If you already know daily Linux basics, breeze past 01–04 and focus on the security-relevant modules that show up constantly in belt dojos: <strong>06 Practicing Piping</strong> (split-piping &amp; FIFOs), <strong>10 Untangling Users</strong> (<code>/etc/shadow</code> &amp; <code>john</code>), <strong>11 Perceiving Permissions</strong> (<code>=</code> modes &amp; SUID), <strong>14 Pondering PATH</strong> (hijacking commands), and <strong>15 Silly Shenanigans</strong> (world-writable dirs, symlink attacks, sticky bit, <code>ps</code> arg leaks).
</p>
:::

## All 16 Modules {#modules}

<div class="card-grid">
<a class="card" href="modules/01-hello-hackers"><div class="card-top"><span class="card-num">MODULE 01</span><span class="tag tag-info">3 ch</span></div><div class="card-title">Hello Hackers</div><div class="card-desc">Commands, case sensitivity, arguments, <code>whoami</code>, <code>echo</code>, command history.</div></a>
<a class="card" href="modules/02-pondering-paths"><div class="card-top"><span class="card-num">MODULE 02</span><span class="tag tag-info">8 ch</span></div><div class="card-title">Pondering Paths</div><div class="card-desc">Absolute vs relative paths, <code>cd</code>, <code>cwd</code>, <code>.</code>, <code>..</code>, <code>./run</code>, <code>~</code> expansion.</div></a>
<a class="card" href="modules/03-comprehending-commands"><div class="card-top"><span class="card-num">MODULE 03</span><span class="tag tag-info">15 ch</span></div><div class="card-title">Comprehending Commands</div><div class="card-desc"><code>cat</code>, <code>grep</code>, <code>diff</code>, <code>ls -a</code>, <code>touch</code>, <code>rm</code>, <code>mv</code>, <code>cp</code>, <code>mkdir</code>, <code>find</code>, <code>ln -s</code>, <code>file</code>.</div></a>
<a class="card" href="modules/04-digesting-documentation"><div class="card-top"><span class="card-num">MODULE 04</span><span class="tag tag-info">7 ch</span></div><div class="card-title">Digesting Documentation</div><div class="card-desc"><code>man</code>, searching manpages, <code>man man</code>, <code>--help</code>/<code>-h</code>, <code>help</code> for builtins.</div></a>
<a class="card" href="modules/05-file-globbing"><div class="card-top"><span class="card-num">MODULE 05</span><span class="tag tag-info">10 ch</span></div><div class="card-title">File Globbing</div><div class="card-desc"><code>*</code>, <code>?</code>, <code>[]</code>, <code>[!]</code> / <code>[^]</code>, multiple/mixed globs, tab completion.</div></a>
<a class="card" href="modules/06-practicing-piping"><div class="card-top"><span class="card-num">MODULE 06</span><span class="tag tag-info">15 ch</span></div><div class="card-title">Practicing Piping</div><div class="card-desc">FDs, <code>&gt;</code>, <code>&gt;&gt;</code>, <code>2&gt;</code>, <code>2&gt;&amp;1</code>, <code>&lt;</code>, <code>|</code>, <code>grep -v</code>, <code>sed</code>, <code>tee</code>, <code>&lt;()</code>, <code>&gt;()</code>, <code>mkfifo</code>.</div></a>
<a class="card" href="modules/07-shell-variables"><div class="card-top"><span class="card-num">MODULE 07</span><span class="tag tag-info">8 ch</span></div><div class="card-title">Shell Variables</div><div class="card-desc"><code>$VAR</code>, <code>VAR=val</code>, quoting, <code>export</code>, <code>env</code>, <code>$(cmd)</code>, <code>read</code>, <code>read VAR &lt; file</code>.</div></a>
<a class="card" href="modules/08-data-manipulation"><div class="card-top"><span class="card-num">MODULE 08</span><span class="tag tag-info">6 ch</span></div><div class="card-title">Data Manipulation</div><div class="card-desc"><code>tr</code>, <code>tr -d "\n"</code>, <code>head -n</code>, <code>cut -d -f</code>, <code>sort</code> (<code>-r -n -u -R</code>).</div></a>
<a class="card" href="modules/09-processes-and-jobs"><div class="card-top"><span class="card-num">MODULE 09</span><span class="tag tag-info">10 ch</span></div><div class="card-title">Processes and Jobs</div><div class="card-desc"><code>ps -ef</code>/<code>aux</code>/<code>ww</code>, <code>kill</code>, <code>Ctrl-C</code>/<code>Z</code>, <code>fg</code>, <code>bg</code>, <code>&amp;</code>, <code>STAT</code>, <code>$?</code>.</div></a>
<a class="card" href="modules/10-untangling-users"><div class="card-top"><span class="card-num">MODULE 10</span><span class="tag tag-info">4 ch</span></div><div class="card-title">Untangling Users</div><div class="card-desc"><code>su</code>, <code>/etc/passwd</code> vs <code>/etc/shadow</code>, <code>john</code>, <code>sudo</code>, Privileged Mode.</div></a>
<a class="card" href="modules/11-perceiving-permissions"><div class="card-top"><span class="card-num">MODULE 11</span><span class="tag tag-info">8 ch</span></div><div class="card-title">Perceiving Permissions</div><div class="card-desc"><code>chown</code>, <code>chgrp</code>, <code>id</code>, <code>rwx</code>, <code>chmod</code> (<code>+</code>, <code>-</code>, <code>=</code>, <code>,</code>), SUID (<code>u+s</code>).</div></a>
<a class="card" href="modules/12-chaining-commands"><div class="card-top"><span class="card-num">MODULE 12</span><span class="tag tag-info">12 ch</span></div><div class="card-title">Chaining Commands</div><div class="card-desc"><code>;</code>, <code>&amp;&amp;</code>, <code>||</code>, shell scripts, shebang <code>#!</code>, <code>$1</code>/<code>$2</code>, <code>if/elif/else/fi</code>.</div></a>
<a class="card" href="modules/13-terminal-multiplexing"><div class="card-top"><span class="card-num">MODULE 13</span><span class="tag tag-info">6 ch</span></div><div class="card-title">Terminal Multiplexing</div><div class="card-desc"><code>screen</code> (<code>Ctrl-A</code>) &amp; <code>tmux</code> (<code>Ctrl-B</code>): detach, attach, list, windows.</div></a>
<a class="card" href="modules/14-pondering-path"><div class="card-top"><span class="card-num">MODULE 14</span><span class="tag tag-info">5 ch</span></div><div class="card-title">Pondering PATH</div><div class="card-desc">How <code>$PATH</code> finds commands, <code>which</code>, adding commands, hijacking <code>rm</code>.</div></a>
<a class="card" href="modules/15-silly-shenanigans"><div class="card-top"><span class="card-num">MODULE 15</span><span class="tag tag-info">6 ch</span></div><div class="card-title">Silly Shenanigans</div><div class="card-desc"><code>.bashrc</code> backdoor, input sniffing, world-writable dir, symlink attack, sticky bit.</div></a>
<a class="card" href="modules/16-daring-destruction"><div class="card-top"><span class="card-num">MODULE 16</span><span class="tag tag-info">5 ch</span></div><div class="card-title">Daring Destruction</div><div class="card-desc">Fork bomb, <code>yes</code> disk fill, <code>rm -rf /</code>, surviving via bash builtins.</div></a>
</div>

## Quick Reference {#quick-ref}

<div class="card-grid">
<a class="card" href="reference/commands"><div class="card-top"><span class="card-num">REFERENCE</span></div><div class="card-title">Command Cheatsheet</div><div class="card-desc">Every Linux command &amp; key flag across all 16 modules in one filterable table.</div></a>
<a class="card" href="reference/shortcuts"><div class="card-top"><span class="card-num">REFERENCE</span></div><div class="card-title">Operators &amp; Shortcuts</div><div class="card-desc">Redirection, chaining, globs, terminal control keys, <code>screen</code> &amp; <code>tmux</code>.</div></a>
<a class="card" href="reference/glossary"><div class="card-top"><span class="card-num">REFERENCE</span></div><div class="card-title">Plain-English Glossary</div><div class="card-desc">Quick definitions for FIFO, SUID, sticky bit, shebang, builtin, inode/links, etc.</div></a>
</div>
