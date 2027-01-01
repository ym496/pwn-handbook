---
title: "12 · Debugging Refresher"
---

<div class="doc-eyebrow">module 12 <span class="tag tag-info">8 unlocked challenges</span></div>

# Debugging Refresher

<p class="lead">
Full-power GDB for dynamic analysis and belt challenges: inspecting registers, parameterized memory examine (<code>x/nuf</code>), breakpoints &amp; stepping, live <code>display</code> / TUI mode, GDB scripting, and modifying registers/memory on the fly.
</p>
<div class="page-meta">
<span><strong>Source:</strong> <code>/computing-101/debugging-refresher/</code></span>
<span><strong>Note:</strong> Challenges #7–8 (<em>Modifying Execution</em>, <em>Broken Functions</em>) unlock after #6 on the site.</span>
</div>

## 1. Inspecting Registers &amp; Running {#regs}

```bash [gdb]
(gdb) run                  # or r — start program
(gdb) continue             # or c — resume until next breakpoint
(gdb) info registers       # print ALL registers at once
(gdb) p $rdi               # print single register (decimal)
(gdb) p/x $r12             # print single register (hex!)
```

## 2. Parameterized Memory Examine — <code>x/&lt;n&gt;&lt;u&gt;&lt;f&gt; &lt;addr&gt;</code> {#examine}

<div class="table-wrap">
<table>
<thead><tr><th>Part</th><th>Options</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td><code>n</code> (count)</td><td>integer (e.g. <code>8</code>, <code>16</code>)</td><td>How many elements to display.</td></tr>
<tr><td><code>u</code> (unit size)</td><td><code>b</code> (1B) · <code>h</code> (2B) · <code>w</code> (4B) · <code>g</code> (8B)</td><td>Size of each element (byte, halfword, word, giant/qword).</td></tr>
<tr><td><code>f</code> (format)</td><td><code>d</code> (dec) · <code>x</code> (hex) · <code>s</code> (string) · <code>i</code> (instruction)</td><td>How to display each element.</td></tr>
</tbody>
</table>
</div>

```asm [gdb — essential x examples & Intel flavor]
(gdb) set disassembly-flavor intel   # put this in ~/.gdbinit!
(gdb) disas main                     # disassemble entire function
(gdb) x/8i $rip                      # next 8 instructions
(gdb) x/16gx $rsp                    # first 16 qwords on stack (hex)
(gdb) x/gx $rbp-0x32                 # inspect local variable
```

## 3. Breakpoints, Stepping &amp; Live Display {#stepping-bp}

<div class="table-wrap">
<table>
<thead><tr><th>Command</th><th>What It Does</th></tr></thead>
<tbody>
<tr><td><code>break *&lt;addr&gt;</code></td><td>Set a breakpoint at an exact address or <code>*main+42</code>.</td></tr>
<tr><td><code>stepi &lt;n&gt;</code> (<code>si</code>)</td><td>Step forward <code>n</code> instructions, <strong>stepping INTO</strong> function calls.</td></tr>
<tr><td><code>nexti &lt;n&gt;</code> (<code>ni</code>)</td><td>Step forward <code>n</code> instructions, <strong>stepping OVER</strong> function calls.</td></tr>
<tr><td><code>finish</code></td><td>Run until the current function returns.</td></tr>
<tr><td><code>continue</code> (<code>c</code>)</td><td>Resume until the next breakpoint or exit.</td></tr>
<tr><td><code>display/8i $rip</code></td><td>Auto-print next 8 instructions on every stop (same format as <code>x/</code>!).</td></tr>
<tr><td><code>display/4gx $rsp</code></td><td>Auto-print top 4 stack qwords on every stop.</td></tr>
<tr><td><code>layout regs</code></td><td>Open GDB TUI showing live registers + nearby instructions.</td></tr>
</tbody>
</table>
</div>

## 4. GDB Scripting &amp; Breakpoint Commands {#scripting}

<p>
Any sequence of interactive GDB commands can be saved into a script (e.g. <code>x.gdb</code>) and executed automatically:
</p>
<ul>
<li><code>gdb -x x.gdb /path/to/bin</code> — run script file on startup.</li>
<li><code>gdb -ex 'cmd1' -ex 'cmd2' /path/to/bin</code> — pass individual commands.</li>
<li><code>~/.gdbinit</code> — runs automatically in <strong>every</strong> GDB session (put <code>set disassembly-flavor intel</code> here!).</li>
</ul>

```bash [gdb script — silent automated logging & conditional syscall hook]
# Example 1: log a local variable automatically at main+42
start
break *main+42
commands
  silent
  set $val = *(unsigned long long*)($rbp-0x32)
  printf "Current value: %llx\n", $val
  continue
end
continue

# Example 2: intercept read syscall and redirect fd 42 → stdin (0)
start
catch syscall read
commands
  silent
  if ($rdi == 42)
    set $rdi = 0
  end
  continue
end
continue
```

## 5. Modifying Live Registers &amp; Memory {#modifying}

```asm [gdb — set registers and typed memory writes]
(gdb) set $rdi = 0
(gdb) set *((uint64_t *) $rsp) = 0x1234
(gdb) set *((uint16_t *) 0x31337000) = 0x1337
```

::: info Recommended GDB Extensions (Mentioned in Module)
<p>As you advance into Yellow/Green belts, check out <strong>pwndbg</strong> or <strong>GEF</strong> — they display registers, stack, disassembly, and memory maps automatically at every stop.</p>
:::
