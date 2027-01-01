---
title: "07 · Control Flow"
---

<div class="doc-eyebrow">module 07 <span class="tag tag-info">14 challenges</span></div>

# Control Flow

<p class="lead">
Making decisions, branching, reversing passwords, jump tables, and loops — followed by the remaining 6 challenges (shared libraries, <code>call</code>/<code>ret</code>, function pointers, and calling conventions) so you have the full map ready when you resume.
</p>

<div class="page-meta">
<span><strong>Source:</strong> <code>/computing-101/control-flow/</code></span>
<span><strong>Core ideas:</strong> <code>cmp</code>, flags, jumps, loops, shared libraries, <code>call</code>/<code>ret</code>, ABI</span>
</div>

## 1. Comparing Values — <code>cmp</code> &amp; the Zero Flag (ZF) {#cmp}

<p>
<code>cmp a, b</code> compares two values by internally computing <strong><code>a - b</code></strong>. It does <strong>not</strong> modify <code>a</code> or store the numeric difference anywhere — instead it updates the CPU's internal flag bits.
</p>
<p>
The flag you use first is the <strong>Zero Flag (ZF)</strong>:
</p>
<ul>
<li>If <code>a == b</code>, then <code>a - b = 0</code> → <strong>ZF becomes <code>1</code></strong>.</li>
<li>If <code>a != b</code>, then <code>a - b ≠ 0</code> → <strong>ZF becomes <code>0</code></strong>.</li>
</ul>

```asm [asm — valid & invalid cmp operands]
cmp rdi, 42                 ; OK: register vs immediate
cmp QWORD PTR [rsp], 42     ; OK: memory vs immediate (needs size!)
; cmp [rax], [rbx]          ; INVALID: at most ONE memory operand!
```

## 2. Capturing Flags — <code>setz</code>, <code>setnz</code> &amp; Partial Register <code>dil</code> {#setz}

<p>
You cannot <code>mov</code> flags straight into a register. Instead, x86 has "set on condition" instructions that write <code>0</code> or <code>1</code> into a <strong>1-byte (8-bit)</strong> destination:
</p>
<ul>
<li><strong><code>setz dst</code></strong> ("set if zero") — writes <code>1</code> if ZF = 1 (equal), else <code>0</code>.</li>
<li><strong><code>setnz dst</code></strong> ("set if not zero") — opposite: writes <code>1</code> if ZF = 0 (not equal), else <code>0</code>.</li>
</ul>
<p>
Because <code>setz</code> only writes <strong>1 byte</strong>, you target a 1-byte slice (low byte) of a 64-bit register: <strong><code>dil</code></strong> is the lowest 8 bits of <code>rdi</code> (and <strong><code>al</code></strong> is the lowest 8 bits of <code>rax</code>).
</p>

```asm [asm — exit 1 if argc == 42, else 0]
cmp QWORD PTR [rsp], 42   ; compare argc with 42
setz dil                  ; dil = 1 if equal, 0 otherwise
mov rax, 60
syscall                   ; Linux reports low 8 bits of rdi as exit status
```

::: info Why Modifying Only dil Works for exit
<p>
<code>setz dil</code> leaves the upper 7 bytes of <code>rdi</code> untouched — and that's fine here because Linux process exit statuses only use the <strong>low 8 bits</strong> of <code>rdi</code> (values <code>0–255</code>). Note: if you instead index a table using <code>rax</code> after writing <code>al</code>, you <strong>must</strong> zero <code>rax</code> first! (See <a href="#jump-tables">Jump Tables</a> below.)
</p>
:::

## 3. Comparing Characters (<code>BYTE PTR</code>) {#cmp-chars}

<p>
To inspect one character of <code>argv[1]</code>, load the pointer from <code>[rsp+16]</code> into a register, then compare 1 byte with <code>BYTE PTR</code>:
</p>

```asm [asm — check if argv(1)(0) == 'p']
mov rax, [rsp+16]         ; rax = pointer to argv[1]
cmp BYTE PTR [rax], 'p'   ; compare 1 byte against ASCII 'p' (0x70)
setz dil                  ; 1 if 'p', 0 otherwise
mov rax, 60
syscall
```

## 4. Conditional Jumps &amp; Labels — <code>je</code>, <code>jne</code> {#cond-jumps}

<p>
When you want your program to run completely different blocks of code based on a comparison, use conditional jumps instead of <code>setz</code>:
</p>
<ul>
<li><strong><code>jne label</code></strong> (Jump if Not Equal) — jumps when <strong>ZF = 0</strong>.</li>
<li><strong><code>je label</code></strong> (Jump if Equal) — jumps when <strong>ZF = 1</strong>.</li>
<li><strong>"Take the branch"</strong> = jump happens. <strong>"Fall through"</strong> = jump does not happen; CPU runs the very next line.</li>
<li><strong>Labels</strong> (like <code>fail:</code>, <code>success:</code>, <code>loop:</code>) generate zero CPU bytes — they just name an address for jumps.</li>
</ul>

<div class="diagram">
<svg width="620" height="150" viewBox="0 0 620 150" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="16" y="48" width="166" height="54" rx="8" fill="var(--bg-elev)" stroke="var(--accent)" stroke-width="1.5"/>
<text x="99" y="72" text-anchor="middle" fill="var(--text)" font-family="var(--font-mono)" font-size="11.5">cmp [rax], 'p'</text>
<text x="99" y="89" text-anchor="middle" fill="var(--accent)" font-family="var(--font-mono)" font-size="11.5">jne fail</text>

<!-- fall-through -->
<path d="M182 65 H300" stroke="var(--green)" stroke-width="1.6"/>
<polygon points="298,61 306,65 298,69" fill="var(--green)"/>
<text x="242" y="54" text-anchor="middle" fill="var(--green)" font-family="var(--font-sans)" font-size="11">equal (ZF=1): fall through</text>
<rect x="310" y="34" width="290" height="44" rx="8" fill="var(--green-soft)" stroke="var(--green)"/>
<text x="455" y="61" text-anchor="middle" fill="var(--green)" font-family="var(--font-mono)" font-size="12">success:  exit(0)</text>

<!-- branch taken -->
<path d="M182 86 C230 86, 230 112, 300 112" stroke="var(--red)" stroke-width="1.6"/>
<polygon points="298,108 306,112 298,116" fill="var(--red)"/>
<text x="234" y="128" text-anchor="middle" fill="var(--red)" font-family="var(--font-sans)" font-size="11">not equal (ZF=0): branch</text>
<rect x="310" y="90" width="290" height="44" rx="8" fill="var(--red-soft)" stroke="var(--red)"/>
<text x="455" y="117" text-anchor="middle" fill="var(--red)" font-family="var(--font-mono)" font-size="12">fail:     exit(1)</text>
</svg>
</div>

```asm [asm — branching success (fall-through) vs fail label]
mov rax, [rsp+16]
cmp BYTE PTR [rax], 'p'
jne fail            ; jump over success if NOT 'p'

success:
    mov rdi, 0      ; Linux convention: 0 = success
    mov rax, 60
    syscall

fail:
    mov rdi, 1      ; non-zero = failure
    mov rax, 60
    syscall
```

## 5. Comparing Strings (Byte-by-Byte Chaining) {#cmp-strings}

<p>
Strings are contiguous bytes in memory: <code>[rax]</code>, <code>[rax+1]</code>, <code>[rax+2]</code>, … To check a whole string, chain <code>cmp</code> / <code>jne</code> pairs all jumping to the same <code>fail</code> label — bailing out on the first mismatch:
</p>

```asm [asm — check if argv(1) starts with "pwn"]
mov rax, [rsp+16]

cmp BYTE PTR [rax],   'p'
jne fail
cmp BYTE PTR [rax+1], 'w'
jne fail
cmp BYTE PTR [rax+2], 'n'
jne fail
; falls through to success: exit(0)
```

## 6. Reverse Engineering a Password &amp; the SUID Caveat {#reverse-password}

<p>
When disassembling a compiled password checker with <code>objdump -d -M intel /challenge/reverse-me</code>, character checks appear with <strong>hex ASCII values</strong> instead of quoted letters — e.g. <code>cmp BYTE PTR [rax], 0x70</code> means <code>'p'</code>.
</p>
<ul>
<li>Use <strong><code>man ascii</code></strong> in your terminal for the complete hex ↔ character table.</li>
<li>Read each <code>cmp</code> offset carefully in order to reconstruct the full string.</li>
</ul>

::: danger Warning — Debugging Drops SUID Privileges
<p>
A <strong>SUID binary</strong> runs with elevated privileges so it can read <code>/flag</code>. Running it <strong>under GDB drops those privileges</strong>, so <code>open("/flag")</code> inside will silently fail. Use <code>objdump</code>/<code>gdb</code> to find the answer, then run the binary <strong>directly in your shell</strong> to get the flag.
</p>
:::

## 7. Conditionals Without Conditionals — Jump Tables (<code>switch</code>) {#jump-tables}

<p>
Instead of writing 256 <code>cmp</code>/<code>jne</code> pairs, programs often store a <strong>jump table</strong>: an array of 8-byte code addresses in memory, indexed directly by the input byte (<code>0–255</code>):
</p>

```asm [asm — jump table / switch pattern]
mov rax, 0                      ; zero ALL 64 bits first!
mov al, BYTE PTR [rcx]          ; load byte (0–255) into low byte
mov rax, [rax*8+0x1234000]      ; read entry[byte] (each entry is 8 bytes)
jmp rax                         ; unconditional jump to that target address
```

<ul>
<li><strong>Why zero <code>rax</code> first?</strong> Writing to <code>al</code> leaves the upper 56 bits unchanged — zeroing <code>rax</code> guarantees <code>rax</code> holds only <code>0–255</code>.</li>
<li><strong>Why <code>*8</code>?</strong> Each stored address in the table is 8 bytes (64 bits) wide.</li>
<li><strong>Inspecting the table in GDB</strong> (<code>objdump</code> tries to decode table data as garbage instructions — use GDB instead!):</li>
</ul>

```bash [gdb — dump & decode a 256-entry jump table]
(gdb) starti A                  # supply a placeholder argv[1]
(gdb) x/256a 0x1337000          # print all 256 8-byte addresses
# Find the slot whose target address differs, e.g. slot 0x1337310
# Byte value = (slot_addr - table_base) / 8
# (0x1337310 - 0x1337000) / 8 = 0x310 / 8 = 98 = 'b'
```

## 8. Recognizing &amp; Writing Loops (<code>jmp</code>, <code>inc</code>) {#loops}

<p>
<strong><code>jmp target</code></strong> is an <em>unconditional</em> jump — it always jumps regardless of flags. Jumping <strong>backward</strong> to an earlier label creates a <strong>loop</strong> (the building block of every <code>for</code> and <code>while</code> loop).
</p>
<p>Every loop tracks three things: (1) <strong>where</strong> the current work is, (2) <strong>progress</strong> (counter/pointer), and (3) a <strong>stop condition</strong> (for strings, the null byte <code>0x0</code>).</p>

```asm [asm — pattern 1: comparing two strings in a loop]
loop:
    mov al, BYTE PTR [rsi]      ; next password char
    cmp al, BYTE PTR [rdi]      ; match argv[1] char?
    jne fail                    ; mismatch → stop
    cmp al, 0x0                 ; hit null terminator?
    je  success                 ; yes → full string matched!
    inc rdi                     ; rdi = rdi + 1 (next char)
    inc rsi                     ; rsi = rsi + 1 (next char)
    jmp loop                    ; repeat!
```

```asm [asm — pattern 2: computing strlen(argv(1))]
    mov rax, [rsp+16]           ; pointer to current char
    mov rdi, 0                  ; length counter = 0
loop:
    cmp BYTE PTR [rax], 0       ; end of string?
    je  done                    ; handles empty string too → exits 0
    inc rdi                     ; counter++
    inc rax                     ; move to next byte
    jmp loop
done:
    mov rax, 60
    syscall                     ; exit(length)
```

<!-- PART 2: CHECKPOINT -->
## 9. Writing a Shared Library (<code>.so</code>) &amp; <code>call</code> {#shared-lib}

<p>
Instead of a standalone executable starting at <code>_start</code>, a <strong>shared library (<code>.so</code>)</strong> contains functions that another program (the <strong>caller</strong>) loads at runtime (e.g. via <code>dlopen</code>) and calls. Your function is the <strong>callee</strong>.
</p>
<ul>
<li><strong><code>call &lt;target&gt;</code></strong> does two things:
<ol>
<li>Pushes the address of the <strong>next instruction</strong> (the <strong>return address</strong>) onto the stack.</li>
<li>Jumps to <code>&lt;target&gt;</code>.</li>
</ol>
</li>
<li>Expose your function name with <code>.global solve</code> + <code>solve:</code> (just like <code>_start</code>).</li>
<li>Link with <strong><code>-shared</code></strong> to build a <code>.so</code> file:</li>
</ul>

```bash [bash — build & debug a shared library]
as -o your-solve.o your-solve.s
ld -shared -o your-solve.so your-solve.o

# Debug the native harness directly (don't load Python /challenge/check in gdb!)
gdb --args /challenge/harness your-solve.so
(gdb) run
```

<p>
<strong>Function arguments match syscall argument registers:</strong> 1st arg in <code>rdi</code>, 2nd arg in <code>rsi</code> (etc.). So in #9, <code>rdi</code> holds a buffer pointer and <code>rsi</code> holds its length — shuffle them carefully before calling <code>write(1, buf, len)</code> (where <code>rdi=1</code>, <code>rsi=buf</code>, <code>rdx=len</code>)! You can also add a temporary <code>_start</code> that pushes test bytes (e.g. <code>0x41414141</code>), calls <code>solve</code>, and link normally (without <code>-shared</code>) to step through in GDB.
</p>

## 10. Returning a Value — <code>ret</code> &amp; <code>rax</code> {#call-ret}

<p>
Instead of terminating the whole process with <code>exit</code>, a normal callee hands control back with <strong><code>ret</code></strong> — the exact opposite of <code>call</code>:
</p>
<ul>
<li><code>call</code> pushes the return address and jumps in.</li>
<li><code>ret</code> <strong>pops</strong> that saved return address off the stack and jumps back to it.</li>
<li>By Linux x86-64 convention, a function's <strong>return value goes in <code>rax</code></strong> (same register syscalls use for their result!).</li>
</ul>

```asm [asm — returning rdi back to caller]
solve:
    mov rax, rdi    ; put return value in rax
    ret             ; pop return address & return
```

## 11. Calling Through a Function Pointer {#fn-ptr}

<p>
A <strong>function pointer</strong> is just a 64-bit memory address pointing to code. You can call it directly from a register:
</p>

```asm [asm — indirect call & avoiding rdi collision]
; #11: callback with no arguments (pointer is in rdi)
call rdi

; #12: callback expecting 1337 as its 1st arg (rdi!)
mov rax, rdi        ; save function pointer out of rdi first!
mov rdi, 1337       ; now rdi is free for the argument
call rax            ; call the saved address
```

<p>
Notice the collision lesson: because every function shares the same 16 registers, overwriting <code>rdi</code> with <code>1337</code> before saving the pointer would crash by trying to execute code at address <code>1337</code>!
</p>

## 12. Calling Convention: Caller-Saved vs. Callee-Saved {#calling-conv}

<p>
So separately-written functions can cooperate without clobbering each other's data, the x86-64 System V <strong>calling convention</strong> splits registers into two contracts:
</p>
<div class="table-wrap">
<table>
<thead>
<tr><th>Group</th><th>Registers</th><th>Whose Job to Preserve?</th></tr>
</thead>
<tbody>
<tr>
<td><strong>Caller-saved</strong> (volatile)</td>
<td><code>rax</code>, <code>rcx</code>, <code>rdx</code>, <code>rsi</code>, <code>rdi</code>, <code>r8</code>, <code>r9</code>, <code>r10</code>, <code>r11</code></td>
<td><strong>The caller</strong> — any function you <code>call</code> may freely overwrite these. If you still need them after the call, <code>push</code> before <code>call</code> and <code>pop</code> after (in <strong>reverse</strong> order!).</td>
</tr>
<tr>
<td><strong>Callee-saved</strong> (non-volatile)</td>
<td><code>rbx</code>, <code>rbp</code>, <code>r12</code>, <code>r13</code>, <code>r14</code>, <code>r15</code></td>
<td><strong>The callee</strong> — if your function modifies any of these, you must <code>push</code> them at function entry and <code>pop</code> them back before <code>ret</code>.</td>
</tr>
</tbody>
</table>
</div>

::: tip LIFO Reminder for Push / Pop
<p>
Always <code>pop</code> in the <strong>exact reverse order</strong> of your <code>push</code>es! If you do <code>push rbx; push rbp</code>, you must restore with <code>pop rbp; pop rbx</code> so each register gets its own original value back.
</p>
:::
