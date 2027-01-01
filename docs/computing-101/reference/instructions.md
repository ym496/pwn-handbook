---
title: "x86-64 Instructions"
---

<div class="doc-eyebrow">quick reference · all 13 modules</div>

# x86-64 Instructions

<p class="lead">Every instruction, size directive, and assembler directive across all 13 Computing 101 modules (Intel syntax).</p>
<div class="filter-bar"><input class="filter-input" type="text" placeholder="Filter instructions (e.g. movsx, div, xor, ja, lea)..." data-filter-table=".filterable tbody tr" /></div>

## Data Movement, Stack &amp; Extension {#data}

<div class="table-wrap">
<table class="filterable">
<thead><tr><th>Instruction</th><th>Example</th><th>Meaning &amp; Gotcha</th></tr></thead>
<tbody>
<tr><td><code>mov</code></td><td><code>mov rdi, 42</code> · <code>mov rdi, [rax]</code></td><td>Copy value or dereference memory (does not clear src; no <code>[[rax]]</code>). (M01, M02)</td></tr>
<tr><td><code>movabs</code></td><td><code>movabs rbx, 0x4847464544434241</code></td><td><code>mov</code> form for 64-bit immediate constants. (M08)</td></tr>
<tr><td><code>movsx</code></td><td><code>movsx rax, BYTE PTR [rdi]</code></td><td>Sign-extending move: fills high bits with source's sign bit. (M08)</td></tr>
<tr><td><code>movzx</code></td><td><code>movzx rcx, cl</code></td><td>Zero-extending move: fills high bits with <code>0</code>. (M11)</td></tr>
<tr><td><code>lea</code></td><td><code>lea rdi, [rip+path]</code></td><td>Load <em>computed address</em> into dst — does <strong>not</strong> read memory! (M06, M10)</td></tr>
<tr><td><code>push</code></td><td><code>push rbx</code></td><td><code>rsp -= 8</code>; writes value to <code>[rsp]</code>. (M07, M10, M11)</td></tr>
<tr><td><code>pop</code></td><td><code>pop rdi</code></td><td>Reads <code>[rsp]</code> into dst; <code>rsp += 8</code>. Reverse order of push! (M03, M07)</td></tr>
</tbody>
</table>
</div>

## Arithmetic &amp; Bitwise {#alu}

<div class="table-wrap">
<table class="filterable">
<thead><tr><th>Instruction</th><th>Example</th><th>Meaning &amp; Gotcha</th></tr></thead>
<tbody>
<tr><td><code>add</code> / <code>sub</code></td><td><code>add rax, 42</code> · <code>sub rsp, 256</code></td><td><code>dst = dst + src</code> / <code>dst = dst - src</code>. (M09, M10, M11)</td></tr>
<tr><td><code>inc</code></td><td><code>inc rdi</code></td><td><code>dst = dst + 1</code> (counters / walking strings). (M07, M09)</td></tr>
<tr><td><code>imul</code></td><td><code>imul rax, 10</code> · <code>imul rax, -1</code></td><td>Signed multiply in place. (M11)</td></tr>
<tr><td><code>div</code></td><td><code>xor rdx, rdx; mov rcx, 10; div rcx</code></td><td>Unsigned divide of <code>rdx:rax</code> by reg: quotient→<code>rax</code>, rem→<code>rdx</code>. Clear <code>rdx</code> first! (M11)</td></tr>
<tr><td><code>neg</code> / <code>not</code></td><td><code>neg rax</code> · <code>not rax</code></td><td><code>neg</code> = two's complement (<code>-x</code>); <code>not</code> = bitwise flip (<code>~x = -x-1</code>). (M11)</td></tr>
<tr><td><code>and</code></td><td><code>and rax, 0xFF</code> · <code>and al, 0xDF</code></td><td>Clear/mask bits (<code>0</code> clears, <code>1</code> keeps). (M09, M11)</td></tr>
<tr><td><code>or</code></td><td><code>or al, 0x20</code></td><td>Set bits (<code>1</code> turns on, <code>0</code> keeps). (M09, M11)</td></tr>
<tr><td><code>xor</code></td><td><code>xor rdx, rdx</code> · <code>xor al, 0x20</code></td><td>Flip bits (self-inverse!). Zero a reg with <code>xor r, r</code>. (M09, M11)</td></tr>
<tr><td><code>shl</code> / <code>shr</code></td><td><code>shl rax, 4</code> · <code>shr rax, 8</code></td><td>Shift left (<code>*2ⁿ</code>) / logical shift right (<code>/2ⁿ</code>, fills 0). (M09, M11)</td></tr>
</tbody>
</table>
</div>

## Compare, Branch, Calls &amp; System {#flow}

<div class="table-wrap">
<table class="filterable">
<thead><tr><th>Instruction</th><th>Example</th><th>Meaning &amp; Gotcha</th></tr></thead>
<tbody>
<tr><td><code>cmp</code></td><td><code>cmp BYTE PTR [rax], 'p'</code></td><td>Computes <code>a - b</code> without saving; sets flags. Max 1 mem operand. (M07)</td></tr>
<tr><td><code>setz</code> / <code>setnz</code></td><td><code>setz dil</code></td><td>Write <code>1/0</code> to 1-byte dst if ZF=1 / ZF=0. (M07)</td></tr>
<tr><td><code>je</code> / <code>jne</code></td><td><code>je done</code> · <code>jne fail</code></td><td>Jump if equal (ZF=1) / not equal (ZF=0). (M07)</td></tr>
<tr><td><code>ja</code></td><td><code>ja done</code></td><td>Jump if above (<strong>unsigned</strong> <code>&gt;</code>) — used for <code>c - '0' &gt; 9</code>. (M11)</td></tr>
<tr><td><code>jl</code></td><td><code>jl is_negative</code></td><td>Jump if less (<strong>signed</strong> <code>&lt;</code>) — used for <code>cmp rdi, 0</code>. (M11)</td></tr>
<tr><td><code>jmp</code></td><td><code>jmp loop</code> · <code>jmp rax</code></td><td>Unconditional jump (loops &amp; jump tables). (M07)</td></tr>
<tr><td><code>call</code> / <code>ret</code></td><td><code>call solve</code> · <code>call rdi</code> · <code>ret</code></td><td><code>call</code> pushes return addr &amp; jumps; <code>ret</code> pops &amp; jumps back. Return in <code>rax</code>. (M07)</td></tr>
<tr><td><code>syscall</code></td><td><code>syscall</code></td><td>Invoke Linux kernel syscall # in <code>rax</code>; return in <code>rax</code>. (M01, M06, M13)</td></tr>
<tr><td><code>int3</code></td><td><code>int3</code></td><td>Software breakpoint (traps outside GDB). (M05)</td></tr>
</tbody>
</table>
</div>

## Directives &amp; Size Specifiers {#directives}

<div class="table-wrap">
<table class="filterable">
<thead><tr><th>Syntax</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td><code>.intel_syntax noprefix</code></td><td>Intel syntax (dest, src) with no <code>%</code>/<code>$</code> prefixes. (M01)</td></tr>
<tr><td><code>.global name</code></td><td>Export symbol to linker (<code>_start</code>, <code>solve</code>, <code>atoi</code>, <code>itoa</code>). (M01, M07, M11)</td></tr>
<tr><td><code>.asciz "text"</code></td><td>Emit string + trailing NUL (<code>0x00</code>). Put after <code>exit</code>! (M06)</td></tr>
<tr><td><code>BYTE / WORD / DWORD / QWORD PTR</code></td><td>1 (8b) / 2 (16b, short) / 4 (32b) / 8 (64b) byte memory operand size. (M06, M08)</td></tr>
</tbody>
</table>
</div>
