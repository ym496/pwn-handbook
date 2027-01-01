---
title: "04 · Memory"
---

<div class="doc-eyebrow">lecture 04 <span class="tag tag-info">self-contained guide</span></div>

# Memory: Accessing RAM, The Stack &amp; Endianness

<p class="lead">
A clear breakdown of reading and writing to RAM, dereferencing brackets <code>[...]</code>, the stack, and how numbers are stored backwards in memory.
</p>

<div class="page-meta">
<span><strong>Series:</strong> Introduction</span>
<span><strong>Core ideas:</strong> <code>[...]</code>, <code>push</code>/<code>pop</code>, Little-Endian, <code>lea</code>, <code>PTR</code> sizes</span>
</div>

## 1. What Is Memory (RAM)? {#what-is-memory}

<p>
Registers are tiny and there are only 16 of them. When your program has lots of data (like files, images, or user inputs), it stores that data in <strong>Memory (RAM)</strong>.
</p>

<figure class="slide-figure">
<img src="https://ik.imagekit.io/4faogt5dx/pwn/lecture4/slide-04.png" alt="Memory: Process Perspective" />
<figcaption>Slide 4: Process memory is addressed linearly like house addresses.</figcaption>
</figure>

<p>Think of memory as a <strong>giant street of houses</strong>, where every house has an address number:</p>
<ul>
<li>House <code>0x10000</code> holds 1 byte.</li>
<li>House <code>0x10001</code> holds 1 byte.</li>
<li>House <code>0x10002</code> holds 1 byte.</li>
</ul>
<p>The CPU uses the address number to find the exact byte it wants to read or write.</p>

## 2. The Square Brackets <code>[...]</code>: The Dereference Rule {#dereference}

<p>
This is the most critical concept in all of low-level programming: <strong>what do square brackets mean?</strong>
</p>

::: info Square Brackets = "GO TO THIS ADDRESS IN RAM"
<p>Look at the difference between these two lines:</p>

```asm [asm — direct copy vs. dereference]
; LINE 1: Without brackets
mov rbx, rax
; Meaning: Copy the NUMBER stored in rax directly into rbx.

; LINE 2: With brackets
mov rbx, [rax]
; Meaning: Treat the number in rax as an ADDRESS in RAM.
; Walk over to that address in RAM, open the box, and copy whatever is INSIDE that box into rbx!
```
:::

### Example Walkthrough

<p>
Suppose <code>rax</code> contains the address <code>0x10000</code>, and out in RAM at address <code>0x10000</code>, someone wrote the number <code>42</code>.
</p>
<ul>
<li><code>mov rbx, rax</code> → <code>rbx</code> becomes <code>0x10000</code> (it just copies the address number).</li>
<li><code>mov rbx, [rax]</code> → <code>rbx</code> becomes <code>42</code> (it dereferences the address and reads the data inside!).</li>
</ul>
<p>The same rule applies when writing:</p>

```asm [asm]
mov [rax], rbx    ; Store the value in rbx into RAM at the address stored in rax!
```

## 3. The Stack: Pushing and Popping {#stack}

<p>
The <strong>Stack</strong> is a special region of RAM used to save temporary values (like when a function needs to use a register for a moment without losing the old value).
</p>

<figure class="slide-figure">
<img src="https://ik.imagekit.io/4faogt5dx/pwn/lecture4/slide-06.png" alt="Memory (stack)" />
<figcaption>Slide 6: Pushing onto the stack and popping values off.</figcaption>
</figure>

<p>Think of the stack as a physical <strong>stack of cafeteria plates</strong>:</p>
<ul>
<li><code>push rax</code>: Put a new plate on the top of the stack (stores <code>rax</code> on the stack).</li>
<li><code>pop rbx</code>: Take the top plate off the stack and put it into <code>rbx</code>.</li>
</ul>

::: warning The Weird Stack Rule: It Grows DOWNWARD!
<p>In memory, the stack starts at a high address number and <strong>grows backwards toward smaller address numbers</strong>:</p>
<ul>
<li>When you <code>push</code>, the stack pointer register <code>rsp</code> <strong>DECREASES</strong> (subtracts 8 bytes).</li>
<li>When you <code>pop</code>, the stack pointer register <code>rsp</code> <strong>INCREASES</strong> (adds 8 bytes).</li>
</ul>
:::

<p>In fact, <code>push rax</code> is literally shorthand for two simple instructions:</p>

```asm [asm — what push rax actually does]
sub rsp, 8        ; Move the stack pointer down by 8 bytes
mov [rsp], rax    ; Store rax at that address in RAM
```

## 4. Memory Endianness: Numbers Stored Backwards {#endianness}

<p>On x86 computers, multi-byte numbers are stored in RAM in <strong>Little Endian</strong> order.</p>

<figure class="slide-figure">
<img src="https://ik.imagekit.io/4faogt5dx/pwn/lecture4/slide-10.png" alt="Memory Endianness" />
<figcaption>Slide 10: In little-endian, the lowest byte is stored at the lowest address.</figcaption>
</figure>

::: info What Is Little Endian?
<p>
Suppose you want to store the 4-byte hexadecimal number <code>0x12345678</code> in memory starting at address <code>0x10000</code>. You might expect memory to look like: <code>12 34 56 78</code>.
</p>
<p><strong>On x86, it is stored BACKWARDS by byte:</strong></p>
<ul>
<li>Address <code>0x10000</code>: <code>0x78</code> (the lowest / least significant byte!)</li>
<li>Address <code>0x10001</code>: <code>0x56</code></li>
<li>Address <code>0x10002</code>: <code>0x34</code></li>
<li>Address <code>0x10003</code>: <code>0x12</code> (the highest / most significant byte)</li>
</ul>
:::

<p>
When the CPU reads those 4 bytes back into a register, it automatically flips them back into the normal number <code>0x12345678</code>. You only notice this when inspecting raw memory bytes one by one!
</p>

## 5. The <code>lea</code> Instruction: Math Without Visiting RAM {#lea}

<p>
You will see the instruction <code>lea</code> constantly in assembly. <code>lea</code> stands for <strong>Load Effective Address</strong>.
</p>

<figure class="slide-figure">
<img src="https://ik.imagekit.io/4faogt5dx/pwn/lecture4/slide-11.png" alt="Address Calculation" />
<figcaption>Slide 11: Complex address calculation with LEA.</figcaption>
</figure>

::: info The Secret of lea: It Does NOT Access RAM!
<p>Look closely at this comparison:</p>

```asm [asm — mov (...) vs. lea (...)]
; Case 1: mov with brackets
mov rbx, [rax + 8]
; 1. Calculates rax + 8.
; 2. Goes to RAM at that address.
; 3. Fetches the data inside RAM into rbx.

; Case 2: lea with brackets
lea rbx, [rax + 8]
; 1. Calculates rax + 8.
; 2. Puts that calculation directly into rbx.
; 3. DOES NOT GO TO RAM AT ALL!
```
:::

<p>
In short: <strong><code>lea</code> is just a fancy calculator</strong>. It uses the address calculation hardware to do quick math (like <code>rax + 8</code>) without making a slow trip out to RAM.
</p>

## 6. Specifying Sizes: <code>BYTE PTR</code>, <code>DWORD PTR</code>, <code>QWORD PTR</code> {#sizes}

<p>When you move a number directly into memory:</p>

```asm [asm — missing size]
mov [rax], 5   ; ERROR: The assembler doesn't know how big 5 is!
```

<p>Does "5" mean 1 byte (<code>05</code>), 2 bytes (<code>00 05</code>), 4 bytes, or 8 bytes? You must specify the size:</p>
<ul>
<li><code>BYTE PTR [rax]</code> → 1 byte (8 bits)</li>
<li><code>WORD PTR [rax]</code> → 2 bytes (16 bits)</li>
<li><code>DWORD PTR [rax]</code> → 4 bytes (32 bits)</li>
<li><code>QWORD PTR [rax]</code> → 8 bytes (64 bits)</li>
</ul>

```asm [asm — explicit size]
mov DWORD PTR [rax], 5   ; Writes the 4-byte integer 5 into memory at address [rax]!
```

## 7. What You Need to Know for Memory Challenges {#challenge-patterns}

<p>In pwn.college Memory challenges, you will commonly be asked to:</p>
<ol>
<li>
<strong>Read from memory:</strong> <em>"Load the 64-bit value at the address stored in rdi into rax"</em>

```asm [asm]
mov rax, [rdi]
```

</li>
<li>
<strong>Write to memory:</strong> <em>"Store the value from rax into the memory location pointed to by rsi"</em>

```asm [asm]
mov [rsi], rax
```

</li>
<li>
<strong>Read with an offset:</strong> <em>"Load the value 8 bytes past the stack pointer into rax"</em>

```asm [asm]
mov rax, [rsp + 8]
```

</li>
<li>
<strong>Save and restore with the stack:</strong> <em>"Swap the values of rax and rbx using only the stack"</em>

```asm [asm]
push rax    ; Put rax on the stack
push rbx    ; Put rbx on the stack
pop rax     ; Pops the top (which was rbx) into rax!
pop rbx     ; Pops the next (which was rax) into rbx!
```

</li>
</ol>
