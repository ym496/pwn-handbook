---
title: "02 · Assembly Language"
---

<div class="doc-eyebrow">lecture 02 <span class="tag tag-info">self-contained guide</span></div>

# Assembly Language: The Grammar of the CPU

<p class="lead">
Why assembly is actually the simplest programming language in the world, and how to read it without getting confused.
</p>

<div class="page-meta">
<span><strong>Series:</strong> Introduction</span>
<span><strong>Core ideas:</strong> Opcodes, Operands, Intel vs. AT&amp;T syntax, <code>mov</code>, <code>int3</code></span>
</div>

## 1. What Is Assembly Language? {#what-is-assembly}

<p>
The CPU hardware only reads streams of numbers (bits and bytes). For example, to tell an x86 processor to save a value, the number is:
</p>

```text [raw machine code]
01010101  (or in hexadecimal: 0x55)
```

<figure class="slide-figure">
<img src="https://ik.imagekit.io/4faogt5dx/pwn/lecture2/slide-04.png" alt="Speaking Binary" />
<figcaption>Slide 4: Humans can't read 01010101 easily, so we give it a name: push rbp.</figcaption>
</figure>

<p>
If you had to write programs by memorizing strings of <code>0</code>s and <code>1</code>s, you would go insane. So computer scientists created a <strong>direct, 1-to-1 word replacement</strong> for every binary number:
</p>
<ul>
<li>Instead of writing <code>01010101</code>, we write: <code>push rbp</code></li>
<li>Instead of writing <code>01001000 00110001 11000000</code>, we write: <code>xor rax, rax</code></li>
</ul>
<p>
This word-for-word replacement is called <strong>Assembly</strong>. A tiny tool called an <strong>assembler</strong> simply swaps your English words directly into the CPU's binary numbers.
</p>

## 2. The Grammar of Assembly: Instructions, Verbs &amp; Nouns {#grammar}

<p>
People often think Assembly is difficult. In reality, <strong>Assembly is the simplest language you will ever learn</strong>. High-level languages like Python or C++ have classes, decorators, loops, inheritance, and complex rules.
</p>
<p>Assembly has only <strong>one grammar rule</strong>:</p>

<figure class="slide-figure">
<img src="https://ik.imagekit.io/4faogt5dx/pwn/lecture2/slide-06.png" alt="Grammar of Assembly" />
<figcaption>Slide 6: Assembly grammar matches simple English sentences.</figcaption>
</figure>

<div class="table-wrap">
<table>
<thead>
<tr>
<th>English Sentence</th>
<th>Assembly Equivalent</th>
<th>What It Means</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Complete Sentence</strong></td>
<td><strong>Instruction</strong></td>
<td>One single step told to the CPU.</td>
</tr>
<tr>
<td><strong>Verb</strong></td>
<td><strong>Operation (Opcode)</strong></td>
<td>What do you want to DO? (<code>add</code>, <code>sub</code>, <code>mov</code>).</td>
</tr>
<tr>
<td><strong>Noun</strong></td>
<td><strong>Operand</strong></td>
<td>What are you doing it TO? (Which number or box?).</td>
</tr>
</tbody>
</table>
</div>

## 3. The Nouns: Where Does Data Live? {#nouns}

<p>
When you give the CPU an instruction, what data can you work with? Yan gives a simple analogy:
</p>

<figure class="slide-figure">
<img src="https://ik.imagekit.io/4faogt5dx/pwn/lecture2/slide-08.png" alt="Operands slide" />
<figcaption>Slide 8: The three kinds of operands.</figcaption>
</figure>

::: tip The Three Types of Nouns (The Money Analogy)
<ol>
<li>
<strong>Immediate Value (Cash handed to you directly):</strong> A hardcoded constant number right inside the instruction itself.<br />
Example: <code>42</code>, <code>100</code>, or in hexadecimal: <code>0x1337</code>.
</li>
<li>
<strong>Register (Cash currently in your hands):</strong> A fast storage slot inside the CPU chip itself.<br />
Example: <code>rax</code>, <code>rbx</code>, <code>rdi</code>.
</li>
<li>
<strong>Memory Address (Cash stored in the bank vault):</strong> Data sitting in a numbered box out in RAM. We use square brackets <code>[...]</code> to mean "the box at this address".<br />
Example: <code>[rsp]</code> or <code>[0x10000]</code>.
</li>
</ol>
:::

## 4. The Verbs: What Can We Tell the CPU to Do? {#verbs}

<figure class="slide-figure">
<img src="https://ik.imagekit.io/4faogt5dx/pwn/lecture2/slide-09.png" alt="Operations slide" />
<figcaption>Slide 9: Common assembly operations (verbs).</figcaption>
</figure>

<p>Here are the fundamental actions you will use in pwn.college:</p>
<ul>
<li><code>mov</code>: Copy data from one place to another.</li>
<li><code>add</code>: Add two numbers together.</li>
<li><code>sub</code>: Subtract one number from another.</li>
<li><code>imul</code>: Multiply two numbers.</li>
<li><code>xor</code>, <code>and</code>, <code>or</code>: Bitwise logic operations.</li>
<li><code>cmp</code>: Compare two numbers (sets status flags for decisions).</li>
<li><code>jmp</code>: Jump to a different line of instructions.</li>
</ul>

## 5. How to Read an Instruction (Intel Syntax vs. AT&amp;T Syntax) {#syntax}

<p>In assembly, you will see instructions like:</p>

```asm [asm — Intel syntax]
mov rax, 5
```

::: info The Golden Rule: Destination on the Left, Source on the Right
<p>In Intel syntax (which pwn.college and all modern security tools use):</p>

```asm [instruction order]
OPERATION  DESTINATION,  SOURCE
```

<p>
Read the comma as an <strong>assignment arrow</strong> (<code>DESTINATION = SOURCE</code>). So <code>mov rax, 5</code> means: <strong>set register <code>rax</code> equal to <code>5</code></strong> (like <code>rax = 5</code> in Python).
</p>
:::

<figure class="slide-figure">
<img src="https://ik.imagekit.io/4faogt5dx/pwn/lecture2/slide-11.png" alt="Intel vs AT&amp;T syntax slide" />
<figcaption>Slide 11: Intel syntax vs AT&amp;T syntax.</figcaption>
</figure>

<p>
<strong>Why did Yan rant about AT&amp;T syntax?</strong><br />
AT&amp;T syntax reverses the order (<code>mov $5, %rax</code>) and adds distracting <code>%</code> and <code>$</code> symbols everywhere. Always use <strong>Intel syntax</strong> because it reads naturally like math: <code>rax = 5</code>.
</p>

## 6. What You Need to Know to Solve Challenges on pwn.college {#pwn-college-basics}

<p>
When you open the first challenges in the Assembly Crash Course dojo on pwn.college, here is what they will ask you to do:
</p>
<ol>
<li>
<strong>Setting a register:</strong> If the challenge says <em>"Set the register rdi to the value 0x1337"</em>, your answer is literally:

```asm [asm]
mov rdi, 0x1337
```

</li>
<li>
<strong>Doing basic math:</strong> If the challenge says <em>"Add 0x33 to the register rax"</em>, your answer is:

```asm [asm]
add rax, 0x33
```

</li>
<li>
<strong>How to test your code:</strong> Add <code>int3</code> at the end of your instructions. <code>int3</code> is a special instruction that tells the challenge runner: <em>"Pause here and print out the values of all my registers to the terminal screen so I can verify my answer!"</em>
</li>
</ol>
