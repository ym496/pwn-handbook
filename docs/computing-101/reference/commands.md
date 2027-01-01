---
title: "Terminal & GDB Commands"
---

<div class="doc-eyebrow">quick reference · commands</div>

# Terminal &amp; GDB Commands

<p class="lead">Every shell, build, introspection, and GDB command across all 13 Computing 101 modules.</p>
<div class="filter-bar"><input class="filter-input" type="text" placeholder="Filter commands (e.g. gdb, objdump, env, strings, break)..." data-filter-table=".filterable tbody tr" /></div>

## Build, Environment &amp; Inspection (Shell) {#shell}

<div class="table-wrap">
<table class="filterable">
<thead><tr><th>Command</th><th>Purpose</th></tr></thead>
<tbody>
<tr><td><code>as -o prog.o prog.s</code></td><td>Assemble <code>.s</code> text into <code>.o</code> object file.</td></tr>
<tr><td><code>ld -o prog prog.o</code></td><td>Link object file into runnable ELF executable.</td></tr>
<tr><td><code>ld -shared -o lib.so lib.o</code></td><td>Link object file into shared library (<code>.so</code>).</td></tr>
<tr><td><code>./prog</code> · <code>echo $?</code></td><td>Run binary · print exit code of last command.</td></tr>
<tr><td><code>objdump -d -M intel bin</code></td><td>Disassemble executable sections in Intel syntax.</td></tr>
<tr><td><code>objdump -s -j .rodata bin</code></td><td>Dump raw bytes + ASCII of <code>.rodata</code> section.</td></tr>
<tr><td><code>strings bin</code></td><td>List all printable strings embedded in a binary.</td></tr>
<tr><td><code>strace bin</code></td><td>Trace every syscall, args &amp; return value.</td></tr>
<tr><td><code>man ascii</code></td><td>Full decimal/hex/octal ↔ ASCII table.</td></tr>
<tr><td><code>ipython</code></td><td>Interactive calculator for <code>0b</code>/<code>0x</code>/<code>2**n</code> math.</td></tr>
<tr><td><code>env -i [K=V] bin</code></td><td>Run with empty/exact environment (stack alignment!).</td></tr>
<tr><td><code>grep -rn "AF_INET" /usr/include/</code></td><td>Find numeric values of C syscall constants.</td></tr>
<tr><td><code>gdb bin</code> · <code>gdb --args /challenge/harness x.so</code></td><td>Launch GDB (optionally with args).</td></tr>
<tr><td><code>gdb -x script.gdb bin</code> · <code>-ex 'cmd'</code></td><td>Run GDB commands non-interactively / scripted.</td></tr>
</tbody>
</table>
</div>

## Inside GDB — <code>(gdb)</code> Prompt {#gdb}

<div class="table-wrap">
<table class="filterable">
<thead><tr><th>Command</th><th>Short</th><th>Purpose</th></tr></thead>
<tbody>
<tr><td><code>quit</code></td><td><code>q</code></td><td>Exit GDB.</td></tr>
<tr><td><code>starti [arg]</code></td><td>—</td><td>Start paused at very first instruction.</td></tr>
<tr><td><code>run [args] [&lt; file]</code></td><td><code>r</code></td><td>Run freely (with optional args or stdin redirect).</td></tr>
<tr><td><code>continue</code></td><td><code>c</code></td><td>Resume until next breakpoint or exit.</td></tr>
<tr><td><code>break *addr</code></td><td><code>b *addr</code></td><td>Set breakpoint at address or <code>*main+42</code>.</td></tr>
<tr><td><code>stepi [n]</code> / <code>nexti [n]</code></td><td><code>si</code> / <code>ni</code></td><td>Step 1/n instructions (into / over calls).</td></tr>
<tr><td><code>finish</code></td><td>—</td><td>Run until current function returns.</td></tr>
<tr><td><code>disassemble [fn]</code></td><td><code>disas</code></td><td>Show assembly of current or named function.</td></tr>
<tr><td><code>info registers</code></td><td><code>i r</code></td><td>Dump all CPU registers.</td></tr>
<tr><td><code>print $reg</code> · <code>p/x $reg</code></td><td><code>p</code></td><td>Print register (decimal / hex).</td></tr>
<tr><td><code>set $rdi = val</code> · <code>set *((uint64_t*)$rsp)=v</code></td><td>—</td><td>Modify live register or typed memory.</td></tr>
<tr><td><code>x/&lt;n&gt;&lt;u&gt;&lt;f&gt; addr</code></td><td>—</td><td>Examine mem: <code>u</code>=<code>b/h/w/g</code>, <code>f</code>=<code>d/x/s/i/a</code>.</td></tr>
<tr><td><code>display/8i $rip</code> · <code>display/4gx $rsp</code></td><td>—</td><td>Auto-print on every stop.</td></tr>
<tr><td><code>layout regs</code></td><td>—</td><td>TUI mode showing live registers + code.</td></tr>
<tr><td><code>catch syscall read</code></td><td>—</td><td>Break whenever syscall <code>read</code> runs.</td></tr>
<tr><td><code>set disassembly-flavor intel</code></td><td>—</td><td>Switch GDB to Intel syntax (put in <code>~/.gdbinit</code>!).</td></tr>
</tbody>
</table>
</div>
