---
title: "02 · Computer Memory"
---

<div class="doc-eyebrow">module 02 <span class="tag tag-info">7 challenges</span></div>

# Computer Memory

<p class="lead">
How programs read data stored outside registers: numeric memory addresses, square-bracket dereferencing, pointers, self-dereferencing, byte offsets, and chains of pointers (double dereference).
</p>

<div class="page-meta">
<span><strong>Source:</strong> <code>/computing-101/memory/</code></span>
<span><strong>Core ideas:</strong> <code>[addr]</code>, pointers, <code>[reg]</code>, <code>[reg+N]</code>, double dereference</span>
</div>

## 1. Memory as Houses on a Street {#memory-model}

<p>
A CPU only has 16 general-purpose registers, which is nowhere near enough for real programs. Everything else lives in <strong>memory (RAM)</strong>.
</p>
<p>
Picture memory as a huge street of numbered houses:
</p>
<ul>
<li>Every single <strong>byte</strong> has a numeric <strong>address</strong> (e.g. <code>133700</code>, <code>133701</code>, <code>133702</code>…).</li>
<li>Addresses are mostly sequential, though a real process's memory map has large unmapped gaps (empty lots with no houses built yet).</li>
</ul>

## 2. Square Brackets <code>[...]</code> — Reading Memory {#dereference}

<p>
You still use <code>mov</code> to read from memory — you just wrap the address in square brackets <code>[...]</code>:
</p>

<div class="split">
<div>

#### Without brackets → raw number

```asm
mov rdi, 31337
```

<p style="font-size:0.85rem; color:var(--text-secondary); margin:8px 0 0;">Puts the literal number <code>31337</code> into <code>rdi</code>.</p>
</div>
<div>

#### With brackets → dereference

```asm
mov rdi, [31337]
```

<p style="font-size:0.85rem; color:var(--text-secondary); margin:8px 0 0;">Goes to house <code>31337</code>, opens the door, and puts what's <strong>inside</strong> into <code>rdi</code>.</p>
</div>
</div>

<p>
Hardcoded addresses (like <code>[133700]</code> or <code>[123400]</code>) work for practice, though real programs almost always keep addresses inside registers instead.
</p>

## 3. Pointers — Addresses Inside Registers {#pointers}

<p>
When a register holds a memory address, that register is called a <strong>pointer</strong>. Putting the register inside brackets is called <strong>dereferencing the pointer</strong>:
</p>

<div class="diagram">
<svg width="560" height="120" viewBox="0 0 560 120" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="20" y="34" width="180" height="52" rx="8" fill="var(--bg-elev)" stroke="var(--accent)" stroke-width="1.5"/>
<text x="64" y="65" text-anchor="middle" fill="var(--accent)" font-family="var(--font-mono)" font-size="13" font-weight="600">rax</text>
<line x1="104" y1="34" x2="104" y2="86" stroke="var(--border-strong)"/>
<text x="152" y="65" text-anchor="middle" fill="var(--text)" font-family="var(--font-mono)" font-size="13">133700</text>
<text x="110" y="22" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-sans)" font-size="11">Register (pointer)</text>

<path d="M204 60 C248 60, 260 60, 312 60" stroke="var(--accent)" stroke-width="1.8"/>
<polygon points="312,55 322,60 312,65" fill="var(--accent)"/>
<text x="260" y="48" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="11">[rax]</text>

<rect x="328" y="34" width="212" height="52" rx="8" fill="var(--bg-elev)" stroke="var(--green)" stroke-width="1.5"/>
<text x="384" y="65" text-anchor="middle" fill="var(--text-secondary)" font-family="var(--font-mono)" font-size="13">133700</text>
<line x1="436" y1="34" x2="436" y2="86" stroke="var(--border-strong)"/>
<text x="488" y="65" text-anchor="middle" fill="var(--green)" font-family="var(--font-mono)" font-size="14" font-weight="700">42</text>
<text x="434" y="22" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-sans)" font-size="11">Memory (address | contents)</text>
</svg>
<div class="diagram-caption"><code>mov rdi, [rax]</code> follows <code>133700</code> and loads <code>42</code> into <code>rdi</code>.</div>
</div>

::: info Key Mental Model — Data Has No Built-In Type
<p>
Registers are truly <strong>general purpose</strong>. The CPU doesn't tag <code>rax</code> as "syscall number" or "pointer" or "integer."
</p>
<ul>
<li>If <code>rax</code> holds <code>133700</code> and you run <code>mov rdi, rax</code>, the CPU copies the number <code>133700</code>.</li>
<li>If <code>rax</code> holds <code>133700</code> and you run <code>mov rdi, [rax]</code>, the CPU treats <code>133700</code> as an address and reads memory.</li>
</ul>
:::

## 4. Dereferencing a Register Into Itself {#self-deref}

<p>
A register can be both the pointer being read and the destination being overwritten:
</p>

```asm [asm — overwriting a pointer with the value it pointed to]
mov rax, 133700   ; rax is now 133700 (an address)
mov rax, [rax]    ; reads memory[133700] into rax → rax is now 42!
```

<p>
This works with any general-purpose register — for example <code>mov rdi, [rdi]</code> replaces an address in <code>rdi</code> with the secret value stored there, ready for <code>exit</code>.
</p>

## 5. Dereferencing With Offsets {#offsets}

<p>
Often a pointer points to the <em>start</em> of a block of data, and the piece you want sits a few bytes further down. Add an <strong>offset</strong> (measured in <strong>bytes</strong>) inside the brackets:
</p>

```asm [asm — reading bytes past a base pointer]
mov rax, [rdi+1]   ; read starting 1 byte after address rdi
mov rdi, [rdi+8]   ; read starting 8 bytes after address rdi
```

<p>
Because every address labels exactly <strong>1 byte</strong>, moving forward by 1 jumps 1 byte, and skipping past an 8-byte (64-bit) value means adding an offset of <code>8</code>.
</p>

## 6. Stored Addresses &amp; Double Dereference {#double-deref}

<p>
Because a memory address is just a number, <strong>memory itself can store an address</strong> (a "pointer to a pointer"). Think of finding a friend's address written on a sticky note inside your own house, then driving to that second house.
</p>

<div class="diagram">
<svg width="650" height="126" viewBox="0 0 650 126" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="12" y="38" width="136" height="50" rx="8" fill="var(--bg-elev)" stroke="var(--accent)" stroke-width="1.5"/>
<text x="44" y="68" text-anchor="middle" fill="var(--accent)" font-family="var(--font-mono)" font-size="12" font-weight="600">rax</text>
<line x1="74" y1="38" x2="74" y2="88" stroke="var(--border-strong)"/>
<text x="111" y="68" text-anchor="middle" fill="var(--text)" font-family="var(--font-mono)" font-size="12">133700</text>

<path d="M150 63 H204" stroke="var(--accent)" stroke-width="1.6"/>
<polygon points="204,59 212,63 204,67" fill="var(--accent)"/>
<text x="178" y="52" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="10">step 1</text>

<rect x="216" y="38" width="176" height="50" rx="8" fill="var(--bg-elev)" stroke="var(--purple)" stroke-width="1.5"/>
<text x="260" y="68" text-anchor="middle" fill="var(--text-secondary)" font-family="var(--font-mono)" font-size="12">133700</text>
<line x1="304" y1="38" x2="304" y2="88" stroke="var(--border-strong)"/>
<text x="348" y="68" text-anchor="middle" fill="var(--purple)" font-family="var(--font-mono)" font-size="12" font-weight="600">123400</text>
<text x="304" y="24" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-sans)" font-size="11">holds another address</text>

<path d="M394 63 H448" stroke="var(--purple)" stroke-width="1.6"/>
<polygon points="448,59 456,63 448,67" fill="var(--purple)"/>
<text x="422" y="52" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="10">step 2</text>

<rect x="460" y="38" width="176" height="50" rx="8" fill="var(--bg-elev)" stroke="var(--green)" stroke-width="1.5"/>
<text x="504" y="68" text-anchor="middle" fill="var(--text-secondary)" font-family="var(--font-mono)" font-size="12">123400</text>
<line x1="548" y1="38" x2="548" y2="88" stroke="var(--border-strong)"/>
<text x="592" y="68" text-anchor="middle" fill="var(--green)" font-family="var(--font-mono)" font-size="13" font-weight="700">42</text>
<text x="548" y="24" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-sans)" font-size="11">actual value</text>
</svg>
<div class="diagram-caption">Two dereferences in a row follow a pointer stored inside memory to its final target.</div>
</div>

```asm [asm — double dereference (both variants)]
; Variant A: first address is hardcoded (e.g. 567800)
mov rdi, [567800]   ; rdi = address stored at 567800
mov rdi, [rdi]      ; rdi = value stored at that second address

; Variant B: first address starts in a register (e.g. rax)
mov rdi, [rax]      ; rdi = address stored at [rax]
mov rdi, [rdi]      ; rdi = final secret value
```

::: warning Note — You Cannot Nest Brackets
<p>
x86 assembly does <strong>not</strong> allow <code>mov rdi, [[rax]]</code>. One instruction can perform at most one memory dereference — so follow pointer chains one step at a time.
</p>
:::

## Module 02 Takeaways {#summary}

<div class="table-wrap">
<table>
<thead>
<tr><th>Challenge Concept</th><th>Pattern</th></tr>
</thead>
<tbody>
<tr><td>Loading From Memory</td><td><code>mov rdi, [133700]</code> — brackets fetch contents at that address.</td></tr>
<tr><td>Dereferencing Pointers</td><td><code>mov rdi, [rax]</code> — use a register holding an address as a pointer.</td></tr>
<tr><td>Dereferencing Yourself</td><td><code>mov rdi, [rdi]</code> — replace pointer with the value it points to.</td></tr>
<tr><td>Offsets</td><td><code>mov rdi, [rdi+8]</code> — offset is measured in bytes.</td></tr>
<tr><td>Stored Addresses / Double Deref</td><td>Two steps: <code>mov rdi, [rax]</code> then <code>mov rdi, [rdi]</code>.</td></tr>
</tbody>
</table>
</div>
