---
title: "06 · Output and Input"
---

<div class="doc-eyebrow">module 06 <span class="tag tag-info">8 challenges</span></div>

# Output and Input

<p class="lead">
Talking to the terminal and the filesystem directly through Linux system calls: file descriptors, <code>write</code>, <code>read</code>, <code>open</code>, chaining syscalls, saving return values, building strings on the stack with <code>BYTE PTR</code>, and storing strings cleanly with <code>.asciz</code> + RIP-relative <code>lea</code>.
</p>

<div class="page-meta">
<span><strong>Source:</strong> <code>/computing-101/hello-hackers/</code></span>
<span><strong>Syscalls:</strong> <code>read</code> (0), <code>write</code> (1), <code>open</code> (2), <code>exit</code> (60)</span>
</div>

## 1. File Descriptors (FDs) {#fds}

<p>
Every Linux process automatically starts with three numbered communication channels called <strong>File Descriptors (FDs)</strong>:
</p>
<div class="table-wrap">
<table>
<thead>
<tr><th>FD</th><th>Name</th><th>Purpose</th></tr>
</thead>
<tbody>
<tr><td><code>0</code></td><td>Standard Input (<code>stdin</code>)</td><td>Incoming input (keyboard, piped data, redirected file).</td></tr>
<tr><td><code>1</code></td><td>Standard Output (<code>stdout</code>)</td><td>Normal program output printed to the terminal.</td></tr>
<tr><td><code>2</code></td><td>Standard Error (<code>stderr</code>)</td><td>Error messages.</td></tr>
<tr><td><code>3, 4, …</code></td><td>Opened files</td><td>Assigned incrementally each time you call <code>open</code>.</td></tr>
</tbody>
</table>
</div>

## 2. Syscall Argument Order (Watch <code>rdi</code> vs <code>rdx</code>!) {#abi}

<div class="table-wrap">
<table>
<thead>
<tr><th>Register</th><th>Role</th><th>Mnemonic</th></tr>
</thead>
<tbody>
<tr><td><code>rax</code></td><td><strong>Syscall number</strong> on entry · <strong>Return value</strong> on exit</td><td>A = Action / Answer</td></tr>
<tr><td><code>rdi</code></td><td><strong>1st argument</strong></td><td>"<strong>i</strong>nitial" argument</td></tr>
<tr><td><code>rsi</code></td><td><strong>2nd argument</strong></td><td>"<strong>s</strong>econd" argument</td></tr>
<tr><td><code>rdx</code></td><td><strong>3rd argument</strong></td><td>"<strong>x</strong>tra" argument (easy to mix up with <code>rdi</code>!)</td></tr>
</tbody>
</table>
</div>

## 3. Writing Output — <code>write</code> (Syscall 1) {#write}

<p>
Switching from your program into the Linux kernel for a syscall is relatively slow, so instead of sending one character per syscall, <code>write</code> takes a <strong>memory address</strong> and a <strong>byte count</strong>:
</p>

```text
write(fd, memory_address, byte_count)
```

```asm [asm — write argv(1) (1 byte, or 64 bytes for strings) to stdout]
mov rdi, 1          ; arg 1: fd = 1 (stdout; 2 for stderr)
mov rsi, [rsp+16]   ; arg 2: pointer to argv[1] text (single deref!)
mov rdx, 64         ; arg 3: how many bytes to write (1 for 1 char, 64 for 64)
mov rax, 1          ; syscall 1 = write
syscall
```

<p>
Notice we load <code>rsi</code> with <strong>one</strong> dereference (<code>mov rsi, [rsp+16]</code>) because <code>write</code> wants the <em>address</em> of the text, not the characters stuffed into <code>rsi</code>.
</p>

## 4. Chaining Syscalls {#chaining}

<p>
Calling <code>write</code> without calling <code>exit</code> afterwards still crashes after printing. To chain syscalls, simply set up the registers for the next syscall right after the previous <code>syscall</code> instruction:
</p>

```asm [asm — write then cleanly exit(42)]
; 1. write(1, argv[1], 64)
mov rdi, 1
mov rsi, [rsp+16]
mov rdx, 64
mov rax, 1
syscall

; 2. exit(42)
mov rdi, 42
mov rax, 60
syscall
```

## 5. Reading Input — <code>read</code> (Syscall 0) {#read}

<p>
<code>read</code> uses the exact same argument shape as <code>write</code>, just with syscall number <strong><code>0</code></strong>:
</p>

```bash
read(fd, buffer_address, max_bytes_to_read)
```

<p>
You must give <code>read</code> a <strong>valid, writable memory address</strong> to store incoming bytes (ASCII encoded — e.g. <code>'H'</code> = <code>0x48</code>, <code>'E'</code> = <code>0x45</code>, <code>'L'</code> = <code>0x4c</code>, <code>'O'</code> = <code>0x4f</code>). The stack pointer <strong><code>rsp</code></strong> already points to writable memory!
</p>

### Saving <code>read</code>'s Return Value (Reading Exactly) {#read-exact}

<p>
Usually you don't know the exact input length ahead of time. Ask <code>read</code> for a comfortably large number (like <code>128</code> or <code>256</code>). When <code>read</code> finishes, Linux puts the <strong>actual number of bytes read into <code>rax</code></strong>.
</p>

::: warning Critical Ordering Rule
<p>
Save <code>rax</code> into <code>rdx</code> (<code>mov rdx, rax</code>) <strong>before</strong> you overwrite <code>rax</code> with <code>1</code> for the <code>write</code> syscall!
</p>
:::

```asm [asm — read from stdin into stack, write exact count to stdout, exit(42)]
; 1. read(0, rsp, 128)
mov rdi, 0          ; fd = 0 (stdin)
mov rsi, rsp        ; buffer = rsp itself (writable!)
mov rdx, 128        ; max bytes
mov rax, 0          ; syscall 0 = read
syscall             ; rax now holds ACTUAL bytes read

; 2. write(1, rsp, bytes_read)
mov rdx, rax        ; MUST happen before mov rax, 1!
mov rdi, 1          ; fd = 1 (stdout)
mov rsi, rsp        ; same buffer
mov rax, 1          ; syscall 1 = write
syscall

; 3. exit(42)
mov rdi, 42
mov rax, 60
syscall
```

## 6. Opening Files — <code>open</code> (Syscall 2) {#open}

<p>
To read a file on disk, first ask Linux to open it. <code>open</code> takes a pointer to a null-terminated filename string and a flags mode (<code>0</code> = read-only), and returns a <strong>brand-new file descriptor in <code>rax</code></strong> (usually <code>3</code>, since 0/1/2 are taken):
</p>
<div class="table-wrap">
<table>
<thead>
<tr><th>Register</th><th>Value for <code>open</code></th></tr>
</thead>
<tbody>
<tr><td><code>rax</code></td><td><code>2</code> (syscall number for <code>open</code>)</td></tr>
<tr><td><code>rdi</code></td><td>Pointer to filename string in memory (null-terminated)</td></tr>
<tr><td><code>rsi</code></td><td><code>0</code> (read-only mode)</td></tr>
<tr><td><em>return</em> <code>rax</code></td><td>New FD (<code>3+</code>), or <code>-1</code> if opening failed</td></tr>
</tbody>
</table>
</div>

```asm [asm — open(argv(1)) → read(fd) → write(exact) → exit(42)]
; 1. open(argv[1], 0)
mov rdi, [rsp+16]   ; pointer to filename string
mov rsi, 0          ; read-only
mov rax, 2          ; syscall 2 = open
syscall             ; rax = new fd

; 2. read(fd, rsp, 128)
mov rdi, rax        ; move returned fd into rdi BEFORE overwriting rax!
mov rsi, rsp
mov rdx, 128
mov rax, 0
syscall             ; rax = bytes read

; 3. write(1, rsp, bytes_read) + 4. exit(42)
mov rdx, rax
mov rdi, 1
mov rsi, rsp
mov rax, 1
syscall

mov rdi, 42
mov rax, 60
syscall
```

## 7. Hardcoding Strings on the Stack — <code>BYTE PTR</code> &amp; Null Terminator {#stack-string}

<p>
When no argument is given, you can build a string like <code>"/flag"</code> directly on writable stack memory, one byte at a time:
</p>

```asm [asm — writing "/flag\0" onto the stack]
mov BYTE PTR [rsp],   '/'   ; 0x2f
mov BYTE PTR [rsp+1], 'f'   ; 0x66
mov BYTE PTR [rsp+2], 'l'   ; 0x6c
mov BYTE PTR [rsp+3], 'a'   ; 0x61
mov BYTE PTR [rsp+4], 'g'   ; 0x67
mov BYTE PTR [rsp+5], 0     ; null terminator ('\0')!

mov rdi, rsp                ; rdi points to "/flag\0"
mov rsi, 0
mov rax, 2
syscall
```

<ul>
<li><strong><code>BYTE PTR</code> (size directive):</strong> when writing an immediate value into memory (<code>[rsp]</code>), the assembler doesn't know whether you want 1, 2, 4, or 8 bytes. <code>BYTE PTR</code> tells it "exactly 1 byte."</li>
<li><strong>Single quotes (<code>'f'</code>):</strong> convenient syntax for a character's 1-byte ASCII code (e.g. <code>'f'</code> = <code>0x66</code>, <code>'/'</code> = <code>0x2f</code>).</li>
<li><strong>Null byte (<code>0</code> / <code>\0</code>):</strong> tells Linux where the string ends. Without it, <code>open</code> keeps reading garbage bytes off the stack!</li>
</ul>

## 8. Storing Strings With <code>.asciz</code> &amp; RIP-Relative <code>lea</code> {#rip-relative}

<p>
Writing long strings byte by byte is tedious and error-prone. A cleaner way is to place the string <strong>after</strong> your <code>exit</code> syscall (so the CPU never tries to execute it as code!) using the <strong><code>.asciz</code></strong> directive, which emits the characters plus the trailing <code>0</code> byte automatically.
</p>

```asm [asm — RIP-relative string loading]
.intel_syntax noprefix
.global _start
_start:
    lea rdi, [rip+path]   ; load the ADDRESS of path into rdi
    mov rsi, 0
    mov rax, 2
    syscall               ; open("/flag", 0)
    ; ... read, write, exit(42) ...
    mov rax, 60
    syscall

path:
    .asciz "/flag"        ; never executed; includes trailing '\0'
```

<div class="split">
<div>

#### Why not <code>mov rdi, path</code>?

<p style="font-size:0.86rem; color:var(--text-secondary); margin:0;">
Modern programs can be loaded at <strong>random memory addresses</strong> (for security). Hardcoding an absolute address breaks when the program moves.
</p>
</div>
<div>

#### Why not <code>mov rdi, [rip+path]</code>?

<p style="font-size:0.86rem; color:var(--text-secondary); margin:0;">
<code>mov</code> <em>reads</em> the 8 bytes inside <code>"/flag\0.."</code> into <code>rdi</code> instead of its address. <code>open</code> needs the <strong>address</strong>, not the letters!
</p>
</div>
</div>

::: info How lea rdi, [rip+path] Works
<p>
<strong><code>lea</code> (Load Effective Address)</strong> computes the address inside <code>[...]</code> and stores <em>that address itself</em> in <code>rdi</code> — without reading memory. Because it calculates relative to <code>rip</code> (the address of the next instruction), it works no matter where in memory the program is loaded!
</p>
:::

## 9. Debugging I/O Syscalls {#debugging}

<ul>
<li>Run <code>strace ./program</code> to verify every syscall's arguments and return value.</li>
<li>If <code>open</code> returns <code>-1</code> → double-check your filename pointer or null byte.</li>
<li>If <code>read</code> returns <code>0</code> → check the FD passed in <code>rdi</code> (did you copy <code>open</code>'s <code>rax</code> into <code>rdi</code>?).</li>
<li>In GDB, run <code>x/s $rsp</code> to verify the string you constructed on the stack.</li>
</ul>
