---
name: Register a New File Extension
description: Register custom file extensions to associate them with specific languages and editors in CodeMotion.
icon: file-replace-outline
date: 1784812800
order: 8
category: extensions
---

## Registration

Add a `fileExtensions.register` entry to your extension's `package.json`:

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
  "fileExtensions": {
    "register": "./file-extensions.json"
  }
}
```

## Configuration

Create a `file-extensions.json` file mapping file extensions to their properties:

```json
{
  "slimconfig": {
    "icon": "file-cog-outline",
    "name": "Slim Config File",
    "mode": "slim-config"
  },
  "mylang": {
    "icon": "file-code-outline",
    "name": "My Language File",
    "mode": "my-lang"
  },
  "widget": {
    "icon": "widgets-outline",
    "name": "Widget Definition",
    "mode": "widget-lang"
  }
}
```

### Fields

| Field         | Type   | Description                                             |
| ------------- | ------ | ------------------------------------------------------- |
| Extension key | string | The file extension without the dot (e.g., `slimconfig`) |
| `icon`        | string | Icon name displayed in the file explorer                |
| `name`        | string | Human-readable name for the file type                   |
| `mode`        | string | Language mode identifier to use for syntax highlighting |

## Example

When you register `.slimconfig` files:

```json
{
  "slimconfig": {
    "icon": "file-cog-outline",
    "name": "Slim Config File",
    "mode": "slim-config"
  }
}
```

Files with this extension will:

- Display the `file-cog-outline` icon in the explorer
- Show "Slim Config File" as the file type
- Use the `slim-config` language mode for syntax highlighting

:::note
The `mode` value must match a registered language mode. If you're defining a new language, make sure the language is registered first.
:::

## Multiple Extensions

You can register multiple file extensions in a single configuration file:

```json
{
  "v1": {
    "icon": "file-code-outline",
    "name": "Version 1 Config",
    "mode": "config-v1"
  },
  "v2": {
    "icon": "file-code-outline",
    "name": "Version 2 Config",
    "mode": "config-v2"
  },
  "v2.json": {
    "icon": "file-json-outline",
    "name": "Version 2 JSON Config",
    "mode": "config-v2"
  }
}
```

## Next Steps

- [Register filenames](/documentation/extensions-register-filename) for specific file names
- [Define your language](/documentation/extensions-define-your-own-language) for syntax highlighting
- Register [templates](/documentation/extensions-register-templates) for new files
