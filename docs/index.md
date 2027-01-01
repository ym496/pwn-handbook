---
layout: doc
title: pwn.college Dojos — Study Notes & Reference
---

# pwn.college Dojos — Study Notes

Hey! I'm working through the [pwn.college](https://pwn.college/) dojos and wanted a clean, permanent reference I could come back to later instead of re-watching lectures or digging back through old challenges. I put it together for myself, and hopefully it's helpful if you're learning through these dojos too.

Everything here is organized as plain-English booklets with diagrams, runnable examples, and searchable reference tables. Use the sidebar, the top navigation, or press **`/`** (`Ctrl+K`) to search for any command, instruction, or syscall.

## What's Inside

- **[Introduction](./assembly-lectures/)** *(4 slide-illustrated guides)* — Visual companion notes introducing Computer Architecture, Assembly Language, Registers, and Memory with the lecture slide diagrams embedded alongside the explanations.
- **[Linux Luminarium](./linux-luminarium/)** *(16 modules · 126 challenges)* — Complete refresher covering paths, core commands, `man`/`help`, globbing, piping & FIFOs, shell variables, `tr`/`head`/`cut`/`sort`, processes & jobs, users, permissions & SUID, scripting, `screen`/`tmux`, `PATH`, common multi-user security pitfalls, and recovery basics.
- **[Computing 101](./computing-101/)** *(13 modules · 132 challenges)* — Low-level foundations from scratch: x86-64 registers, memory, stack frames, GDB introspection, Linux syscalls, number encodings, endianness, bitwise ops, `atoi`/`itoa`/`printf`, and building a concurrent HTTP web server in pure assembly.

## My 6-Month Belt Strategy

On pwn.college, **White Belt** is just the starting rank you get when you sign up — so my plan is to move quickly through **Linux Luminarium** and **Computing 101** to build solid fundamentals, then work through the four earned belts in order:

<div class="belt-list">
  <div class="belt-row">
    <span class="belt-swatch" style="background:#f97316;"></span>
    <div class="belt-body"><strong>Orange Belt — Intro to Cybersecurity:</strong> Broad security foundations across web security, intercepting communication, cryptography, access control, reverse engineering, binary exploitation, and integrated security.</div>
  </div>
  <div class="belt-row">
    <span class="belt-swatch" style="background:#eab308;"></span>
    <div class="belt-body"><strong>Yellow Belt — Program Security:</strong> How programs run under the hood and how they break (memory errors, shellcoding, reverse engineering, program interaction — Computing 101 feeds straight here).</div>
  </div>
  <div class="belt-row">
    <span class="belt-swatch" style="background:#22c55e;"></span>
    <div class="belt-body"><strong>Green Belt — System Security:</strong> Operating system boundaries, privilege separation, kernel-level concepts, sandboxing, and OS-level mitigations.</div>
  </div>
  <div class="belt-row">
    <span class="belt-swatch" style="background:#3b82f6;"></span>
    <div class="belt-body"><strong>Blue Belt — Software Exploitation:</strong> Advanced binary exploitation, bypassing modern mitigations, and deep memory corruption techniques (the highest rank on pwn.college).</div>
  </div>
</div>

## Quick Tips for Reading

- **Dark / Light mode:** Toggle in the top-right corner — diagrams and code blocks adapt to both.
- **Fast lookup:** Press **`/`** or **`Ctrl+K`** to search across all three booklets at once.
- **Reference tables:** Each dojo booklet ends with filterable cheatsheets for instructions, syscalls, commands, and plain-English glossary terms.
