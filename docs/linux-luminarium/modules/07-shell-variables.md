---
title: "07 · Shell Variables — Linux Luminarium"
---

<div class="doc-eyebrow">linux luminarium · module 07 <span class="tag tag-info">8 challenges</span></div>

# Shell Variables

<p class="lead">Reading, setting, quoting, and exporting variables, command substitution <code>$(...)</code>, and reading input/files directly via the <code>read</code> builtin.</p>

## Setting, Reading &amp; Quoting {#basics}

```bash [bash]
# Read with $ (variable expansion); case-sensitive!
echo $PWD
echo $FLAG

# Set with = — NO spaces around =, NO leading $!
PWN=COLLEGE

# Multi-word values require quotes
PWN="COLLEGE YEAH"
```

## Local vs. Exported Variables &amp; <code>env</code> {#export}

<ul>
<li>By default, variables are <strong>local</strong> to your shell — child processes (like <code>sh</code> or <code>/challenge/run</code>) do <strong>not</strong> inherit them.</li>
<li><strong><code>export VAR=val</code></strong> (or <code>export VAR</code>) passes the variable into the environment of child processes.</li>
<li><strong><code>env</code></strong> prints every exported environment variable currently set.</li>
</ul>

## Command Substitution — <code>$(cmd)</code> {#cmd-sub}

```bash [bash — prefer $() over legacy backticks]
FLAG=$(cat /flag)
# Nestable (unlike `backticks`!):
NESTED=$(cat $(find / -name flag))
```

## <code>read</code> Builtin (Input &amp; Files) {#read-builtin}

```bash [bash — read from user or directly from a file]
# Prompt user and store stdin line into variable
read -p "INPUT: " MY_VAR

# Read a file without "Useless Use of Cat":
read PWN < /challenge/read_me
```

<p>Bonus: because <code>read</code> is a bash builtin, it still works even if <code>PATH</code> is broken or <code>cat</code> is deleted (see Modules 14 &amp; 16!).</p>
