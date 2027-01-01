---
title: "13 · Building a Web Server"
---

<div class="doc-eyebrow">module 13 <span class="tag tag-info">11 challenges</span></div>

# Building a Web Server

<p class="lead">
The Computing 101 capstone: build a concurrent HTTP/1.0 GET &amp; POST web server from scratch in pure x86-64 assembly using Linux networking syscalls, network byte order, and <code>fork</code>.
</p>
<div class="page-meta">
<span><strong>Source:</strong> <code>/computing-101/building-a-web-server/</code></span>
<span><strong>Syscalls:</strong> <code>socket</code> (41), <code>bind</code> (49), <code>listen</code> (50), <code>accept</code> (43), <code>fork</code> (57), <code>close</code> (3)</span>
</div>

## 1. The Server Syscall Lifecycle {#net-syscalls}

<div class="diagram">
<svg width="650" height="86" viewBox="0 0 650 86" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="4" y="20" width="90" height="44" rx="7" fill="var(--bg-elev)" stroke="var(--accent)"/>
<text x="49" y="40" text-anchor="middle" fill="var(--accent)" font-family="var(--font-mono)" font-size="11" font-weight="600">socket</text>
<text x="49" y="55" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="9.5">rax=41</text>

<path d="M96 42 H112" stroke="var(--border-strong)" stroke-width="1.5"/>
<rect x="114" y="20" width="84" height="44" rx="7" fill="var(--bg-elev)" stroke="var(--accent)"/>
<text x="156" y="40" text-anchor="middle" fill="var(--accent)" font-family="var(--font-mono)" font-size="11" font-weight="600">bind</text>
<text x="156" y="55" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="9.5">rax=49</text>

<path d="M200 42 H216" stroke="var(--border-strong)" stroke-width="1.5"/>
<rect x="218" y="20" width="84" height="44" rx="7" fill="var(--bg-elev)" stroke="var(--accent)"/>
<text x="260" y="40" text-anchor="middle" fill="var(--accent)" font-family="var(--font-mono)" font-size="11" font-weight="600">listen</text>
<text x="260" y="55" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="9.5">rax=50</text>

<path d="M304 42 H320" stroke="var(--border-strong)" stroke-width="1.5"/>
<rect x="322" y="20" width="88" height="44" rx="7" fill="var(--green-soft)" stroke="var(--green)"/>
<text x="366" y="40" text-anchor="middle" fill="var(--green)" font-family="var(--font-mono)" font-size="11" font-weight="600">accept</text>
<text x="366" y="55" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="9.5">rax=43</text>

<path d="M412 42 H428" stroke="var(--border-strong)" stroke-width="1.5"/>
<rect x="430" y="20" width="80" height="44" rx="7" fill="var(--purple-soft)" stroke="var(--purple)"/>
<text x="470" y="40" text-anchor="middle" fill="var(--purple)" font-family="var(--font-mono)" font-size="11" font-weight="600">fork</text>
<text x="470" y="55" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="9.5">rax=57</text>

<path d="M512 42 H528" stroke="var(--border-strong)" stroke-width="1.5"/>
<rect x="530" y="20" width="116" height="44" rx="7" fill="var(--bg-elev)" stroke="var(--border-strong)"/>
<text x="588" y="39" text-anchor="middle" fill="var(--text)" font-family="var(--font-mono)" font-size="10.5">read/write</text>
<text x="588" y="54" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="9.5">close (rax=3)</text>
</svg>
</div>

<div class="table-wrap">
<table>
<thead><tr><th><code>rax</code></th><th>Syscall</th><th>Arguments (<code>rdi</code>, <code>rsi</code>, <code>rdx</code>)</th><th>Returns (<code>rax</code>)</th></tr></thead>
<tbody>
<tr><td><code>41</code></td><td><code>socket</code></td><td><code>AF_INET</code> (<code>2</code>), <code>SOCK_STREAM</code> (<code>1</code>), protocol (<code>0</code>)</td><td>Server socket FD</td></tr>
<tr><td><code>49</code></td><td><code>bind</code></td><td>socket FD, pointer to <code>sockaddr_in</code>, size (<code>16</code>)</td><td><code>0</code> on success</td></tr>
<tr><td><code>50</code></td><td><code>listen</code></td><td>socket FD, backlog (e.g. <code>0</code>)</td><td><code>0</code> on success</td></tr>
<tr><td><code>43</code></td><td><code>accept</code></td><td>socket FD, client addr ptr (or <code>0</code>), addrlen ptr (or <code>0</code>)</td><td>Client socket FD</td></tr>
<tr><td><code>57</code></td><td><code>fork</code></td><td>(none)</td><td><code>0</code> in child, child PID in parent</td></tr>
<tr><td><code>3</code></td><td><code>close</code></td><td>file descriptor to close</td><td><code>0</code> on success</td></tr>
<tr><td><code>60</code></td><td><code>exit</code></td><td>exit status (<code>0</code>)</td><td>—</td></tr>
</tbody>
</table>
</div>

::: info Where Do Constants Like AF_INET Live?
<p>
Assembly doesn't know C macro names like <code>AF_INET</code> or <code>SOCK_STREAM</code>. Look up their integer values by grepping <code>/usr/include</code> (e.g. <code>grep -rn "AF_INET" /usr/include/</code>).
</p>
:::

## 2. <code>struct sockaddr_in</code> &amp; Network Byte Order {#bind}

<p>
Network protocols use <strong>big-endian</strong> ("network byte order") instead of x86's little-endian! For port <code>80</code> (<code>0x0050</code>), memory must hold bytes <code>00 50</code> — so on little-endian x86, write the 16-bit word <strong><code>0x5000</code></strong>.
</p>

```asm [16-byte struct sockaddr_in layout (build on stack at rsp)]
bytes 0..1    AF_INET = 2           (WORD: 0x0002 → bytes 02 00)
bytes 2..3    port 80 = 00 50       (write WORD 0x5000 on LE x86!)
bytes 4..7    IP 0.0.0.0            (four 0 bytes)
bytes 8..15   padding               (eight 0 bytes)
; Total size passed in rdx = 16
```

## 3. HTTP Responses, GET, POST &amp; Concurrency {#http}

<ul>
<li><strong>Static response:</strong> <code>write(client_fd, "HTTP/1.0 200 OK\r\n\r\n", 19)</code>.</li>
<li><strong>Dynamic GET:</strong> <code>read</code> HTTP request → parse path between <code>GET </code> and <code> HTTP</code> → <code>open(path, O_RDONLY)</code> → <code>read</code> file → <code>write</code> <code>200 OK\r\n\r\n</code> + file bytes.</li>
<li><strong>Iterative server:</strong> wrap <code>accept → read → handle → write → close</code> in a loop so it serves many requests sequentially.</li>
<li><strong>Concurrent server (<code>fork</code>):</strong> right after <code>accept</code>, call <code>fork</code> (<code>rax=57</code>):
<ul>
<li><strong>Child (<code>rax == 0</code>):</strong> close server FD, handle request, close client FD, <code>exit(0)</code>.</li>
<li><strong>Parent (<code>rax != 0</code>):</strong> close client FD, jump back to <code>accept</code> next client!</li>
</ul>
</li>
<li><strong>POST requests:</strong> parse path, open file for writing/creating, find body start right after <strong><code>\r\n\r\n</code></strong>, compute body length (either from <code>Content-Length</code> header OR simpler: <code>total_bytes_read - header_length</code>), <code>write</code> body to file, close, and reply <code>HTTP/1.0 200 OK\r\n\r\n</code>.</li>
<li><strong>Combined GET + POST server:</strong> inspect the first few bytes of the request (<code>"GET"</code> vs <code>"POST"</code>) and dispatch to the matching handler inside the forked child!</li>
</ul>
