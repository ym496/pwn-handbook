---
title: "01 · Your First Program"
---

<div class="doc-eyebrow">module 01 <span class="tag tag-info">5 challenges</span></div>

# Your First Program

<p class="lead">
How to give the CPU its simplest instructions, ask Linux to stop your program cleanly, pass an exit code, and turn a text <code>.s</code> assembly file into a runnable executable binary.
</p>

<div class="page-meta">
<span><strong>Source:</strong> <code>/computing-101/your-first-program/</code></span>
<span><strong>Core ideas:</strong> Registers, <code>mov</code>, <code>syscall</code>, <code>exit</code>, <code>as</code>, <code>ld</code></span>
</div>

## 1. Registers {#registers}

<p>
The CPU thinks in very simple steps: move data, change data, compare data, and act on data. Almost all data it actively works on lives inside <strong>registers</strong> — tiny, ultra-fast storage containers built straight into the CPU chip.
</p>
<p>
Because registers live physically inside the processor (so close that even the speed of light matters at GHz clock speeds), a CPU can only have a small number of them. In modern 64-bit x86 (<code>x86_64</code> / <code>amd64</code>), programs get <strong>16 general-purpose registers</strong>:
</p>

```asm [x86_64 general-purpose registers (each holds 64 bits = 8 bytes)]
rax  rbx  rcx  rdx  rsi  rdi  rbp  rsp
r8   r9   r10  r11  r12  r13  r14  r15
```

<p>
In Module 1 you meet your first three: <code>rax</code> (syscall number), <code>rdi</code> (first syscall argument, e.g. exit code), and <code>rsi</code> (another place to hold data, and later the second syscall argument).
</p>

## 2. The <code>mov</code> Instruction {#mov}

<p>
An assembly line is an <strong>instruction</strong> made of an <strong>operator</strong> (what to do) and <strong>operands</strong> (what to do it to), separated by commas. The most common instruction is <code>mov</code>:
</p>

```asm [asm — Intel syntax]
mov rax, 1337    ; sets rax to 1337
```

<ul>
<li><strong>Destination is on the left</strong> (<code>rax</code>).</li>
<li><strong>Source is on the right</strong> (<code>1337</code>).</li>
<li>Think of the comma like an equals sign: <code>rax = 1337</code>.</li>
<li>Assembly source files conventionally use the <code>.s</code> extension (or <code>.S</code>).</li>
</ul>

## 3. Intel Syntax vs. AT&amp;T Syntax {#intel-syntax}

<p>
There are two ways to write the exact same x86 instructions as text: <strong>Intel syntax</strong> (created by Intel, the company that designed x86) and <strong>AT&amp;T syntax</strong> (used by default by some GNU tools, which flips operand order and adds <code>%</code> and <code>$</code> prefixes).
</p>
<div class="split">
<div>

#### Intel Syntax (used everywhere here)

```asm
mov rax, 60
```

<p style="font-size:0.84rem; color:var(--text-secondary); margin:8px 0 0;">Destination first, no extra symbols. Reads like <code>rax = 60</code>.</p>
</div>
<div>

#### AT&amp;T Syntax (avoid)

```text
movq $60, %rax
```

<p style="font-size:0.84rem; color:var(--text-secondary); margin:8px 0 0;">Source first, noisy prefixes. Same machine bytes underneath.</p>
</div>
</div>
<p>
When assembling a file yourself with <code>as</code>, put this line at the very top of your <code>.s</code> file so the assembler expects Intel syntax without prefixes:
</p>

```asm [asm — assembler directive]
.intel_syntax noprefix
```

<p>
This is a <strong>directive</strong> (an instruction to the assembler), not a CPU instruction — it does not end up in your final program's machine code.
</p>

## 4. System Calls (<code>syscall</code>) &amp; Exiting Cleanly {#syscalls}

<p>
If your program only runs <code>mov rax, 60</code> and stops, it <strong>crashes</strong>. The CPU never magically "knows" your file ended — it keeps trying to execute whatever bytes follow in memory until it hits an invalid address.
</p>
<p>
Starting and stopping programs is managed by the <strong>Operating System</strong> (Linux). To ask the OS to do something on your behalf (anything other than pure math/data shuffling), your program uses the <code>syscall</code> instruction — like picking up the phone to place an order.
</p>
<ul>
<li>Linux has roughly <strong>330+ system calls</strong>, each identified by a number starting from <code>0</code>.</li>
<li>Put the syscall number into <strong><code>rax</code></strong>, then execute <strong><code>syscall</code></strong>.</li>
<li>The <code>exit</code> syscall number is <strong><code>60</code></strong> (<code>0x3c</code> in hex).</li>
</ul>

```asm [asm — minimal clean exit]
mov rax, 60     ; 60 = exit syscall
syscall         ; ask Linux to terminate this program
```

## 5. Exit Codes &amp; Syscall Arguments {#exit-codes}

<p>
Every process leaves behind a number called an <strong>exit code</strong> when it stops (conventionally <code>0</code> means success; non-zero means something specific or an error).
</p>
<p>
Just as the syscall number goes in <code>rax</code>, <strong>the first argument to any syscall goes in <code>rdi</code></strong>. For <code>exit</code>, that single argument is the exit code:
</p>

```asm [asm — exit with code 42]
mov rdi, 42     ; 1st argument: exit code
mov rax, 60     ; syscall number: exit
syscall         ; execute exit(42)
```

<p>
Order of setting <code>rdi</code> and <code>rax</code> does not matter — both just need the right values before <code>syscall</code> runs.
</p>

## 6. Building Executables: <code>as</code> and <code>ld</code> {#building}

<p>
Turning text assembly into a real Linux executable (ELF binary) takes two tools:
</p>

<div class="diagram">
<svg width="640" height="84" viewBox="0 0 640 84" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="8" y="16" width="136" height="52" rx="8" fill="var(--bg-elev)" stroke="var(--border-strong)" stroke-width="1.5"/>
<text x="76" y="39" text-anchor="middle" fill="var(--text)" font-family="var(--font-mono)" font-size="13" font-weight="600">program.s</text>
<text x="76" y="57" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-sans)" font-size="11">assembly text</text>

<path d="M148 42 H224" stroke="var(--accent)" stroke-width="1.5"/>
<polygon points="224,38 232,42 224,46" fill="var(--accent)"/>
<text x="188" y="32" text-anchor="middle" fill="var(--accent)" font-family="var(--font-mono)" font-size="11">as -o</text>

<rect x="236" y="16" width="144" height="52" rx="8" fill="var(--bg-elev)" stroke="var(--border-strong)" stroke-width="1.5"/>
<text x="308" y="39" text-anchor="middle" fill="var(--text)" font-family="var(--font-mono)" font-size="13" font-weight="600">program.o</text>
<text x="308" y="57" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-sans)" font-size="11">object file (binary)</text>

<path d="M384 42 H460" stroke="var(--accent)" stroke-width="1.5"/>
<polygon points="460,38 468,42 460,46" fill="var(--accent)"/>
<text x="424" y="32" text-anchor="middle" fill="var(--accent)" font-family="var(--font-mono)" font-size="11">ld -o</text>

<rect x="472" y="16" width="156" height="52" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>
<text x="550" y="39" text-anchor="middle" fill="var(--text)" font-family="var(--font-mono)" font-size="13" font-weight="600">./program</text>
<text x="550" y="57" text-anchor="middle" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="11">runnable ELF binary</text>
</svg>
<div class="diagram-caption">Two-step build pipeline: assemble first, then link into an executable.</div>
</div>

```bash [bash — assemble, link, run, inspect exit code]
# 1. Assemble text into an object file (.o)
as -o program.o program.s

# 2. Link object file(s) into an executable binary
ld -o program program.o

# 3. Run it and print the exit code stored in $?
./program
echo $?
```

<ul>
<li><code>as</code> is the <strong>assembler</strong> — turns assembly text into machine-code bytes inside an object file (<code>.o</code>). An object file cannot be run directly.</li>
<li><code>ld</code> is the <strong>linker</strong> ("link editor") — combines one or more object files into a runnable executable binary.</li>
<li><code>$?</code> is a shell variable that always holds the exit code of the <strong>last command that ran</strong>.</li>
</ul>

### Silencing the <code>_start</code> Warning {#start-label}

<p>
Without a <code>_start</code> label, <code>ld</code> prints <code>warning: cannot find entry symbol _start; defaulting to 0000000000401000</code> and simply starts at the top of your code. To define an explicit entry point cleanly:
</p>

```asm [asm — complete clean template (program.s)]
.intel_syntax noprefix
.global _start        ; make _start visible to the linker (ld)

_start:               ; label marking where execution begins
    mov rdi, 42
    mov rax, 60
    syscall
```

## 7. Moving Between Registers (<code>mov</code> Copies!) {#mov-between-regs}

<p>
You can also pass a second register as the source operand of <code>mov</code>:
</p>

```asm [asm]
mov rsi, 42
mov rdi, rsi    ; rdi becomes 42 — and rsi is STILL 42
```

::: warning Gotcha — mov Means Copy, Not Move
<p>
Despite its name, <code>mov</code> never empties or destroys the source register. After <code>mov rdi, rsi</code>, <strong>both</strong> registers hold the same value.
</p>
:::

## Module 01 Takeaways {#summary}

<div class="table-wrap">
<table>
<thead>
<tr><th>Challenge Concept</th><th>What to Remember</th></tr>
</thead>
<tbody>
<tr><td>Your First Register</td><td><code>mov rax, 60</code> — destination left, source right; 16 general-purpose registers.</td></tr>
<tr><td>Your First Syscall</td><td><code>syscall</code> calls Linux using the number in <code>rax</code>. <code>exit</code> is <code>60</code>.</td></tr>
<tr><td>Exit Codes</td><td>First syscall argument goes in <code>rdi</code>. Read it in bash via <code>echo $?</code>.</td></tr>
<tr><td>Building Executables</td><td>Add <code>.intel_syntax noprefix</code> (+ optional <code>.global _start</code> / <code>_start:</code>); run <code>as -o</code> then <code>ld -o</code>.</td></tr>
<tr><td>Moving Between Registers</td><td><code>mov rdi, rsi</code> copies <code>rsi</code> into <code>rdi</code> without clearing <code>rsi</code>.</td></tr>
</tbody>
</table>
</div>
