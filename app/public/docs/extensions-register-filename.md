---
name: Register a New Filename
description: Register specific filenames to associate them with custom properties, icons, and language modes in CodeMotion.
icon: file-edit
date: 1784812800
order: 9
category: extensions
---

## Registration

Add a `filenames.register` entry to your extension's `package.json`:

```json
{
  "name": "my-language-extension",
  "displayName": "My Language",
  "description": "Adds support for My Language",
  "version": "1.0.0",
  "main": "extension.js",
  "icon": "file-code",
  "permissions": [],
  "activeOn": {},
  "filenames": {
    "register": "./filenames.json"
  }
}
```

## Configuration

Create a `filenames.json` file mapping specific filenames to their properties:

```json
{
  "slimconfig.json": {
    "icon": "file-json-outline",
    "name": "Slim Configuration",
    "mode": "json"
  },
  "run-slim.js": {
    "icon": "language-javascript",
    "name": "Slim Runner Script",
    "mode": "javascript"
  },
  ".slimrc": {
    "icon": "cog-outline",
    "name": "Slim RC File",
    "mode": "yaml"
  }
}
```

### Fields

| Field        | Type   | Description                                      |
| ------------ | ------ | ------------------------------------------------ |
| Filename key | string | The exact filename (e.g., `slimconfig.json`)     |
| `icon`       | string | Icon name displayed in the file explorer         |
| `name`       | string | Human-readable name for the file                 |
| `mode`       | string | Language mode identifier for syntax highlighting |

## Example

When you register `slimconfig.json`:

```json
{
  "slimconfig.json": {
    "icon": "file-json-outline",
    "name": "Slim Configuration",
    "mode": "json"
  }
}
```

Any file named exactly `slimconfig.json` will:

- Display the `file-json-outline` icon in the explorer
- Show "Slim Configuration" as the file description
- Use JSON syntax highlighting

:::note
Filename registration is case-sensitive. `Slimconfig.json` and `slimconfig.json` are treated as different files.
:::

## Multiple Filenames

Register multiple filenames in a single configuration file:

```json
{
  "package.json": {
    "icon": "language-json",
    "name": "NPM Package",
    "mode": "json"
  },
  "tsconfig.json": {
    "icon": "language-typescript",
    "name": "TypeScript Config",
    "mode": "json"
  },
  ".eslintrc": {
    "icon": "cog-outline",
    "name": "ESLint Configuration",
    "mode": "yaml"
  }
}
```

:::warning
Registering common filenames like `package.json` may override default behavior. Only register filenames if you need custom handling.
:::

## Next Steps

- [Register file extensions](/documentation/extensions-register-file-extension) for file type associations
- [Define your language](/documentation/extensions-define-your-own-language) for syntax highlighting
- Create [on-hover documentation](/documentation/extensions-on-hover) for your language
