---
title: "Computing 101 Handbook — All 13 Modules"
---

<div class="doc-eyebrow">dojo 01 · complete 13-module handbook</div>

# Computing 101 Handbook

<p class="lead">
Every single module of pwn.college's <strong>Computing 101</strong> dojo — from your first <code>mov</code> instruction all the way to building a concurrent HTTP web server in pure x86-64 assembly.
</p>

## All 13 Modules {#modules}

<div class="card-grid">
<a class="card" href="modules/01-your-first-program"><div class="card-top"><span class="card-num">MODULE 01</span><span class="tag tag-info">5 ch</span></div><div class="card-title">Your First Program</div><div class="card-desc">Registers, Intel syntax, <code>mov</code>, <code>syscall</code>, <code>exit</code> codes, <code>as</code>/<code>ld</code>, <code>_start</code>.</div></a>
<a class="card" href="modules/02-computer-memory"><div class="card-top"><span class="card-num">MODULE 02</span><span class="tag tag-info">7 ch</span></div><div class="card-title">Computer Memory</div><div class="card-desc"><code>[brackets]</code> dereferencing, pointers, self-deref, offsets, double deref.</div></a>
<a class="card" href="modules/03-the-stack"><div class="card-top"><span class="card-num">MODULE 03</span><span class="tag tag-info">4 ch</span></div><div class="card-title">The Stack</div><div class="card-desc"><code>rsp</code>, offsets, startup <code>argc</code>/<code>argv</code> layout, <code>pop</code>, number line.</div></a>
<a class="card" href="modules/04-nibbling-on-numbers"><div class="card-top"><span class="card-num">MODULE 04</span><span class="tag tag-info">8 ch</span></div><div class="card-title">Nibbling on Numbers</div><div class="card-desc">Binary, hex, nibbles, two's complement negatives (8/16/32-bit), <code>ipython</code>.</div></a>
<a class="card" href="modules/05-software-introspection"><div class="card-top"><span class="card-num">MODULE 05</span><span class="tag tag-info">15 ch</span></div><div class="card-title">Software Introspection</div><div class="card-desc"><code>objdump</code>, <code>strace</code>, full GDB basics, <code>x/a</code>, <code>x/s</code>, <code>int3</code>, args &amp; stdin.</div></a>
<a class="card" href="modules/06-output-and-input"><div class="card-top"><span class="card-num">MODULE 06</span><span class="tag tag-info">8 ch</span></div><div class="card-title">Output and Input</div><div class="card-desc">FDs, <code>read</code>, <code>write</code>, <code>open</code>, chaining, <code>BYTE PTR</code>, <code>.asciz</code>, <code>lea [rip+path]</code>.</div></a>
<a class="card" href="modules/07-control-flow"><div class="card-top"><span class="card-num">MODULE 07</span><span class="tag tag-info">14 ch</span></div><div class="card-title">Control Flow</div><div class="card-desc"><code>cmp</code>/ZF/<code>setz</code>, <code>je</code>/<code>jne</code>, SUID, jump tables, loops, <code>.so</code> shared libs, <code>call</code>/<code>ret</code>, ABI.</div></a>
<a class="card" href="modules/08-endian-escapades"><div class="card-top"><span class="card-num">MODULE 08</span><span class="tag tag-info">8 ch</span></div><div class="card-title">Endian Escapades</div><div class="card-desc">Little-endian, <code>byte/word/dword/qword</code>, <code>movsx</code>, <code>movabs</code>, structs.</div></a>
<a class="card" href="modules/09-assembly-assortment"><div class="card-top"><span class="card-num">MODULE 09</span><span class="tag tag-info">11 ch</span></div><div class="card-title">Assembly Assortment</div><div class="card-desc"><code>add</code>/<code>sub</code>/<code>xor</code>/<code>and</code>/<code>or</code>, masks, case bit, <code>shl</code>/<code>shr</code>, <code>.rodata</code>.</div></a>
<a class="card" href="modules/10-the-stack-revisited"><div class="card-top"><span class="card-num">MODULE 10</span><span class="tag tag-info">9 ch</span></div><div class="card-title">The Stack, Revisited</div><div class="card-desc">Caller frames, stale data, own frames, <code>envp</code>, <code>env -i</code>, GDB alignment.</div></a>
<a class="card" href="modules/11-numbers-as-strings"><div class="card-top"><span class="card-num">MODULE 11</span><span class="tag tag-info">24 ch</span></div><div class="card-title">Numbers as Strings</div><div class="card-desc"><code>atoi</code>, <code>itoa</code>, <code>div</code>, CLI calculator, mini-<code>printf</code> (<code>%d</code>, <code>%s</code>, <code>\n</code>, <code>\xNN</code>).</div></a>
<a class="card" href="modules/12-debugging-refresher"><div class="card-top"><span class="card-num">MODULE 12</span><span class="tag tag-info">8 ch</span></div><div class="card-title">Debugging Refresher</div><div class="card-desc"><code>info regs</code>, <code>x/nuf</code>, <code>si</code>/<code>ni</code>/<code>finish</code>, <code>display</code>, GDB scripting, <code>set</code>.</div></a>
<a class="card" href="modules/13-building-a-web-server"><div class="card-top"><span class="card-num">MODULE 13</span><span class="tag tag-info">11 ch</span></div><div class="card-title">Building a Web Server</div><div class="card-desc"><code>socket</code>, <code>bind</code>, <code>listen</code>, <code>accept</code>, big-endian port, HTTP GET/POST, <code>fork</code>.</div></a>
</div>

## Quick Reference {#quick-ref}

<div class="card-grid">
<a class="card" href="reference/instructions"><div class="card-top"><span class="card-num">REFERENCE</span></div><div class="card-title">x86-64 Instructions</div><div class="card-desc">Every instruction, jump, directive &amp; size specifier across all 13 modules.</div></a>
<a class="card" href="reference/syscalls"><div class="card-top"><span class="card-num">REFERENCE</span></div><div class="card-title">Syscalls &amp; Registers</div><div class="card-desc">All syscalls (0, 1, 2, 3, 37, 41, 43, 49, 50, 57, 60), FDs, partial regs &amp; ABI.</div></a>
<a class="card" href="reference/commands"><div class="card-top"><span class="card-num">REFERENCE</span></div><div class="card-title">Terminal &amp; GDB Commands</div><div class="card-desc">Build, inspection, <code>env -i</code>, <code>strings</code>, and GDB scripting commands.</div></a>
<a class="card" href="reference/glossary"><div class="card-top"><span class="card-num">REFERENCE</span></div><div class="card-title">Plain-English Glossary</div><div class="card-desc">Zero-jargon definitions for every low-level term in Computing 101.</div></a>
</div>
