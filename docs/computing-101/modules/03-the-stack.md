---
title: "03 · The Stack"
---

<div class="doc-eyebrow">module 03 <span class="tag tag-info">4 challenges</span></div>

# The Stack

<p class="lead">
The scratch-space memory region every Linux program receives automatically at startup: how <code>rsp</code> points to it, how <code>argc</code> and <code>argv</code> are laid out, how to read arguments, and how <code>pop</code> works.
</p>

<div class="page-meta">
<span><strong>Source:</strong> <code>/computing-101/the-stack/</code></span>
<span><strong>Core ideas:</strong> <code>rsp</code>, <code>argc</code>/<code>argv</code>, <code>[rsp+N]</code>, <code>pop</code>, number line</span>
</div>

## 1. What Is the Stack &amp; <code>rsp</code>? {#stack-intro}

<p>
Previously, addresses were given to you (hardcoded or placed in a register). The <strong>stack</strong> is a region of memory your program <em>always</em> has automatically upon launch, used as scratch space.
</p>
<p>
The <strong><code>rsp</code> (Stack Pointer)</strong> register always holds the address of the current top of the stack. Right when Linux starts your program, <code>[rsp]</code> contains <strong><code>argc</code></strong> — the count of command-line arguments, <strong>including the program name itself</strong>.
</p>

```asm [example — counting argc]
/tmp/your-program hello world
# argc = 3  (1: "/tmp/your-program", 2: "hello", 3: "world")
mov rdi, [rsp]    ; rdi = 3
```

## 2. Stack Offsets {#stack-offsets}

<p>
You can read deeper into the stack by adding byte offsets to <code>rsp</code>. Because 64-bit numbers and memory addresses are <strong>8 bytes</strong> wide, consecutive stack slots are typically 8 bytes apart:
</p>
<ul>
<li><code>[rsp]</code> — slot 0 (byte offset <code>0</code>)</li>
<li><code>[rsp+8]</code> — slot 1 (byte offset <code>8</code>)</li>
<li><code>[rsp+16]</code> — slot 2 (byte offset <code>16</code>)</li>
<li><code>[rsp+128]</code> — 128 bytes past <code>rsp</code></li>
</ul>
<p>
Those multiples of 8 are convention — underneath, the stack is still just a contiguous sequence of individual bytes like any other region of memory.
</p>

## 3. Program Arguments on the Stack (<code>argc</code> &amp; <code>argv</code>) {#argv-layout}

<p>
Right after <code>argc</code>, Linux places <strong>pointers</strong> to each command-line argument string. Crucially, <code>[rsp+16]</code> does <em>not</em> contain the text of the argument itself — it contains the <strong>memory address</strong> where that text lives.
</p>

<div class="diagram">
<svg width="650" height="222" viewBox="0 0 650 222" fill="none" xmlns="http://www.w3.org/2000/svg">
<text x="150" y="18" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-sans)" font-size="11">Startup Stack (at /tmp/prog Hi)</text>
<!-- rsp box -->
<rect x="10" y="32" width="110" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>
<text x="65" y="55" text-anchor="middle" fill="var(--accent)" font-family="var(--font-mono)" font-size="12" font-weight="600">rsp → [rsp]</text>

<!-- stack table -->
<rect x="140" y="32" width="230" height="36" rx="0" fill="var(--bg-elev)" stroke="var(--border-strong)"/>
<text x="195" y="55" text-anchor="middle" fill="var(--text-secondary)" font-family="var(--font-mono)" font-size="12">rsp+0</text>
<line x1="248" y1="32" x2="248" y2="68" stroke="var(--border-strong)"/>
<text x="309" y="55" text-anchor="middle" fill="var(--text)" font-family="var(--font-mono)" font-size="12">2  (argc)</text>

<rect x="140" y="68" width="230" height="36" fill="var(--bg-elev)" stroke="var(--border-strong)"/>
<text x="195" y="91" text-anchor="middle" fill="var(--text-secondary)" font-family="var(--font-mono)" font-size="12">rsp+8</text>
<line x1="248" y1="68" x2="248" y2="104" stroke="var(--border-strong)"/>
<text x="309" y="91" text-anchor="middle" fill="var(--purple)" font-family="var(--font-mono)" font-size="12">ptr → argv[0]</text>

<rect x="140" y="104" width="230" height="36" fill="var(--bg-elev)" stroke="var(--green)" stroke-width="1.5"/>
<text x="195" y="127" text-anchor="middle" fill="var(--text-secondary)" font-family="var(--font-mono)" font-size="12">rsp+16</text>
<line x1="248" y1="104" x2="248" y2="140" stroke="var(--border-strong)"/>
<text x="309" y="127" text-anchor="middle" fill="var(--green)" font-family="var(--font-mono)" font-size="12" font-weight="600">ptr → argv[1]</text>

<rect x="140" y="140" width="230" height="36" fill="var(--bg-elev)" stroke="var(--border-strong)"/>
<text x="195" y="163" text-anchor="middle" fill="var(--text-secondary)" font-family="var(--font-mono)" font-size="12">rsp+24</text>
<line x1="248" y1="140" x2="248" y2="176" stroke="var(--border-strong)"/>
<text x="309" y="163" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="12">0  (NULL end)</text>

<path d="M120 50 H136" stroke="var(--accent)" stroke-width="1.5"/>
<polygon points="134,46 140,50 134,54" fill="var(--accent)"/>

<!-- arrows to strings -->
<path d="M370 86 H430" stroke="var(--purple)" stroke-width="1.5"/>
<polygon points="428,82 436,86 428,90" fill="var(--purple)"/>
<rect x="440" y="68" width="196" height="36" rx="6" fill="var(--bg-elev)" stroke="var(--purple)"/>
<text x="538" y="91" text-anchor="middle" fill="var(--text)" font-family="var(--font-mono)" font-size="12">"/tmp/prog\0"</text>

<path d="M370 122 H430" stroke="var(--green)" stroke-width="1.5"/>
<polygon points="428,118 436,122 428,126" fill="var(--green)"/>
<rect x="440" y="104" width="196" height="36" rx="6" fill="var(--green-soft)" stroke="var(--green)" stroke-width="1.5"/>
<text x="538" y="127" text-anchor="middle" fill="var(--green)" font-family="var(--font-mono)" font-size="12" font-weight="600">"Hi\0"</text>

<text x="538" y="54" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-sans)" font-size="11">Argument Strings Elsewhere in RAM</text>
<text x="325" y="204" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-sans)" font-size="11">After the NULL separator (rsp+32, ...), Linux places envp pointers (environment variables).</text>
</svg>
</div>

<p>So to read the actual bytes inside the first argument, you <strong>dereference twice</strong> (just like double dereference in Module 02):</p>

```asm [asm — read argv(1) data]
mov rdi, [rsp+16]   ; 1. load pointer to argv[1] from the stack
mov rdi, [rdi]      ; 2. follow that pointer to read the actual data
```

::: tip Remember This Offset
<p>
You will use <code>[rsp+16]</code> constantly in Modules 04, 05, and 06! Notice the difference:
</p>
<ul>
<li>When a syscall wants the <strong>address</strong> of <code>argv[1]</code> (e.g. <code>write</code>, <code>open</code>), you only dereference <strong>once</strong>: <code>mov rsi, [rsp+16]</code>.</li>
<li>When you want the <strong>characters/bytes</strong> inside <code>argv[1]</code>, you dereference <strong>twice</strong>: <code>mov rdi, [rsp+16]</code> then <code>mov rdi, [rdi]</code>.</li>
</ul>
:::

## 4. The <code>pop</code> Instruction {#pop}

<p>
<code>pop</code> is built specifically for pulling values off the top of the stack. One instruction does <strong>two things</strong>:
</p>
<ol>
<li>Reads the 8-byte value at <code>[rsp]</code> into the destination register (same as <code>mov rdi, [rsp]</code>).</li>
<li>Adds <code>8</code> to <code>rsp</code>, advancing the stack pointer to the next item.</li>
</ol>

```asm [asm — pop vs. manual equivalent]
pop rdi             ; does both lines below at once

; Equivalent to:
mov rdi, [rsp]
add rsp, 8
```

<p>
The old value is still physically sitting in memory — <code>rsp</code> simply moved past it, so as far as the stack is concerned, it has been removed. (Its opposite, <code>push</code>, subtracts <code>8</code> from <code>rsp</code> and writes a value to <code>[rsp]</code> — covered in Modules 04 and 06.)
</p>

## 5. Stack Addresses as a Number Line {#number-line}

<p>
Vertical stack diagrams sometimes feel upside-down. It is much easier to think of stack addresses as a normal left-to-right number line:
</p>
<div class="diagram">
<svg width="650" height="96" viewBox="0 0 650 96" fill="none" xmlns="http://www.w3.org/2000/svg">
<text x="16" y="20" fill="var(--text-muted)" font-family="var(--font-sans)" font-size="11">← smaller addresses (empty space / pushes go here)</text>
<text x="634" y="20" text-anchor="end" fill="var(--text-muted)" font-family="var(--font-sans)" font-size="11">larger addresses (kernel launch data) →</text>

<line x1="20" y1="50" x2="630" y2="50" stroke="var(--border-strong)" stroke-width="2"/>

<circle cx="95" cy="50" r="4" fill="var(--text-muted)"/>
<text x="95" y="74" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="12">rsp-0x10</text>

<circle cx="210" cy="50" r="4" fill="var(--text-muted)"/>
<text x="210" y="74" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="12">rsp-0x08</text>

<circle cx="325" cy="50" r="7" fill="var(--accent)"/>
<text x="325" y="76" text-anchor="middle" fill="var(--accent)" font-family="var(--font-mono)" font-size="13" font-weight="700">rsp (argc)</text>

<circle cx="440" cy="50" r="4" fill="var(--green)"/>
<text x="440" y="74" text-anchor="middle" fill="var(--green)" font-family="var(--font-mono)" font-size="12">rsp+0x08</text>

<circle cx="555" cy="50" r="4" fill="var(--green)"/>
<text x="555" y="74" text-anchor="middle" fill="var(--green)" font-family="var(--font-mono)" font-size="12">rsp+0x10</text>
</svg>
</div>
<ul>
<li><strong>Positive offsets</strong> (<code>[rsp+8]</code>, <code>[rsp+16]</code>) read larger addresses — where Linux placed <code>argv</code> and launch data.</li>
<li><strong>Negative offsets</strong> (<code>[rsp-8]</code>, <code>[rsp-16]</code>) read smaller addresses — where future <code>push</code>es grow downward.</li>
</ul>

## Module 03 Takeaways {#summary}

<div class="table-wrap">
<table>
<thead>
<tr><th>Challenge Concept</th><th>What to Remember</th></tr>
</thead>
<tbody>
<tr><td>The Stack</td><td><code>[rsp]</code> holds <code>argc</code> (number of args including program name).</td></tr>
<tr><td>Stack Offsets</td><td><code>[rsp+N]</code> reads <code>N</code> bytes past <code>rsp</code> (8-byte slots: 0, 8, 16, …).</td></tr>
<tr><td>Program Arguments</td><td><code>[rsp+8]</code> = <code>argv[0]</code> pointer; <code>[rsp+16]</code> = <code>argv[1]</code> pointer. Double deref to read text.</td></tr>
<tr><td>Popping</td><td><code>pop rdi</code> reads <code>[rsp]</code> into <code>rdi</code> and advances <code>rsp += 8</code>.</td></tr>
<tr><td>Number Line</td><td>Pushes move left (smaller address); startup data sits at <code>rsp</code> and right (larger address).</td></tr>
</tbody>
</table>
</div>
