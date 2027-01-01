---
title: "Plain-English Glossary"
---

<div class="doc-eyebrow">quick reference · glossary</div>

# Plain-English Glossary

<p class="lead">Zero-jargon definitions for every low-level term across all 13 Computing 101 modules.</p>
<div class="filter-bar"><input class="filter-input" type="text" placeholder="Filter terms..." data-filter-table=".filterable tbody tr" /></div>
<div class="table-wrap">
<table class="filterable">
<thead><tr><th>Term</th><th>Plain-English Meaning</th></tr></thead>
<tbody>
<tr><td><strong>ASCII</strong></td><td>Maps printable chars &amp; controls to 1-byte numbers (<code>'0'</code>=<code>0x30</code>, <code>'A'</code>=<code>0x41</code>, <code>'a'</code>=<code>0x61</code>, <code>'\n'</code>=<code>0x0a</code>). Run <code>man ascii</code>.</td></tr>
<tr><td><strong><code>atoi</code> / <code>itoa</code></strong></td><td>ASCII-to-integer (<code>"42" → 42</code>) and integer-to-ASCII (<code>42 → "42"</code>).</td></tr>
<tr><td><strong><code>argc</code> / <code>argv</code> / <code>envp</code></strong></td><td>Argument count, NULL-terminated array of arg string ptrs, and NULL-terminated array of <code>NAME=VALUE</code> env string ptrs on startup stack.</td></tr>
<tr><td><strong>Big-Endian / Little-Endian</strong></td><td>Byte order for multi-byte numbers. x86 = little-endian (low byte first). Network = big-endian (high byte first).</td></tr>
<tr><td><strong>Byte / Word / Dword / Qword</strong></td><td>1 / 2 (16-bit, "short") / 4 (32-bit) / 8 (64-bit) bytes.</td></tr>
<tr><td><strong>Caller / Callee-Saved</strong></td><td>Caller-saved regs may be clobbered by <code>call</code>; callee-saved regs (<code>rbx, rbp, r12–r15</code>) must be restored before <code>ret</code>.</td></tr>
<tr><td><strong>Dereference</strong></td><td>Follow a memory address (<code>[...]</code>) to read or write the bytes <em>inside</em> RAM there.</td></tr>
<tr><td><strong>Disassembly</strong></td><td>Turning binary machine code back into readable assembly (<code>objdump -d -M intel</code>).</td></tr>
<tr><td><strong>ELF</strong></td><td>Standard Linux format for executables, <code>.o</code> object files, and <code>.so</code> shared libraries.</td></tr>
<tr><td><strong>Jump Table</strong></td><td>Array of code addresses indexed by input value (how <code>switch</code> works).</td></tr>
<tr><td><strong>Nibble</strong></td><td>4 bits = 1 hexadecimal digit (<code>0–f</code>). Two nibbles = 1 byte.</td></tr>
<tr><td><strong>NUL / Null Terminator</strong></td><td>Byte value <code>0x00</code> (distinct from character <code>'0'</code> = <code>0x30</code>!) marking end of C strings.</td></tr>
<tr><td><strong><code>.rodata</code></strong></td><td>Read-only data section of an ELF binary where hardcoded string literals live.</td></tr>
<tr><td><strong>Sign Extension</strong></td><td>Copying a signed number's top bit (sign bit) into new upper bits when widening (<code>movsx</code>).</td></tr>
<tr><td><strong>Socket</strong></td><td>Kernel endpoint (an FD) representing a network connection (<code>socket → bind → listen → accept</code>).</td></tr>
<tr><td><strong>Stack Frame</strong></td><td>A function's slice of stack memory (locals + saved return address). Un-erased callee frames leave <em>stale stack data</em>.</td></tr>
<tr><td><strong>Struct</strong></td><td>Multiple fields of mixed widths laid out back-to-back in memory.</td></tr>
<tr><td><strong>SUID Binary</strong></td><td>Runs with owner's privileges (e.g. <code>root</code>). Running under GDB drops those privileges!</td></tr>
<tr><td><strong>Two's Complement</strong></td><td>Standard signed integer encoding: negative <code>n</code>-bit value = <code>unsigned - 2ⁿ</code>. One zero, same ALU math.</td></tr>
<tr><td><strong>Zero Flag (ZF)</strong></td><td>1-bit flag set to <code>1</code> when <code>cmp a, b</code> (<code>a - b</code>) equals zero (meaning equal).</td></tr>
</tbody>
</table>
</div>
