---
title: "Syscalls & Registers"
---

<div class="doc-eyebrow">quick reference · linux x86_64 abi</div>

# Syscalls &amp; Registers

<p class="lead">Every Linux syscall across all 13 Computing 101 modules, standard FDs, partial register aliases, and the caller/callee-saved contract.</p>

## Linux System Calls (M01–M13) {#syscalls}

<div class="table-wrap">
<table>
<thead><tr><th><code>rax</code></th><th>Name</th><th><code>rdi</code> (arg 1)</th><th><code>rsi</code> (arg 2)</th><th><code>rdx</code> (arg 3)</th><th>Return (<code>rax</code>)</th></tr></thead>
<tbody>
<tr><td><code>0</code></td><td><code>read</code></td><td>fd</td><td>buffer ptr (writable)</td><td>max bytes</td><td>Bytes read (<code>0</code>=EOF)</td></tr>
<tr><td><code>1</code></td><td><code>write</code></td><td>fd (<code>1</code>=out, <code>2</code>=err)</td><td>buffer ptr</td><td>byte count</td><td>Bytes written</td></tr>
<tr><td><code>2</code></td><td><code>open</code></td><td>filename ptr (NUL-term)</td><td>flags (<code>0</code>=read-only)</td><td>mode (if create)</td><td>New fd (<code>3+</code>) or <code>-1</code></td></tr>
<tr><td><code>3</code></td><td><code>close</code></td><td>fd</td><td>—</td><td>—</td><td><code>0</code> on success</td></tr>
<tr><td><code>37</code></td><td><code>alarm</code></td><td>seconds</td><td>—</td><td>—</td><td>Prev seconds left</td></tr>
<tr><td><code>41</code></td><td><code>socket</code></td><td><code>AF_INET</code> (<code>2</code>)</td><td><code>SOCK_STREAM</code> (<code>1</code>)</td><td>protocol (<code>0</code>)</td><td>Socket fd</td></tr>
<tr><td><code>43</code></td><td><code>accept</code></td><td>server fd</td><td>addr ptr (or <code>0</code>)</td><td>len ptr (or <code>0</code>)</td><td>Client socket fd</td></tr>
<tr><td><code>49</code></td><td><code>bind</code></td><td>server fd</td><td><code>sockaddr_in</code> ptr</td><td>size (<code>16</code>)</td><td><code>0</code> on success</td></tr>
<tr><td><code>50</code></td><td><code>listen</code></td><td>server fd</td><td>backlog (e.g. <code>0</code>)</td><td>—</td><td><code>0</code> on success</td></tr>
<tr><td><code>57</code></td><td><code>fork</code></td><td>—</td><td>—</td><td>—</td><td><code>0</code> child / PID parent</td></tr>
<tr><td><code>60</code></td><td><code>exit</code></td><td>status (low 8 bits)</td><td>—</td><td>—</td><td>Does not return</td></tr>
</tbody>
</table>
</div>

## Standard File Descriptors {#fds}

<div class="table-wrap">
<table>
<thead><tr><th>FD</th><th>Stream</th><th>Purpose</th></tr></thead>
<tbody>
<tr><td><code>0</code></td><td><code>stdin</code></td><td>Standard input (keyboard, pipe, <code>&lt; file</code>).</td></tr>
<tr><td><code>1</code></td><td><code>stdout</code></td><td>Standard output.</td></tr>
<tr><td><code>2</code></td><td><code>stderr</code></td><td>Standard error.</td></tr>
<tr><td><code>3+</code></td><td>Files / sockets</td><td>Assigned sequentially by <code>open</code>, <code>socket</code>, <code>accept</code>.</td></tr>
</tbody>
</table>
</div>

## All 16 General-Purpose Registers &amp; Partial Aliases {#partial}

<div class="table-wrap">
<table>
<thead><tr><th>64-bit</th><th>32-bit*</th><th>16-bit</th><th>8-bit Low</th><th>Calling Convention</th></tr></thead>
<tbody>
<tr><td><code>rax</code></td><td><code>eax</code></td><td><code>ax</code></td><td><code>al</code> (<code>ah</code>)</td><td>Syscall # / Return · <span class="tag tag-wip">caller</span></td></tr>
<tr><td><code>rdi</code></td><td><code>edi</code></td><td><code>di</code></td><td><code>dil</code></td><td>Arg 1 · <span class="tag tag-wip">caller</span></td></tr>
<tr><td><code>rsi</code></td><td><code>esi</code></td><td><code>si</code></td><td><code>sil</code></td><td>Arg 2 · <span class="tag tag-wip">caller</span></td></tr>
<tr><td><code>rdx</code></td><td><code>edx</code></td><td><code>dx</code></td><td><code>dl</code> (<code>dh</code>)</td><td>Arg 3 · <span class="tag tag-wip">caller</span></td></tr>
<tr><td><code>rcx</code></td><td><code>ecx</code></td><td><code>cx</code></td><td><code>cl</code> (<code>ch</code>)</td><td>Arg 4 (fn) · <span class="tag tag-wip">caller</span></td></tr>
<tr><td><code>r8, r9</code></td><td><code>r8d, r9d</code></td><td><code>r8w, r9w</code></td><td><code>r8b, r9b</code></td><td>Args 5, 6 · <span class="tag tag-wip">caller</span></td></tr>
<tr><td><code>r10, r11</code></td><td><code>r10d, r11d</code></td><td><code>r10w, r11w</code></td><td><code>r10b, r11b</code></td><td>Scratch (<code>r10</code>=syscall arg 4) · <span class="tag tag-wip">caller</span></td></tr>
<tr><td><code>rbx</code></td><td><code>ebx</code></td><td><code>bx</code></td><td><code>bl</code> (<code>bh</code>)</td><td><span class="tag tag-done">callee-saved</span></td></tr>
<tr><td><code>rbp</code></td><td><code>ebp</code></td><td><code>bp</code></td><td><code>bpl</code></td><td>Frame ptr · <span class="tag tag-done">callee-saved</span></td></tr>
<tr><td><code>r12–r15</code></td><td><code>rNd</code></td><td><code>rNw</code></td><td><code>rNb</code></td><td><span class="tag tag-done">callee-saved</span></td></tr>
<tr><td><code>rsp</code></td><td><code>esp</code></td><td><code>sp</code></td><td><code>spl</code></td><td>Stack pointer (always restore!)</td></tr>
</tbody>
</table>
</div>
<p style="font-size:0.86rem; color:var(--text-secondary);">*Writing to any 32-bit partial register automatically zeroes the upper 32 bits of the 64-bit register. Writing 8-bit or 16-bit leaves upper bits untouched.</p>
