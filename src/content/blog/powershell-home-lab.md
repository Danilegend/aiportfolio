---
cover: "/images/blog/powershell-pic.jpg"
category: "Networking"
title: "My PowerShell Home Lab: Five Scripts I Actually Use"
date: 2025-09-03
tags: ["PowerShell", "Windows", "Home Lab"]
excerpt: "Small automation wins that save time each week and taught me scripting fundamentals — one script at a time."
---

## Why a home lab

Reading about PowerShell is fine. Running PowerShell against a machine you
actually care about is what makes it stick. My "lab" is just my own Windows
11 desktop — but I deliberately treat it like a small fleet.

Five scripts I run weekly.

## 1. Disk health check

```powershell
Get-PhysicalDisk | Select FriendlyName, MediaType, HealthStatus, OperationalStatus
```

Ten seconds. Tells me if any drive is degrading before it starts making
noise. This one habit has already warned me about a bad SSD.

## 2. Top disk consumers

```powershell
Get-ChildItem C:\Users\$env:USERNAME -Recurse -File -ErrorAction SilentlyContinue |
  Sort-Object Length -Descending |
  Select-Object -First 20 FullName, @{N='MB';E={[math]::Round($_.Length/1MB,1)}}
```

Replaces a third-party tool and teaches you how `Sort-Object` and calculated
properties work. Great starter script.

## 3. Network smoke test

```powershell
Test-Connection 1.1.1.1 -Count 3
Resolve-DnsName google.com | Select -First 5
```

If a user says "the internet is broken," these two commands distinguish
"network problem" from "DNS problem" from "nothing is wrong, please reboot."

## 4. Windows update audit

```powershell
Get-HotFix | Sort-Object InstalledOn -Descending | Select -First 10
```

Useful when someone asks "am I up to date?" — before you run a full update
cycle, check what's actually installed.

## 5. Cleanup old temp files

```powershell
Get-ChildItem $env:TEMP -Recurse -File -ErrorAction SilentlyContinue |
  Where-Object LastWriteTime -lt (Get-Date).AddDays(-30) |
  Remove-Item -Force -ErrorAction SilentlyContinue
```

Not glamorous, but it frees a few GB every couple of months.

## What this taught me

The value wasn't the scripts themselves — it was learning to **think in
objects** (everything PowerShell returns is an object with properties, not
just text) and to **fail safely** (`-ErrorAction SilentlyContinue`, `-WhatIf`
before `Remove-Item`).

If you're studying IT support: don't wait until you have a "real" lab. Use
the machine you're sitting in front of.