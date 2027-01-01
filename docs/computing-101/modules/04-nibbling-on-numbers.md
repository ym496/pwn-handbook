---
title: "04 · Nibbling on Numbers"
---

<div class="doc-eyebrow">module 04 <span class="tag tag-info">8 challenges</span></div>

# Nibbling on Numbers

<p class="lead">
How computers represent every number in binary, why hexadecimal aligns cleanly with bytes, and how two's complement stores negative integers at 8, 16, 32, and 64 bits.
</p>
<div class="page-meta">
<span><strong>Source:</strong> <code>/computing-101/nibbling-on-numbers/</code></span>
<span><strong>Core ideas:</strong> Bits, bytes, nibbles, hex (<code>0x</code>), binary (<code>0b</code>), two's complement, <code>ipython</code></span>
</div>

## 1. Bits, Bytes, Nibbles &amp; Hexadecimal {#hex-table}

<p>
Memory stores <strong>bits</strong> (<code>0</code> or <code>1</code>) grouped into <strong>bytes</strong> (8 bits). Decimal (base 10) doesn't line up cleanly with powers of 2 (<code>log₂(10) ≈ 3.32</code> bits), making binary↔decimal hard to eyeball.
</p>
<p>
<strong>Hexadecimal (base 16)</strong> solves this because <strong>1 hex digit = exactly 4 bits (a "nibble")</strong>, and <strong>2 hex digits = 8 bits = 1 byte</strong>. Just memorize <code>1, 2, 4, 8</code> and you can derive all 16 digits:
</p>
<div class="table-wrap">
<table>
<thead><tr><th>Hex</th><th>Binary</th><th>Dec</th><th>Hex</th><th>Binary</th><th>Dec</th></tr></thead>
<tbody>
<tr><td><code>0</code></td><td><code>0000</code></td><td>0</td><td><code>8</code></td><td><code>1000</code></td><td>8</td></tr>
<tr><td><code>1</code></td><td><code>0001</code></td><td>1</td><td><code>9</code></td><td><code>1001</code></td><td>9</td></tr>
<tr><td><code>2</code></td><td><code>0010</code></td><td>2</td><td><code>a</code></td><td><code>1010</code></td><td>10</td></tr>
<tr><td><code>3</code></td><td><code>0011</code></td><td>3</td><td><code>b</code></td><td><code>1011</code></td><td>11</td></tr>
<tr><td><code>4</code></td><td><code>0100</code></td><td>4</td><td><code>c</code></td><td><code>1100</code></td><td>12</td></tr>
<tr><td><code>5</code></td><td><code>0101</code></td><td>5</td><td><code>d</code></td><td><code>1101</code></td><td>13</td></tr>
<tr><td><code>6</code></td><td><code>0110</code></td><td>6</td><td><code>e</code></td><td><code>1110</code></td><td>14</td></tr>
<tr><td><code>7</code></td><td><code>0111</code></td><td>7</td><td><code>f</code></td><td><code>1111</code></td><td>15</td></tr>
</tbody>
</table>
</div>

### Number Base Prefixes

<ul>
<li><code>0b</code> — binary (e.g. <code>0b1011</code> = 11)</li>
<li><code>0x</code> — hexadecimal (e.g. <code>0xb</code> = 11, <code>0x11</code> = 17)</li>
<li>No prefix — decimal (e.g. <code>11</code> = 11)</li>
</ul>

### Binary ↔ Hex Conversion

```text [split every byte into two 4-bit nibbles]
# Binary → Hex:
1110 0011   0101 1010   1001 0000
  e    3      5    a      9    0   →  0xe35a90

# Hex → Binary (always keep leading zeros — 4 bits per digit!):
0x0a  →  0000 1010  →  00001010
```

## 2. Negative Numbers &amp; Two's Complement {#twos-complement}

<p>
Naively reserving a separate sign bit creates two zeroes (<code>+0</code> and <code>-0</code>) and forces the CPU's ALU to use different hardware for signed vs. unsigned addition.
</p>
<p>
<strong>Two's complement</strong> fixes both problems: the top bit is still <code>1</code> for negative numbers, there is only <strong>one zero</strong> (<code>00000000</code>), and the <strong>exact same addition/subtraction circuits</strong> work for both signed and unsigned values!
</p>
<ul>
<li><strong>Decode negative <code>n</code>-bit value:</strong> if the top bit is <code>1</code>, take the unsigned value and <strong>subtract <code>2ⁿ</code></strong>. (Example: 8-bit <code>11111111</code> = <code>255 - 256 = -1</code>.)</li>
<li><strong>Encode negative <code>n</code>-bit value:</strong> compute <strong><code>value + 2ⁿ</code></strong> in binary (equivalently: flip all bits of <code>|value|</code> and add <code>1</code>). Example: 8-bit <code>-5</code> → <code>251</code> → <code>11111011</code>.</li>
<li><strong>Encode positive value:</strong> plain binary, padded with leading zeroes to width <code>n</code> (e.g. <code>42</code> → <code>00101010</code>).</li>
</ul>

## 3. Signed vs. Unsigned Ranges {#widths}

<div class="table-wrap">
<table>
<thead><tr><th>Width</th><th>Unsigned Range (<code>0</code> to <code>2ⁿ-1</code>)</th><th>Signed Range (<code>-2ⁿ⁻¹</code> to <code>2ⁿ⁻¹-1</code>)</th><th><code>2ⁿ</code> (subtract)</th></tr></thead>
<tbody>
<tr><td>8-bit (byte)</td><td><code>0</code> to <code>255</code></td><td><code>-128</code> to <code>127</code></td><td><code>256</code></td></tr>
<tr><td>16-bit (word)</td><td><code>0</code> to <code>65,535</code></td><td><code>-32,768</code> to <code>32,767</code></td><td><code>65,536</code></td></tr>
<tr><td>32-bit (dword)</td><td><code>0</code> to <code>4,294,967,295</code></td><td><code>-2,147,483,648</code> to <code>2,147,483,647</code></td><td><code>4,294,967,296</code></td></tr>
<tr><td>64-bit (qword)</td><td><code>0</code> to <code>2⁶⁴ - 1</code></td><td><code>-2⁶³</code> to <code>2⁶³ - 1</code></td><td><code>2⁶⁴</code></td></tr>
</tbody>
</table>
</div>

::: warning Security Note
<p>The mismatch between signed and unsigned max/min values is the root cause of integer overflow/underflow and signedness bugs in real software.</p>
:::

## 4. Using <code>ipython</code> as a Programmer Calculator {#ipython}

<p>Don't convert 16/32/64-bit values by hand — use <code>ipython</code>:</p>

```python [ipython]
In [1]: 0b1001111101011100
Out[1]: 40796
In [2]: 40796 - 2**16          # subtract 65536 since top bit is 1
Out[2]: -24740
In [3]: hex(40796)             # convert to hex → '0x9f5c'
In [4]: bin(42)                # convert to binary → '0b101010'
In [5]: exit
```
