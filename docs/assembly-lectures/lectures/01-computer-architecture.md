---
title: "01 · Computer Architecture"
---

<div class="doc-eyebrow">lecture 01 <span class="tag tag-info">self-contained guide</span></div>

# Computer Architecture: What Is a Computer Actually Doing?

<p class="lead">
A clear, from-scratch explanation of how hardware runs software, why memory is designed the way it is, and where security vulnerabilities come from.
</p>

<div class="page-meta">
<span><strong>Series:</strong> Introduction</span>
<span><strong>Core ideas:</strong> CPU, CU, ALU, Registers, Cache vs. RAM, Von Neumann, <code>rip</code></span>
</div>

## 1. The Mental Model: What Is a Computer? {#mental-model}

<p>
At its core, a computer is not a magical brain. It is an extremely fast, simple calculator.
</p>
<p>Think of your computer as having three physical parts on the desk:</p>
<ol>
<li><strong>The Worker (the CPU):</strong> A super-fast worker sitting at a desk with a pocket calculator. This worker can only do one simple instruction at a time (like "add two numbers" or "copy this number to another box").</li>
<li><strong>The Scratchpad (RAM / Memory):</strong> A giant grid of numbered cubbies (boxes). If the worker needs to remember information for later, they write it down on a card and place it in box #100.</li>
<li><strong>The Filing Cabinet (Disk / SSD):</strong> A huge filing cabinet across the room. It holds everything permanently (your games, operating system, photos). Walking over to the cabinet is very slow, so the worker only opens files from the cabinet by copying them onto their desk (RAM) first.</li>
</ol>

## 2. "All Roads Lead to the CPU" {#all-roads-cpu}

<p>
You might write programs in Python, C, JavaScript, or Rust. But the physical CPU chip does not understand words like <code>print("hello")</code> or <code>if (x == 5)</code>.
</p>

<figure class="slide-figure">
<img src="https://ik.imagekit.io/4faogt5dx/pwn/lecture1/slide-3.png" alt="All roads lead to the CPU" />
<figcaption>Slide 3: High-level languages must all convert down to raw CPU instructions.</figcaption>
</figure>

<p>To run your program, your human-readable code must be translated into numbers (bytes) that the CPU understands:</p>
<ul>
<li><strong>Compiled Languages (C, C++, Rust):</strong> A tool called a <strong>compiler</strong> translates your entire program ahead of time into a file full of raw machine instructions (numbers). When you double-click the file, the CPU reads those numbers directly.</li>
<li><strong>Interpreted Languages (Python, JavaScript):</strong> Another program (the Python interpreter) runs on the CPU. It reads your Python code line by line, and the interpreter translates each line into CPU instructions on the fly.</li>
</ul>

::: info Key Takeaway
<p>
No matter how modern or high-level your language is, at the bottom of the stack, the CPU only executes <strong>machine instructions</strong>. That is why learning assembly is so powerful: it allows you to see the real machine, without any language hiding the truth from you.
</p>
:::

## 3. Inside the CPU: CU, ALU, and Registers {#inside-cpu}

<p>Let's zoom into the CPU chip itself. What is inside?</p>

<figure class="slide-figure">
<img src="https://ik.imagekit.io/4faogt5dx/pwn/lecture1/slide-6.png" alt="Inside the CPU" />
<figcaption>Slide 6: The three core components inside the CPU.</figcaption>
</figure>

<p>The CPU has three main components working together every fraction of a second:</p>
<ul>
<li><strong>1. The Control Unit (CU):</strong> The manager. It fetches the next instruction from memory, figures out what it means (decodes it), and tells the other parts of the chip what to do.</li>
<li><strong>2. The ALU (Arithmetic Logic Unit):</strong> The calculator. It does all the math (addition, subtraction, multiplication) and logic checks (comparing if two numbers are equal).</li>
<li><strong>3. The Registers:</strong> The worker's hands. Registers are tiny storage slots sitting directly on the CPU. They are the fastest storage in the entire computer. When the CPU wants to add two numbers, it puts one number in Register A, the second number in Register B, and tells the ALU to add them together.</li>
</ul>

## 4. Why Do We Have Caches and RAM? (The Speed Hierarchy) {#caches-ram}

<p>Why don't we just make the entire computer out of registers?</p>

<figure class="slide-figure">
<img src="https://ik.imagekit.io/4faogt5dx/pwn/lecture1/slide-7.png" alt="Memory Hierarchy" />
<figcaption>Slide 7 &amp; 8: The speed vs. size pyramid.</figcaption>
</figure>

::: tip The Desk vs. The Warehouse Analogy
<p>Imagine you are cooking in a kitchen:</p>
<ul>
<li><strong>Registers = Your Hands:</strong> You can only hold 2 or 3 ingredients at a time, but using them is instantaneous (less than 1 nanosecond).</li>
<li><strong>L1 / L2 / L3 Cache = The Cutting Board:</strong> Space right in front of you. Holds ingredients you will need in the next minute.</li>
<li><strong>RAM (Memory) = The Refrigerator:</strong> Across the kitchen. Holds lots of food, but you have to walk over and open the door (takes ~150 to 200 clock cycles).</li>
<li><strong>Hard Drive (SSD / Disk) = The Grocery Store:</strong> Down the street. Has everything in the world, but walking there takes thousands of times longer.</li>
</ul>
:::

<p>
Because RAM is physically located across the motherboard from the CPU, fetching data from RAM takes around <strong>200 clock cycles</strong>. That is why modern CPUs have tiny, high-speed <strong>Caches (L1, L2, L3)</strong> built right onto the chip to hold data you frequently use.
</p>

## 5. The Von Neumann Architecture: Where Hacking Begins {#von-neumann}

<figure class="slide-figure">
<img src="https://ik.imagekit.io/4faogt5dx/pwn/lecture1/slide-9.png" alt="John Mauchly, J. Presper Eckert &amp; John von Neumann" />
<figcaption>Slide 9: John Mauchly, J. Presper Eckert, and John von Neumann (1945).</figcaption>
</figure>

<p>
In early computers (like the 1940s ENIAC), computers were programmed by people physically plugging cables into different sockets and flipping switches. To run a different calculation, technicians spent days rewiring the whole machine.
</p>
<p>
In 1945, mathematicians and engineers (John Mauchly, J. Presper Eckert, and John von Neumann) designed a radically simpler computer: <strong>The Stored-Program Computer</strong>.
</p>

::: info The Stored-Program Rule
<p>
Instead of rewiring cables, we write the instructions down as numbers and store them in the <strong>same exact memory (RAM)</strong> where we store regular data (like text or numbers).
</p>
:::

::: danger Why This Created Cybersecurity
<p>
Think about what this means: <strong>to a computer, code and data are the exact same thing — just numbers in RAM.</strong>
</p>
<p>The number <code>0x90</code> could mean:</p>
<ul>
<li>The brightness of a pixel in a photo.</li>
<li>The letter <code>'É'</code> in a text document.</li>
<li>The CPU instruction <code>nop</code> ("do nothing").</li>
</ul>
<p>
Because the CPU cannot tell whether a byte in memory was written by the programmer as code or typed by a user as data, <strong>if you can trick the CPU into pointing its instruction pointer at your user input, the CPU will happily execute your input as code!</strong>
</p>
<p>
This is the fundamental origin of software hacking: buffer overflows, code injection, and shellcoding all exist because of this single 1945 architectural decision.
</p>
:::

## 6. The Core Loop: How a CPU Runs Instructions {#core-loop}

<p>
Every CPU core runs one simple mechanical loop in an endless cycle, billions of times every second:
</p>

```text [CPU execution cycle]
Step 1: FETCH   --> Read the next instruction from memory at address [rip]
Step 2: DECODE  --> Figure out what that instruction means (e.g., "Add rax and rbx")
Step 3: EXECUTE --> The ALU performs the math or moves the data
Step 4: ADVANCE --> Move [rip] forward to point to the next instruction in line
```

<p>
<code>rip</code> stands for <strong>Instruction Pointer</strong>. It is simply a register that holds the memory address of the next instruction the CPU is supposed to run.
</p>
<p>
When you hear security people say <em>"I hijacked control flow"</em>, all it means is: <strong>they found a bug that overwrote the number stored in <code>rip</code></strong>. Once you control <code>rip</code>, you tell the CPU what to execute next.
</p>
