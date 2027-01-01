---
title: "10 · The Stack, Revisited"
---

<div class="doc-eyebrow">module 10 <span class="tag tag-info">9 challenges</span></div>

# The Stack, Revisited

<p class="lead">
Stack frames, reading into the caller's frame (positive offsets), leaking stale callee data (negative offsets), reserving and zero-initializing your own frame, <code>envp</code>, and aligning stack addresses with <code>env -i</code> and GDB.
</p>
<div class="page-meta">
<span><strong>Source:</strong> <code>/computing-101/the-stack-revisited/</code></span>
<span><strong>Core ideas:</strong> Stack frames, stale data, <code>sub/add rsp</code>, <code>envp</code>, <code>env -i</code></span>
</div>

## 1. Stack Frames: Caller vs. Stale Callee Data {#caller-frame}

<p>
A <strong>stack frame</strong> is the slice of stack memory belonging to a function (its local variables + saved return address). Once code runs inside a process, nothing stops it from reading any offset from <code>rsp</code>!
</p>
<div class="diagram">
<svg width="650" height="162" viewBox="0 0 650 162" fill="none" xmlns="http://www.w3.org/2000/svg">
<text x="16" y="20" fill="var(--text-muted)" font-family="var(--font-sans)" font-size="11">smaller addresses (left)</text>
<text x="634" y="20" text-anchor="end" fill="var(--text-muted)" font-family="var(--font-sans)" font-size="11">larger addresses (right)</text>

<rect x="20" y="38" width="185" height="68" rx="8" fill="var(--red-soft)" stroke="var(--red)" stroke-dasharray="4 3"/>
<text x="112" y="66" text-anchor="middle" fill="var(--red)" font-family="var(--font-mono)" font-size="11.5" font-weight="600">Stale Callee Frame</text>
<text x="112" y="86" text-anchor="middle" fill="var(--text-secondary)" font-family="var(--font-mono)" font-size="11">[rsp - 0x40] (not erased!)</text>

<rect x="216" y="38" width="150" height="68" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>
<text x="291" y="66" text-anchor="middle" fill="var(--accent)" font-family="var(--font-mono)" font-size="12" font-weight="700">rsp → [rsp+0]</text>
<text x="291" y="86" text-anchor="middle" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="11">saved return address</text>

<rect x="378" y="38" width="252" height="68" rx="8" fill="var(--purple-soft)" stroke="var(--purple)"/>
<text x="504" y="66" text-anchor="middle" fill="var(--purple)" font-family="var(--font-mono)" font-size="11.5" font-weight="600">Caller's Frame</text>
<text x="504" y="86" text-anchor="middle" fill="var(--text-secondary)" font-family="var(--font-mono)" font-size="11">[rsp + 0x08], [rsp + 0x40], ...</text>

<text x="325" y="138" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-sans)" font-size="11">Returning from a function moves rsp back right — it does NOT erase bytes left behind at negative offsets!</text>
</svg>
</div>
<ul>
<li><strong>Positive offset (<code>[rsp+0x40]</code>)</strong> — reaches into your <strong>caller's</strong> local variables.</li>
<li><strong>Negative offset (<code>[rsp-0x40]</code>)</strong> — reads <strong>stale stack data</strong> left behind by a callee that already returned without erasing its frame (a classic info-leak bug!).</li>
<li><strong>Value vs. Address:</strong>
<ul>
<li><code>mov rax, QWORD PTR [rsp-0x40]</code> — loads the 8-byte <em>value</em> stored there.</li>
<li><code>lea rsi, [rsp-0x40]</code> — computes the <em>address</em> (for passing to <code>write</code>!).</li>
</ul>
</li>
</ul>

## 2. Reserving &amp; Using Your Own Stack Frame {#own-frame}

<p>
To allocate scratch space (say, 256 bytes for a lookup/frequency table), subtract from <code>rsp</code> at the start and <strong>add the exact same amount back before <code>ret</code></strong>:
</p>

```asm [asm — allocate, zero-init, use, deallocate]
sub rsp, 256          ; reserve [rsp] .. [rsp+255]
; IMPORTANT: memory is NOT zeroed! It holds stale garbage bytes.
; Always initialize it (e.g. loop: mov BYTE PTR [rsp+rcx], 0)
; ... use [rsp+index] as your scratch array ...
add rsp, 256          ; MUST restore rsp so ret pops the right address!
ret
```

<p>
Skipping zero-initialization (uninitialized stack memory) causes old garbage to masquerade as real data — one of the most common C vulnerability classes!
</p>

## 3. Environment Variables (<code>envp</code>) on the Stack {#envp}

<p>
Right after the <code>NULL</code> ending <code>argv</code>, Linux places <strong><code>envp</code></strong> — another <strong>NULL-terminated array of string pointers</strong>, each formatted as <code>NAME=VALUE</code> (e.g. <code>PATH=/usr/bin</code>, <code>FLAG=...</code>):
</p>

```asm [startup stack layout (argc = 1, 0 args, 1 env var)]
[rsp +  0]  1            ; argc
[rsp +  8]  ptr → argv[0]  ; program name
[rsp + 16]  0            ; NULL (end of argv)
[rsp + 24]  ptr → envp[0]  ; "FLAG=..."
[rsp + 32]  0            ; NULL (end of envp)
```

## 4. Shifting &amp; Aligning Stack Addresses (<code>env -i</code> &amp; GDB) {#alignment}

<p>
Linux builds the stack backward from the top: <strong>env strings → arg strings → metadata → <code>envp[]</code> → <code>argv[]</code> → <code>argc</code> (where <code>rsp</code> lands)</strong>.
</p>
<p>
Therefore, every extra byte in your environment (including <code>NAME=</code>, the value, and the trailing <code>\0</code>!) pushes <code>argv[0]</code> and <code>rsp</code> toward <strong>smaller addresses</strong>.
</p>

```bash [bash — clean controlled environment with env -i]
# Run with a completely empty environment (0 env vars)
env -i /challenge/program

# Run with exactly 1 variable to shift stack addresses by exact byte count
env -i FOO=xxxxxxxx /challenge/program

# Multiple variables
env -i PWN=COLLEGE HACK=PLANET /challenge/program
```

::: warning Why GDB Addresses Differ From Your Shell
<p>
By default, GDB adds extra environment variables when launching a program — shifting stack addresses compared to running directly in bash! Use <code>env -i</code> (or matching env padding) whenever an exploit depends on exact stack addresses.
</p>
:::
