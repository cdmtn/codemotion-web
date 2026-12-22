---
name: Extensions Introduction
description: Welcome to the CodeMotion IDE extensions system! Extensions allow you to customize and extend the functionality of the IDE to suit your needs.
icon: puzzle
date: 1784812800
order: 2
category: extensions
---

## Getting Started

To create your first extension, follow these steps:

### 1. Create the Extensions Folder

Create a folder for your extensions in the appropriate directory.

### 2. Create a `package.json`

Each extension requires a `package.json` file with the following basic fields:

```json
{
  "name": "my-extension",
  "displayName": "My Extension",
  "description": "A brief description of what this extension does",
  "version": "1.0.0",
  "main": "extension.js",
  "icon": "puzzle",
  "platform": ["all"],
  "permissions": [],
  "activeOn": ["load"]
}
```

| Field           | Required | Description                                             |
|-----------------|----------|---------------------------------------------------------|
| `name`          | Yes      | Unique identifier for your extension                   |
| `displayName`   | Yes      | Human-readable name shown in the IDE                   |
| `description`   | Yes      | Short description of what the extension does           |
| `version`       | Yes      | Semantic version string                                |
| `main`          | Yes      | Entry point JavaScript file (without `.js` extension)  |
| `icon`          | No       | Icon file name or material icon name                   |
| `platform`      | Yes      | Array of platforms: `["win"]`, `["mac"]`, `["linux"]`, or `["all"]` |
| `permissions`   | Yes      | Array of API permissions the extension needs           |
| `activeOn`      | Yes      | Activation events: `["load"]`, `["language:python"]`, etc. |
| `settings`      | No       | Array of configurable settings (see [Extension Settings](/documentation/extensions-settings)) |

### 3. Minimum Example

Here's a minimal extension that logs a message when a file is opened:

```json
{
  "name": "file-opener-logger",
  "displayName": "File Opener Logger",
  "description": "Logs a message when a file is opened",
  "version": "1.0.0",
  "main": "extension.js",
  "icon": "puzzle",
  "platform": ["all"],
  "permissions": ["events.onFileOpened"],
  "activeOn": ["load"]
}
```

```javascript
// extension.js
events.onFileOpened((file) => {
  console.log(`File opened: ${file.path}`);
});
```

:::note
The `permissions` array specifies which APIs your extension needs access to. Always include only the permissions you actually use.
:::

## Testing Your Extension

After creating your extension, you can test it by:

1. Restarting the IDE
2. Opening a file
3. Checking the console for your log message

## Next Steps

- Add [configurable settings](/documentation/extensions-settings) to your extension
- Learn about [defining your own language](/documentation/extensions-define-your-own-language)
- Explore the [Permissions API](/documentation/extensions-permissions-api)
- Create [on-hover documentation](/documentation/extensions-on-hover)
