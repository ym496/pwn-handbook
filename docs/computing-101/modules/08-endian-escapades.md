---
title: "08 · Endian Escapades"
---

<div class="doc-eyebrow">module 08 <span class="tag tag-info">8 challenges</span></div>

# Endian Escapades

<p class="lead">
Why x86 stores multi-byte numbers backwards (little-endian), what <code>byte</code>/<code>word</code>/<code>dword</code>/<code>qword</code> actually mean, sign extension with <code>movsx</code>, <code>movabs</code>, and reading ordered or scrambled C structs.
</p>
<div class="page-meta">
<span><strong>Source:</strong> <code>/computing-101/endian-escapades/</code></span>
<span><strong>Core ideas:</strong> Little-endian, <code>byte/word/dword/qword</code>, <code>movsx</code>, <code>movabs</code>, structs</span>
</div>

## 1. Little-Endian Byte Order {#little-endian}

<p>
Memory holds one byte per address. Any value wider than 1 byte must be split across multiple addresses. On x86-64 (and almost every modern CPU), the <strong>least significant ("little") byte goes at the lowest address first</strong>:
</p>
<div class="table-wrap">
<table>
<thead><tr><th>Width</th><th>Hex Value</th><th>Big-Endian (Network / NOT x86)</th><th>Little-Endian (x86 Memory)</th></tr></thead>
<tbody>
<tr><td>1 byte (8-bit)</td><td><code>0x41</code></td><td><code>41</code></td><td><code>41</code> (unchanged!)</td></tr>
<tr><td>2 bytes (16-bit)</td><td><code>0x1234</code></td><td><code>12 34</code></td><td><code>34 12</code></td></tr>
<tr><td>4 bytes (32-bit)</td><td><code>0x44434241</code></td><td><code>44 43 42 41</code></td><td><code>41 42 43 44</code></td></tr>
<tr><td>8 bytes (64-bit)</td><td><code>0x0000000044434241</code></td><td><code>00 00 00 00 44 43 42 41</code></td><td><code>41 42 43 44 00 00 00 00</code></td></tr>
</tbody>
</table>
</div>
<ul>
<li><strong>Why?</strong> (1) Addition carries from the low end upward. (2) A value's address equals the address of its lowest byte, so casting a 4-byte <code>int</code> to a 1-byte <code>char</code> uses the exact same address.</li>
<li><strong>Only bytes flip — never bits inside a byte.</strong> And a 1-byte value has nothing to swap!</li>
<li><strong>Network protocols</strong> use <strong>big-endian</strong> ("network byte order") — you'll see that in Module 13 (<code>bind</code> port 80!).</li>
<li><strong>The reversal unit is the read size!</strong> Reading 8 bytes reverses all 8; reading two 4-byte dwords reverses each 4-byte chunk separately while keeping the two chunks in address order.</li>
</ul>

## 2. Memory Order vs. Register Value {#mem-vs-reg}

```asm [same 8 bytes, read at different widths]
; Memory bytes starting at rdi: 41 42 43 44 45 46 47 48 ("ABCDEFGH")
mov rax, [rdi]      ; 8-byte read → rax = 0x4847464544434241
mov esi, [rdi]      ; 4-byte read → esi = 0x44434241
mov edx, [rdi+4]    ; 4-byte read → edx = 0x48474645
mov ax,  [rdi]      ; 2-byte read → ax  = 0x4241
mov al,  [rdi]      ; 1-byte read → al  = 0x41 ('A', no flip!)
```

## 3. Bytes, Words, Dwords &amp; Qwords {#sizes}

<div class="table-wrap">
<table>
<thead><tr><th>Name</th><th>Bits</th><th>Bytes</th><th><code>rax</code> Slice</th><th>Immediate Write Syntax</th></tr></thead>
<tbody>
<tr><td><code>byte</code></td><td>8</td><td>1</td><td><code>al</code></td><td><code>mov BYTE PTR [rdi], 0x11</code></td></tr>
<tr><td><code>word</code> (short)</td><td>16</td><td>2</td><td><code>ax</code></td><td><code>mov WORD PTR [rdi], 0x1122</code></td></tr>
<tr><td><code>dword</code></td><td>32</td><td>4</td><td><code>eax</code></td><td><code>mov DWORD PTR [rdi], 0x11223344</code></td></tr>
<tr><td><code>qword</code></td><td>64</td><td>8</td><td><code>rax</code></td><td><code>mov QWORD PTR [rdi], 0x1122334455667788</code></td></tr>
</tbody>
</table>
</div>

::: info The "Word" Collision
<p>
In x86 assembly, a <code>WORD</code> is <strong>always 16 bits</strong> (historical baggage from the 16-bit Intel 8086 staying compatible with the 8-bit 8080/8008). In general computer architecture, "machine word" means register width (64 bits on x86-64). People say <code>short</code> when they want unambiguous 16-bit!
</p>
:::

## 4. Sign Extension — <code>movsx</code> {#sign-ext}

<p>
Moving a smaller <strong>unsigned</strong> value fills upper bits with <code>0</code> (<code>0x7f → 0x000000000000007f</code>). Moving a smaller <strong>signed</strong> two's-complement value must copy its <strong>sign bit</strong> (top bit) into all new high bits so <code>-1</code> stays <code>-1</code> (<code>0xff → 0xffffffffffffffff</code>):
</p>

```asm [asm — sign-extending a signed byte from memory]
movsx rax, BYTE PTR [rdi]   ; reads 1 signed byte, fills top 56 bits with sign bit
```

## 5. <code>movabs</code> (64-bit Immediates) {#movabs}

<p>
A normal <code>mov</code> instruction's immediate maxes out at 32 bits. When a constant fills all 64 bits (such as an 8-character password check), the assembler emits <strong><code>movabs</code></strong> ("move absolute"):
</p>

```asm [asm — checking 8 bytes at once]
movabs rbx, 0x4847464544434241   ; reversed bytes: 41 42 43 44 45 46 47 48 = "ABCDEFGH"
mov    rax, [rdi]
cmp    rax, rbx
```

## 6. Reading Structs (Ordered &amp; Scrambled) {#structs}

<p>
Real programs bundle fields of mixed widths into a <strong>struct</strong> (e.g. <code>uint64_t a; uint32_t b; uint16_t c; uint8_t d; uint8_t e;</code>). Disassembly may check those fields in <strong>any order</strong>! To reconstruct a buffer reliably:
</p>
<ol>
<li>Read each field's <strong>width</strong> from the register (<code>rax</code>=8, <code>eax</code>=4, <code>ax</code>=2, <code>al</code>=1).</li>
<li>Read its <strong>byte offset</strong> from <code>[rdi+X]</code>.</li>
<li><strong>Reverse the bytes</strong> of that field's immediate (endian-correct it).</li>
<li>Place each field at its exact offset <code>X</code> (not in the order the <code>cmp</code>s appear!), then concatenate in offset order.</li>
</ol>

::: danger SUID Reminder
<p>Use <code>objdump -d -M intel /challenge/reverse-me</code> to inspect — then run <code>/challenge/reverse-me</code> directly outside GDB so it keeps SUID privileges.</p>
:::
