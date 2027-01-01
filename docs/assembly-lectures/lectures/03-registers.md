---
title: "03 · Registers"
---

<div class="doc-eyebrow">lecture 03 <span class="tag tag-info">self-contained guide</span></div>

# Registers: The CPU's Built-In Storage Boxes

<p class="lead">
A clear breakdown of x86-64 registers, partial register slicing, the 32-bit zero-extension trap, and basic math.
</p>

<div class="page-meta">
<span><strong>Series:</strong> Introduction</span>
<span><strong>Core ideas:</strong> 16 GPRs, <code>rax</code>/<code>eax</code>/<code>ax</code>/<code>ah</code>/<code>al</code>, zero-extension, <code>xor</code></span>
</div>

## 1. What Is a Register? {#what-is-register}

<p>
Remember the worker analogy: the CPU is a worker sitting at a desk. <strong>Registers are the worker's hands.</strong>
</p>
<p>
A register is simply a small, ultra-fast storage slot built directly into the silicon of the CPU chip. When the CPU wants to do any work (add numbers, compare values, or send data), it must load the numbers into registers first.
</p>

<figure class="slide-figure">
<img src="https://ik.imagekit.io/4faogt5dx/pwn/lecture3/slide-04.png" alt="Register Evolution Across Architectures" />
<figcaption>Slide 4: The 16 general-purpose registers in modern 64-bit x86 (amd64).</figcaption>
</figure>

<p>
In 64-bit x86 architecture (the standard architecture for modern PCs and pwn.college), you have <strong>16 general-purpose registers</strong>:
</p>

```asm [x86-64 general-purpose registers (64 bits = 8 bytes each)]
rax, rbx, rcx, rdx, rsi, rdi, rsp, rbp, r8, r9, r10, r11, r12, r13, r14, r15
```

<p>
Every single one of these registers holds <strong>64 bits</strong> (which equals <strong>8 bytes</strong> of data).
</p>

## 2. Partial Register Slicing (The Russian Nesting Doll) {#slicing}

<p>
Here is one of the most common points of confusion for beginners: <strong>you can access parts of a register under different names.</strong>
</p>

<figure class="slide-figure">
<img src="https://ik.imagekit.io/4faogt5dx/pwn/lecture3/slide-06.png" alt="Partial Register Slices: rax, eax, ax, ah, al" />
<figcaption>Slide 6: A single 64-bit register (rax) sliced into 32-bit, 16-bit, and 8-bit pieces.</figcaption>
</figure>

<p>
Think of <code>rax</code> as an 8-byte box. Because older computers used to be 32-bit, 16-bit, and 8-bit, Intel kept the old names for the smaller parts of the box:
</p>

<div class="reg-box">
<div class="reg-header">Total 64 bits (8 Bytes): [ rax ]</div>
<div class="byte-grid">
<div class="byte-cell">Byte 7<div class="byte-label">Upper 32</div></div>
<div class="byte-cell">Byte 6<div class="byte-label">bits</div></div>
<div class="byte-cell">Byte 5<div class="byte-label">of</div></div>
<div class="byte-cell">Byte 4<div class="byte-label">rax</div></div>
<div class="byte-cell slice-eax">Byte 3<div class="byte-label">eax</div></div>
<div class="byte-cell slice-eax">Byte 2<div class="byte-label">eax</div></div>
<div class="byte-cell slice-ah">Byte 1<div class="byte-label">ah</div></div>
<div class="byte-cell slice-al">Byte 0<div class="byte-label">al</div></div>
</div>
</div>

<ul>
<li><code>rax</code>: The <strong>full 64-bit</strong> register (8 bytes).</li>
<li><code>eax</code>: The <strong>lower 32 bits</strong> (4 bytes) of <code>rax</code>.</li>
<li><code>ax</code>: The <strong>lower 16 bits</strong> (2 bytes) of <code>rax</code>.</li>
<li><code>al</code>: The <strong>lowest 8 bits</strong> (1 byte, "A Low") of <code>rax</code>.</li>
<li><code>ah</code>: The <strong>second 8 bits</strong> (1 byte, "A High") of <code>rax</code>.</li>
</ul>

::: info They Are NOT Separate Variables!
<p>
<code>rax</code>, <code>eax</code>, <code>ax</code>, <code>ah</code>, and <code>al</code> are not different variables! They all point to the <strong>exact same physical box</strong> inside the CPU. If you change <code>al</code>, you are changing the bottom byte of <code>rax</code>.
</p>
:::

### Quick Reference for Slicing Names

<div class="table-wrap">
<table>
<thead>
<tr>
<th>64-bit (Full 8 Bytes)</th>
<th>32-bit (Lower 4 Bytes)</th>
<th>16-bit (Lower 2 Bytes)</th>
<th>8-bit Low (Lowest 1 Byte)</th>
</tr>
</thead>
<tbody>
<tr><td><code>rax</code></td><td><code>eax</code></td><td><code>ax</code></td><td><code>al</code></td></tr>
<tr><td><code>rbx</code></td><td><code>ebx</code></td><td><code>bx</code></td><td><code>bl</code></td></tr>
<tr><td><code>rcx</code></td><td><code>ecx</code></td><td><code>cx</code></td><td><code>cl</code></td></tr>
<tr><td><code>rdx</code></td><td><code>edx</code></td><td><code>dx</code></td><td><code>dl</code></td></tr>
<tr><td><code>rdi</code></td><td><code>edi</code></td><td><code>di</code></td><td><code>dil</code></td></tr>
<tr><td><code>rsi</code></td><td><code>esi</code></td><td><code>si</code></td><td><code>sil</code></td></tr>
<tr><td><code>r8</code></td><td><code>r8d</code></td><td><code>r8w</code></td><td><code>r8b</code></td></tr>
</tbody>
</table>
</div>

## 3. The 32-Bit Zero-Extension Trap ("Don't Let It Screw You Up!") {#zero-extension}

<p>This is the #1 gotcha that confuses people when doing pwn.college challenges.</p>

<figure class="slide-figure">
<img src="https://ik.imagekit.io/4faogt5dx/pwn/lecture3/slide-08.png" alt="Setting Registers and 32-bit caveat" />
<figcaption>Slide 8: Writing to a 32-bit partial zeroes out the upper half of the register.</figcaption>
</figure>

::: warning The Rule You Must Remember
<ul>
<li>If you write to a <strong>16-bit</strong> register (<code>ax</code>) or <strong>8-bit</strong> register (<code>al</code>), the top of <code>rax</code> stays untouched.</li>
<li><strong>BUT</strong> if you write to a <strong>32-bit</strong> register (<code>eax</code>), the CPU <strong>automatically zeroes out the upper 32 bits</strong> of <code>rax</code>!</li>
</ul>
:::

### Look at This Before &amp; After

```asm [asm — 16-bit vs. 32-bit write]
; Suppose rax is full of all 1s:
rax = 0xffffffffffffffff

; EXAMPLE A: Writing to 16-bit 'ax'
mov ax, 0x1234
; RESULT: rax is 0xffffffffffff1234  <-- The top bits were NOT touched!

; EXAMPLE B: Writing to 32-bit 'eax'
mov eax, 0x1234
; RESULT: rax is 0x0000000000001234  <-- THE ENTIRE TOP HALF WAS WIPED TO 0!
```

<p>
<strong>Why does the CPU do this?</strong> When designing 64-bit chips, engineers noticed that clearing the top half to zero speeds up the processor hardware. In assembly code, if you aren't expecting it, your 64-bit numbers will get wiped!
</p>

## 4. Moving Data: <code>mov</code> Means "Copy" {#mov-copy}

<p>
In everyday English, "move" means pick something up and take it away, leaving the original spot empty. In Assembly, <strong><code>mov</code> does NOT empty the source. It copies!</strong>
</p>

```asm [asm]
mov rax, 100    ; rax is now 100
mov rbx, rax    ; rbx is now 100 (and rax is STILL 100!)
```

## 5. Basic Math &amp; Bitwise Operations {#math-ops}

<p>
Once numbers are in registers, you can do math using simple verbs. In x86 assembly, <strong>the result is saved into the first register you write</strong>:
</p>

<div class="table-wrap">
<table>
<thead>
<tr>
<th>Assembly</th>
<th>What It Does</th>
<th>Example</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>add A, B</code></td>
<td>Adds B to A (<code>A = A + B</code>)</td>
<td><code>add rax, 5</code> (adds 5 to <code>rax</code>)</td>
</tr>
<tr>
<td><code>sub A, B</code></td>
<td>Subtracts B from A (<code>A = A - B</code>)</td>
<td><code>sub rdi, 10</code> (subtracts 10 from <code>rdi</code>)</td>
</tr>
<tr>
<td><code>imul A, B</code></td>
<td>Multiplies A by B (<code>A = A * B</code>)</td>
<td><code>imul rax, rbx</code> (multiplies <code>rax</code> by <code>rbx</code>)</td>
</tr>
<tr>
<td><code>inc A</code></td>
<td>Adds 1 to A (<code>A = A + 1</code>)</td>
<td><code>inc rax</code></td>
</tr>
<tr>
<td><code>dec A</code></td>
<td>Subtracts 1 from A (<code>A = A - 1</code>)</td>
<td><code>dec rax</code></td>
</tr>
<tr>
<td><code>xor A, B</code></td>
<td>Bitwise XOR between A and B</td>
<td><code>xor rax, rax</code> (<strong>Cheat Code:</strong> XORing a register with itself zeroes it out!)</td>
</tr>
</tbody>
</table>
</div>

## 6. What You Need to Know for Challenges {#challenge-patterns}

<p>When solving the Register challenges in pwn.college:</p>
<ol>
<li>
<strong>Moving values between registers:</strong> <em>"Copy the value from register rdi into register rax"</em>

```asm [asm]
mov rax, rdi
```

</li>
<li>
<strong>Working with partial registers:</strong> <em>"Set the lower 8 bits of rax (al) to 0x42"</em>

```asm [asm]
mov al, 0x42
```

</li>
<li>
<strong>Zeroing a register:</strong> If you need to clear <code>rax</code> to 0:

```asm [asm]
xor rax, rax
```

</li>
</ol>
