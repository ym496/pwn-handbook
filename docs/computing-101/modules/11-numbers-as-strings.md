---
title: "11 · Numbers as Strings"
---

<div class="doc-eyebrow">module 11 <span class="tag tag-info">24 challenges</span></div>

# Numbers as Strings

<p class="lead">
Turning ASCII text into integers (<code>atoi</code>), turning integers back into ASCII text (<code>itoa</code>), building a full binary/unary CLI calculator, and implementing a mini <code>printf</code> with escapes and format markers.
</p>
<div class="page-meta">
<span><strong>Source:</strong> <code>/computing-101/numbers-as-strings/</code></span>
<span><strong>New instructions:</strong> <code>imul</code>, <code>div</code>, <code>neg</code>, <code>not</code>, <code>ja</code>, <code>jl</code></span>
</div>

## 1. <code>atoi</code> — ASCII String → Integer {#atoi}

<p>
Command-line arguments arrive as ASCII bytes (<code>'0'</code>=<code>0x30</code> through <code>'9'</code>=<code>0x39</code>), <strong>not</strong> numeric values. (Crucial distinction: NUL terminator is <code>0x00</code>; character <code>'0'</code> is <code>0x30</code>!)
</p>
<ul>
<li><strong>Single digit (<code>atoi_digit</code>):</strong> subtract <code>0x30</code> (<code>'0'</code>) → <code>'7' - 0x30 = 7</code>.</li>
<li><strong>Place value loop:</strong> keep running total in <code>rax</code>; for each digit do <code>total = total * 10 + digit</code> using <strong><code>imul rax, 10</code></strong>.</li>
<li><strong>Negative numbers:</strong> if first byte is <code>'-'</code> (<code>0x2d</code>), record a sign flag, advance pointer by 1, convert digits, then negate at the end with <strong><code>neg rax</code></strong> (or <code>imul rax, -1</code>).</li>
<li><strong>Stopping at any non-digit (<code>"42abc"</code>, <code>"100 200"</code>, <code>"7,"</code>):</strong> compute <code>c - 0x30</code> and compare unsigned against <code>9</code> using <strong><code>ja done</code></strong> ("jump if above", unsigned). Anything outside <code>'0'..'9'</code> — including <code>0x00</code> which wraps negative to a huge unsigned number — triggers <code>ja</code>!</li>
</ul>

```asm [asm — core atoi digit loop with ja stop]
    mov rax, 0                  ; running total
.loop:
    mov cl, BYTE PTR [rdi]      ; load char
    sub cl, 0x30                ; convert ASCII '0'..'9' → 0..9
    cmp cl, 9                   ; unsigned compare against 9
    ja  .done                   ; if > 9 (non-digit OR NUL), stop!
    imul rax, 10                ; shift previous digits left
    movzx rcx, cl               ; zero-extend digit to 64-bit
    add rax, rcx
    inc rdi
    jmp .loop
.done:
    ; (if sign flag set: neg rax)
    ret
```

## 2. <code>itoa</code> — Integer → ASCII String (and <code>div</code>) {#itoa}

<p>
Inverse of <code>atoi</code>: convert each digit value to ASCII by <strong>adding <code>0x30</code></strong> (<code>7 + 0x30 = 0x37 = '7'</code>). To peel off decimal digits, divide by <code>10</code> using <strong><code>div</code></strong>:
</p>

::: warning 3 Rules for x86-64 div
<ul>
<li><code>div rcx</code> divides the 128-bit pair <strong><code>rdx:rax</code></strong> by <code>rcx</code> — <strong>always <code>xor rdx, rdx</code> first</strong> or leftover garbage in <code>rdx</code> will corrupt the result or crash!</li>
<li>The divisor <strong>must be a register</strong>, not an immediate (<code>mov rcx, 10; div rcx</code>).</li>
<li>Result: <strong>quotient → <code>rax</code></strong>, <strong>remainder → <code>rdx</code></strong>.</li>
</ul>
:::

<ul>
<li><strong>No leading zeroes &amp; special case <code>0</code>:</strong> if value is <code>0</code>, the loop runs zero times — write a single <code>'0'</code> and return length <code>1</code>.</li>
<li><strong>Digits come out backwards</strong> (ones first: <code>3, 2, 1</code> for <code>123</code>). Fix by <code>push</code>ing each digit onto the stack as you divide, then <code>pop</code>ping them out into <code>buf</code> in LIFO order (or filling <code>buf</code> from back to front).</li>
<li><strong>Negative numbers:</strong> test <code>cmp rdi, 0; jl is_negative</code> (<strong><code>jl</code></strong> = signed "jump if less"). Write <code>'-'</code>, advance buffer pointer (<code>add rsi, 1</code>), <code>neg rdi</code>, run the same digit loop, and return <code>digits + 1</code>.</li>
<li><strong>Writing 1 byte to buffer:</strong> use low 8-bit alias, e.g. <code>mov [rsi], al</code>.</li>
<li><strong>Full summing program ("Sum Them All"):</strong> loop <code>argv[1]..argv[argc-1]</code> stepping pointer by <code>+8</code> bytes, dereference each entry for <code>atoi</code>, preserve loop regs across calls (calling convention!), print <code>0</code> if no args, convert total with <code>itoa</code>, and <code>write</code> to FD <code>1</code>.</li>
</ul>

## 3. CLI Calculator (Binary &amp; Unary Dispatch) {#calculator}

<p>
Reads arguments off the startup stack (<code>argc</code> at <code>[rsp]</code>, <code>argv[1]</code> at <code>[rsp+16]</code>, <code>argv[2]</code> at <code>[rsp+24]</code>, <code>argv[3]</code> at <code>[rsp+32]</code>) and prints the signed result (or exits non-zero for unknown operators). Reserve an output buffer on the stack with <code>sub rsp, 0x80</code>.
</p>
<div class="table-wrap">
<table>
<thead><tr><th>Form</th><th><code>argc</code></th><th>Operator</th><th>Instruction</th><th>Shell Quoting Tip</th></tr></thead>
<tbody>
<tr><td>Binary</td><td><code>4</code></td><td><code>'+'</code> <code>'-'</code> <code>'*'</code></td><td><code>add</code>, <code>sub</code>, <code>imul</code></td><td>Quote <code>'*'</code> (glob!)</td></tr>
<tr><td>Binary</td><td><code>4</code></td><td><code>'^'</code> <code>'|'</code> <code>'&amp;'</code></td><td><code>xor</code>, <code>or</code>, <code>and</code></td><td>Quote <code>'|'</code> (pipe) and <code>'&amp;'</code> (bg)</td></tr>
<tr><td>Unary</td><td><code>3</code></td><td><code>'-'</code> (negate)</td><td><code>neg</code></td><td>Fine bare (<code>./prog - 5</code> → <code>-5</code>)</td></tr>
<tr><td>Unary</td><td><code>3</code></td><td><code>'~'</code> (bitwise NOT)</td><td><code>not</code></td><td>Quote <code>'~'</code> (home dir!) (<code>~5 = -6</code>)</td></tr>
</tbody>
</table>
</div>
<p>Notice how <code>argc</code> disambiguates binary <code>-</code> (<code>argc == 4</code>: <code>prog 12 - 5</code>) from unary <code>-</code> (<code>argc == 3</code>: <code>prog - 5</code>).</p>

## 4. Mini <code>printf</code> — Format String Scanner {#printf}

<p>
Track <strong>two pointers</strong>: (1) current byte in the format string (<code>argv[1]</code>) and (2) which <code>argv</code> entry comes next (starting at <code>argv[2]</code>). Scan until NUL (<code>0x00</code>):
</p>
<div class="table-wrap">
<table>
<thead><tr><th>Sequence in Format</th><th>Output Produced</th><th>Implementation Note</th></tr></thead>
<tbody>
<tr><td>Normal byte</td><td>That byte</td><td>Copy straight to stdout (FD 1).</td></tr>
<tr><td><code>\n</code></td><td><code>0x0a</code> (newline)</td><td>Skip 2 input bytes, write <code>0x0a</code>. Quote format in bash!</td></tr>
<tr><td><code>\\</code> / <code>%%</code></td><td>Literal <code>\</code> / <code>%</code></td><td>Doubled syntax byte emits 1 literal byte.</td></tr>
<tr><td><code>%d</code></td><td>Signed decimal arg</td><td>Skip 2 bytes; <code>atoi</code> next <code>argv</code> → signed <code>itoa</code> → <code>write</code>.</td></tr>
<tr><td><code>%s</code></td><td>Literal string arg</td><td>Compute <code>strlen</code> and <code>write</code> verbatim (do NOT parse <code>\</code> or <code>%</code> inside it!).</td></tr>
<tr><td><code>\xNN</code></td><td>Raw byte <code>0xNN</code></td><td>Parse 2 ASCII hex chars into nibbles (<code>'0'..'9' → -'0'</code>; <code>'a'..'f' → -'a'+10</code>; <code>'A'..'F' → -'A'+10</code>), combine with <code>(first &lt;&lt; 4) | second</code>.</td></tr>
</tbody>
</table>
</div>
<p style="font-size:0.88rem; color:var(--text-secondary);">
Tip: if you name your executable <code>printf</code>, run it as <code>./printf</code> so bash doesn't run the built-in <code>printf</code> command!
</p>

## 5. Debugging Library Functions Locally {#debug}

<p>
Add a temporary <code>_start</code> that pushes a test string onto the stack (e.g. <code>push 0x333231</code> for <code>"123\0"</code> on little-endian), calls your function, and exits — or debug via the native harness: <code>gdb --args /challenge/harness your-solve.so 42</code>.
</p>
