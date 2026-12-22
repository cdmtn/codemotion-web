---
name: Extension Verification
description: Requirements and guidelines for getting your extension verified and published to the extension marketplace.
icon: shield-check
date: 1784812800
order: 3
category: extensions
---

## Overview

To publish an extension to the marketplace and receive a **Verified** badge, your extension must meet all the requirements listed below. Extensions that violate these rules will be declined.

## Security Rules

### No External Scripts

External shell scripts are not allowed. Your extension must not download or execute scripts from external URLs (e.g., from a website, CDN, or remote server).

**Why:** External files can be replaced or modified at any time after review, making it a security risk.

**Instead:** Include all scripts directly in your extension folder.

```txt
my-extension/
├── package.json
├── index.js
├── helper.js < local script (OK)
└── scripts/
    └── setup.ps1 < local script (OK)
```

:::warning
Any extension that fetches and executes remote scripts will be **immediately declined**.
:::

### No Remote Code Execution

Do not use `eval()`, `Function()`, `new Function()`, or any other mechanism that executes dynamically constructed code from external sources.

### No Network Requests to Untrusted Sources

Extensions should not make arbitrary HTTP requests. If your extension needs to communicate with an API, it must be clearly stated in the description and the endpoints must be whitelisted during review.

### No Credential Theft

Extensions must not collect, transmit, or store user credentials, tokens, or personal data without explicit user consent.

### No File System Abuse

Extensions should only access files within their own folder or files explicitly opened by the user. Do not scan or modify files outside the user's workspace.

## Code Quality Rules

### No Minified/Obfuscated Code

Your extension source code must be readable and human-reviewable. Minified, obfuscated, or unreadable code will be declined.

### Use Permissions Correctly

Only request the permissions your extension actually needs. Over-requesting permissions is a red flag.

```json
{
  "permissions": [
    "config.get",
    "ui.createElement",
    "js.setInterval"
  ]
}
```

Do not request `shell.exec` if you only need `config.get`. Do not request `window.create` if you only need `css.load`.

### No Dangerous Shell Commands

Do not use `shell.exec` or `shell.run` to execute system commands that could damage the user's system. Examples of prohibited commands:

- `rm -rf` or `Remove-Item -Recurse`
- `format`, `diskpart`, `dd`
- Modifying system registry or system files
- Installing software without user consent

## Content Rules

### Accurate Description

Your extension's `displayName` and `description` must accurately reflect what the extension does. Misleading names or descriptions will be declined.

### No Malicious Behavior

Extensions must not:

- Modify other extensions or the IDE itself
- Disable security features
- Run background processes that consume excessive resources
- Display unwanted ads or popups
- Redirect users to external websites without consent

### No Bundle Bloat

Keep your extension lightweight. Do not include unnecessary files, large binaries, or unrelated dependencies.

## Package.json Requirements

Your `package.json` must include all required fields:

```json
{
  "name": "my-extension",
  "displayName": "My Extension",
  "description": "Accurate description of functionality",
  "version": "1.0.0",
  "main": "index",
  "icon": "icon.svg",
  "platform": ["all"],
  "permissions": [],
  "activeOn": ["load"]
}
```

| Field           | Requirement                                            |
|-----------------|--------------------------------------------------------|
| `name`          | Must be unique, lowercase, hyphen-separated            |
| `displayName`   | Must not contain misleading claims                     |
| `description`   | Must accurately describe functionality                 |
| `version`       | Must follow semantic versioning                        |
| `main`          | Must point to a valid entry file                       |
| `platform`      | Must specify supported platforms                       |
| `permissions`   | Must only include necessary permissions                |
| `activeOn`      | Must specify valid activation events                   |

## Review Process

1. **Automated Check** — Your package.json is validated for required fields and correct permission usage
2. **Code Review** — Source code is reviewed for security violations and code quality
3. **Functional Test** — Extension is tested in a clean environment
4. **Manual Review** — Final human review for edge cases

Extensions that pass all checks receive the **Verified** badge.

## Common Rejection Reasons

| Reason                              | Fix                                                    |
|-------------------------------------|--------------------------------------------------------|
| External scripts downloaded         | Include scripts locally in your extension folder       |
| Obfuscated/minified code            | Submit readable, original source code                  |
| Over-requested permissions          | Remove unused permissions from `permissions` array     |
| Misleading description              | Update `description` to match actual functionality     |
| Dangerous shell commands            | Remove or restrict destructive operations              |
| Missing required fields             | Add all required fields to `package.json`              |
| No `platform` field                 | Add `"platform": ["all"]` or specific platforms        |
