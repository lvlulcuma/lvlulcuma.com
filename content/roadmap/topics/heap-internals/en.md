---
# Roadmap topic. Its title and summary show on every job page that lists "heap-internals" in learn.yml.
# Write text under the dashes to give it its own page: lvlulcuma.com/en/roadmap/topics/heap-internals/
title: "How memory allocators work"
summary: "Why heap bugs behave so differently from one program to the next: how glibc malloc (tcache and bins), the Windows heaps, jemalloc and browser allocators such as Chrome's PartitionAlloc reuse freed memory, which decides whether a use-after-free can be controlled. And how allocators fight back: since glibc added Safe-Linking in 2020, an attacker first needs a heap address leak."
---
