---
title: "05 · Software Introspection"
---

<div class="doc-eyebrow">module 05 <span class="tag tag-info">15 challenges</span></div>

# Software Introspection

<p class="lead">
How to look inside compiled binaries you did not write — reading their machine code with <code>objdump</code>, watching their system calls with <code>strace</code>, and controlling them live instruction-by-instruction with <code>gdb</code>.
</p>

<div class="page-meta">
<span><strong>Source:</strong> <code>/computing-101/introspecting/</code></span>
<span><strong>Core tools:</strong> <code>objdump</code>, <code>strace</code>, <code>gdb</code>, <code>int3</code></span>
</div>

## 1. Disassembling Programs — <code>objdump</code> {#objdump}

<p>
<strong>Disassembly</strong> converts binary machine code inside an executable back into readable assembly instructions. The foundational tool is <code>objdump</code>:
</p>

```asm [bash — disassemble in Intel syntax]
objdump -d -M intel /path/to/program
```

```text [example output]
0000000000401000 <_start>:
  401000:  48 c7 c7 39 05 00 00   mov    rdi,0x539
  401007:  48 c7 c7 00 00 00 00   mov    rdi,0
  40100e:  48 c7 c0 3c 00 00 00   mov    rax,0x3c
  401015:  0f 05                  syscall
```

<ul>
<li><code>-d</code> — disassemble executable sections (like <code>.text</code>).</li>
<li><code>-M intel</code> — <strong>always include this!</strong> Without it, <code>objdump</code> defaults to AT&amp;T syntax.</li>
<li><strong>Column 1:</strong> memory address of the instruction (e.g. <code>401000</code>).</li>
<li><strong>Column 2:</strong> raw machine-code bytes in hexadecimal (e.g. <code>0f 05</code> is <code>syscall</code>).</li>
<li><strong>Column 3:</strong> human-readable assembly instruction.</li>
<li><strong>Hexadecimal (base 16):</strong> numbers prefixed with <code>0x</code> (e.g. <code>0x3c</code> = <code>60</code> decimal, <code>0x539</code> = <code>1337</code> decimal). Values loaded into registers may later be overwritten — reading the code exposes hidden values you can't see from outside!</li>
</ul>

## 2. Tracing System Calls — <code>strace</code> {#strace}

<p>
<code>strace</code> runs a program and logs every system call it invokes, the arguments passed, and the return value:
</p>

```bash [bash]
strace /path/to/program
```

```text [example output]
execve("/tmp/your-program", ["/tmp/your-program"], 0x7ffd48ae28b0 /* 53 vars */) = 0
exit(42)                                 = ?
+++ exited with 42 +++
```

<ul>
<li>Output uses C-like syntax: <code>syscall_name(arg1, arg2, ...) = return_value</code>.</li>
<li>The very first <code>execve(...)</code> line is just how <code>strace</code> attaches and launches the program (it starts a new program — the "yin to <code>exit</code>'s yang").</li>
<li>Syscalls that leave no terminal output — like <code>alarm(seconds)</code> (syscall <strong>37</strong>, sets a kill timer in seconds) — are immediately visible in <code>strace</code>.</li>
</ul>

## 3. Starting &amp; Quitting GDB {#gdb-basics}

<p>
<strong>GDB (GNU Debugger)</strong> monitors another process live so you can pause it, inspect its code, read/change registers, and read memory.
</p>

```bash [bash / gdb]
# Launch GDB on a binary
gdb /path/to/binary

# Exit GDB (inside the (gdb) prompt)
(gdb) quit   # or simply: q
```

## 4. Starting &amp; Disassembling Inside GDB {#starti-disasm}

<p>
Loading a binary into GDB does not run it yet. Use <code>starti</code> to start the program and immediately freeze at the <strong>very first instruction</strong>, then <code>disassemble</code> to see the code:
</p>

```bash [gdb]
(gdb) starti
(gdb) disassemble
Dump of assembler code for function main:
=> 0x0000000000401000 <+0>:   mov    rdi,0x539
   0x0000000000401007 <+7>:   mov    rdi,0x0
   0x000000000040100e <+14>:  mov    rax,0x3c
   0x0000000000401015 <+21>:  syscall
```

<p>
The <code>=&gt;</code> arrow marks the instruction the CPU is about to execute next (not yet executed!).
</p>

## 5. Stepping One Instruction — <code>stepi</code> (<code>si</code>) {#stepping}

<p>
Sometimes disassembly doesn't tell you a value (for example, a censored/computed secret or a runtime value like <code>argc</code>). Execute one single instruction at a time with <code>stepi</code> (short form: <code>si</code>):
</p>

```bash [gdb]
(gdb) stepi    # or just: si
```

<p>
This executes the instruction at <code>=&gt;</code> and stops at the very next one — letting you inspect values <em>after</em> they are loaded and <em>before</em> they get overwritten!
</p>

## 6. Reading &amp; Modifying Registers in GDB {#regs-in-gdb}

<p>
Inside GDB, register names always start with a dollar sign <strong><code>$</code></strong> (e.g. <code>$rdi</code>, <code>$rax</code>, <code>$rsp</code>).
</p>

```asm [gdb — print & set registers]
# Read a register's current value
(gdb) print $rdi
$1 = 1337

# Change a register's value while paused
(gdb) set $rax = 42
(gdb) set $rdi = 1337
```

::: tip Popping Runtime Values Pattern
<p>
If a program runs <code>pop rdi</code> and then immediately clears <code>mov rdi, 0</code>: run <code>starti</code> → <code>si</code> (executes only <code>pop rdi</code>) → <code>print $rdi</code> before the next instruction wipes it.
</p>
:::

## 7. Examining Memory — <code>x</code> and Format Specifiers {#examine}

<p>
What if a secret is on the stack (or anywhere in memory) and the program never loads it into a register? Use GDB's <strong><code>x</code> (examine)</strong> command:
</p>

```asm [gdb — examining memory & following stack pointers]
(gdb) x $rsp            # value at top of stack (hex by default)
(gdb) x/d $rsp          # same value formatted as decimal
(gdb) x/a $rsp+16       # display as a memory address (pointer to argv[1])
(gdb) x/s 0x7ffc001c4750  # display null-terminated string at that address
(gdb) x/256a 0x1337000  # print 256 consecutive 8-byte addresses (jump tables!)
```

<div class="table-wrap">
<table>
<thead>
<tr><th>Command</th><th>Format</th><th>What It Shows</th></tr>
</thead>
<tbody>
<tr><td><code>x addr</code></td><td>hex (default)</td><td>Raw hexadecimal value stored at <code>addr</code>.</td></tr>
<tr><td><code>x/d addr</code></td><td>decimal</td><td>Signed decimal integer at <code>addr</code>.</td></tr>
<tr><td><code>x/a addr</code></td><td>address</td><td>8-byte pointer/address value (ideal for <code>$rsp+16</code> or tables).</td></tr>
<tr><td><code>x/s addr</code></td><td>string</td><td>Characters at <code>addr</code> read until a null byte (<code>\0</code>).</td></tr>
<tr><td><code>x/Na addr</code></td><td>N addresses</td><td>Prints <code>N</code> consecutive 8-byte addresses starting at <code>addr</code>.</td></tr>
</tbody>
</table>
</div>
<p>
To read <code>argv[1]</code> text in GDB: first run <code>x/a $rsp+16</code> to grab the pointer address, then pass that printed address to <code>x/s &lt;address&gt;</code>.
</p>

## 8. Cooperative Debugging — <code>int3</code> {#int3}

<p>
Using <code>starti</code>/<code>stepi</code> is <strong>preemptive debugging</strong> (the debugger forces stops from outside). The other model is <strong>cooperative debugging</strong>: the program itself pauses when a debugger is attached by executing the <code>int3</code> instruction (a software/program breakpoint).
</p>

```asm [asm — pause under GDB with rdi = 1337]
mov rdi, 1337
int3            ; breaks into GDB if attached
```

::: warning Outside a Debugger
<p>
If you run a binary containing <code>int3</code> directly in bash (no debugger attached), Linux prints <code>Trace/breakpoint trap</code> and terminates the program. Remove <code>int3</code> before running standalone.
</p>
:::

## 9. Running Freely, Passing Arguments &amp; Redirecting Input {#run-args}

<p>
Unlike <code>starti</code> (stops at line 1), <strong><code>run</code></strong> (short form: <strong><code>r</code></strong>) starts the program and lets it execute freely until it exits or hits a breakpoint (like <code>int3</code>).
</p>

```bash [gdb — run with arguments or redirected stdin]
# Run freely (stops only at breakpoints like int3)
(gdb) run

# Pass command-line arguments (argv[1] = "pwn", argv[2] = "test")
(gdb) run pwn test
(gdb) r pwn test

# Redirect a file into the program's stdin
(gdb) run < /challenge/secret
```

<p>
Remember also: if a program is a binary that takes args when starting paused, you can pass them to <code>starti</code> too (e.g. <code>starti A</code>) so <code>argv[1]</code> exists when you step through it!
</p>

## Module 05 Complete Workflow Cheat Sheet {#summary}

<div class="table-wrap">
<table>
<thead>
<tr><th>Goal</th><th>Command</th></tr>
</thead>
<tbody>
<tr><td>Read assembly of a binary</td><td><code>objdump -d -M intel /path/to/bin</code></td></tr>
<tr><td>Watch syscalls &amp; hidden args (e.g. <code>alarm</code>)</td><td><code>strace /path/to/bin</code></td></tr>
<tr><td>Open binary in GDB / exit</td><td><code>gdb /path/to/bin</code> · <code>quit</code> (<code>q</code>)</td></tr>
<tr><td>Start paused at instruction 1</td><td><code>starti</code> (or <code>starti arg1</code>)</td></tr>
<tr><td>Show current function's assembly</td><td><code>disassemble</code></td></tr>
<tr><td>Execute 1 instruction</td><td><code>stepi</code> (<code>si</code>)</td></tr>
<tr><td>Read / change a register</td><td><code>print $rdi</code> · <code>set $rax = 42</code></td></tr>
<tr><td>Read stack / pointer / string</td><td><code>x $rsp</code> · <code>x/d $rsp</code> · <code>x/a $rsp+16</code> · <code>x/s &lt;addr&gt;</code></td></tr>
<tr><td>Trigger breakpoint from your own code</td><td><code>int3</code> + GDB <code>run</code></td></tr>
<tr><td>Pass args / stdin in GDB</td><td><code>run arg1</code> (<code>r arg1</code>) · <code>run &lt; /path/to/input</code></td></tr>
</tbody>
</table>
</div>
