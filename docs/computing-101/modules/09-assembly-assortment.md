---
title: "09 · Assembly Assortment"
---

<div class="doc-eyebrow">module 09 <span class="tag tag-info">11 challenges</span></div>

# Assembly Assortment

<p class="lead">
Arithmetic (<code>add</code>, <code>sub</code>), bitwise logic (<code>xor</code>, <code>and</code>, <code>or</code>), bit masks, ASCII case-bit tricks, bit shifting (<code>shl</code>, <code>shr</code>), and reading stored strings from <code>.rodata</code>.
</p>
<div class="page-meta">
<span><strong>Source:</strong> <code>/computing-101/assembly-assortment/</code></span>
<span><strong>Core ideas:</strong> <code>add/sub/xor/and/or/shl/shr</code>, masks, <code>strings</code>, <code>objdump -s -j .rodata</code></span>
</div>

## 1. Inverting Transformations: <code>add</code>, <code>sub</code>, <code>xor</code> {#arith-xor}

<p>
Programs often transform your input before comparing it. To reverse engineer the required input, apply the <strong>inverse operation</strong> to the comparison target:
</p>
<div class="table-wrap">
<table>
<thead><tr><th>Operation in Binary</th><th>Example</th><th>Inverse to Recover Input</th></tr></thead>
<tbody>
<tr><td><code>add dst, K</code></td><td><code>add BYTE PTR [rax], 0x2a; cmp ..., 0x96</code></td><td><code>sub</code>: <code>0x96 - 0x2a = 0x6c</code> (<code>'l'</code>)</td></tr>
<tr><td><code>sub dst, K</code></td><td><code>sub BYTE PTR [rax], 0x10; cmp ..., 0x51</code></td><td><code>add</code>: <code>0x51 + 0x10 = 0x61</code> (<code>'a'</code>)</td></tr>
<tr><td><code>xor dst, K</code></td><td><code>xor BYTE PTR [rax], 0x2a; cmp ..., 0x4b</code></td><td><code>xor</code> (self-inverse!): <code>0x4b ^ 0x2a = 0x61</code> (<code>'a'</code>)</td></tr>
</tbody>
</table>
</div>
<p>
Remember <strong>XOR</strong> outputs <code>1</code> when bits differ, and <code>0</code> when equal. Because <code>(x ^ k) ^ k == x</code>, XOR is its own inverse!
</p>

## 2. Bitwise Masking, Parity &amp; ASCII Case Tricks {#bitwise}

<div class="table-wrap">
<table>
<thead><tr><th>Op</th><th>Rule</th><th>Primary Use</th><th>Example</th></tr></thead>
<tbody>
<tr><td><code>and</code></td><td><code>1</code> only if both are <code>1</code></td><td><strong>Clear / mask</strong> bits (<code>0</code> clears, <code>1</code> keeps)</td><td><code>and rax, 0xFF</code> (keep low byte / <code>LOBYTE</code>)</td></tr>
<tr><td><code>or</code></td><td><code>1</code> if either is <code>1</code></td><td><strong>Set</strong> bits (<code>1</code> turns on, <code>0</code> keeps)</td><td><code>or rax, 0x20</code> (uppercase → lowercase)</td></tr>
<tr><td><code>xor</code></td><td><code>1</code> if bits differ</td><td><strong>Flip / toggle</strong> bits (<code>1</code> flips, <code>0</code> keeps)</td><td><code>xor rax, 0x20</code> (swap ASCII letter case!)</td></tr>
</tbody>
</table>
</div>

### Common Patterns Built in This Module

<ul>
<li><strong>Even / Odd (parity):</strong> the lowest bit is <code>0</code> for even and <code>1</code> for odd. Mask with <code>and rdi, 1</code>, then flip (<code>xor rax, 1</code>) to return <code>1</code> for even / <code>0</code> for odd.</li>
<li><strong>Mask low byte (<code>LOBYTE</code>):</strong> <code>and rax, 0xFF</code> keeps bits 0–7 (low 4 bits = <code>0xF</code>).</li>
<li><strong>ASCII Case Bit (<code>0x20</code>):</strong> every uppercase letter (<code>'A'</code>=<code>0x41</code>) and lowercase letter (<code>'a'</code>=<code>0x61</code>) differ <em>only</em> in bit <code>0x20</code>!
<ul>
<li>Lowercase: <code>or rax, 0x20</code> (turn <code>0x20</code> on)</li>
<li>Uppercase: <code>and rax, 0xDF</code> (turn <code>0x20</code> off; <code>0xDF = ~0x20</code>)</li>
<li>Swap case: <code>xor rax, 0x20</code> (toggle <code>0x20</code> — safe only for letters!)</li>
</ul>
</li>
</ul>

```asm [asm — in-place string uppercase loop (stops at NUL 0)]
str_upper:
.loop:
    mov al, BYTE PTR [rdi]
    cmp al, 0
    je  .done
    and al, 0xDF              ; clear 0x20 bit
    mov BYTE PTR [rdi], al    ; store back in place
    inc rdi
    jmp .loop
.done:
    ret
```

## 3. Bit Shifting — <code>shl</code> and <code>shr</code> {#shifts}

<p>
Shifting moves every bit left or right by <code>n</code> positions, dropping bits that fall off the edge and filling the empty end with zeroes:
</p>
<ul>
<li><strong><code>shl reg, n</code></strong> (shift left) — multiplies unsigned value by <strong><code>2ⁿ</code></strong> (e.g. <code>shl rax, 4</code> multiplies by 16).</li>
<li><strong><code>shr reg, n</code></strong> (logical shift right) — divides unsigned value by <strong><code>2ⁿ</code></strong>, discarding remainder.</li>
</ul>

```asm [asm — extract second byte (bits 8..15) of rdi]
mov rax, rdi
shr rax, 8        ; shift bits 8..15 down to 0..7
and rax, 0xFF     ; discard everything above bit 7
ret
```

## 4. Finding Stored Strings in <code>.rodata</code> {#rodata}

<p>
Hardcoded strings inside compiled binaries usually live in the <strong><code>.rodata</code></strong> (read-only data) section rather than inside instruction immediates. Three ways to read them:
</p>

```bash [three ways to inspect stored strings]
# 1. In GDB: step until a register holds the string's pointer, then:
(gdb) x/s $rsi

# 2. Dump all printable strings in the binary:
strings /challenge/reverse-me

# 3. Dump the raw .rodata section bytes + ASCII:
objdump -s -j .rodata /challenge/reverse-me
```
