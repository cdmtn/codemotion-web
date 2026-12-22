---
name: Extension Settings
description: Add configurable settings to your extension with a built-in settings modal. Supports switches, ranges, inputs, and dropdowns.
icon: tune-variant
date: 1784812800
order: 8
category: extensions
---

## Overview

Extensions can define configurable settings that appear in a dedicated settings modal. Users can change these settings from the Installed Extensions list by clicking your username in topbar.

Settings are stored in a `config.json` file inside your extension's folder and are read live — changes apply without restarting the IDE.

## Defining Settings

Add a `settings` array to your `package.json`:

```json
{
  "name": "my-extension",
  "displayName": "My Extension",
  "description": "An extension with settings",
  "version": "1.0.0",
  "main": "index.js",
  "icon": "puzzle",
  "platform": ["all"],
  "activeOn": ["load"],
  "permissions": ["config.get"],
  "settings": [
    {
      "id": "greeting",
      "type": "switch",
      "title": "Enable greeting",
      "description": "Show a greeting notification on startup",
      "default": true
    },
    {
      "id": "interval",
      "type": "range",
      "title": "Update interval",
      "description": "How often to check for updates (seconds)",
      "min": 5,
      "max": 60,
      "default": 15,
      "step": 5,
      "prefix": "s"
    },
    {
      "id": "userName",
      "type": "input",
      "title": "Your name",
      "description": "Name used in messages",
      "placeholder": "Enter your name"
    },
    {
      "id": "theme",
      "type": "dropdown",
      "title": "Theme",
      "description": "Select a color theme",
      "options": ["dark", "light", "auto"],
      "default": "dark"
    }
  ]
}
```

## Setting Types

### `switch`

A boolean toggle (on/off).

```json
{
  "id": "showNotif",
  "type": "switch",
  "title": "Show notifications",
  "description": "Display notifications on events",
  "default": true
}
```

### `range`

A numeric slider with min, max, and step.

```json
{
  "id": "fontSize",
  "type": "range",
  "title": "Font size",
  "description": "Editor font size",
  "min": 10,
  "max": 32,
  "default": 14,
  "step": 2,
  "prefix": "px"
}
```

| Property   | Required | Description                        |
|------------|----------|------------------------------------|
| `min`      | Yes      | Minimum value                      |
| `max`      | Yes      | Maximum value                      |
| `default`  | Yes      | Default value                      |
| `step`     | No       | Increment step (default: 1)        |
| `prefix`   | No       | Label suffix (e.g. `"s"`, `"px"`)  |

### `input`

A text input field.

```json
{
  "id": "apiKey",
  "type": "input",
  "title": "API Key",
  "description": "Your API key for the service",
  "placeholder": "Enter your API key"
}
```

### `dropdown`

A select dropdown with predefined options.

```json
{
  "id": "mode",
  "type": "dropdown",
  "title": "Mode",
  "description": "Operating mode",
  "options": ["fast", "balanced"],
  "default": "balanced"
}
```

Options can be strings or objects with `{ value, label }`:

```json
{
  "options": [
    { "value": "fast", "label": "Fast Mode" },
    { "value": "balanced", "label": "Balanced" }
  ]
}
```

## Reading Settings

Use the `config.get` permission to read settings at runtime:

```json
"permissions": ["config.get"]
```

```javascript
const config = app.config.get()

const interval = config.interval || 15
const name = config.userName || "World"
const theme = config.theme || "dark"
```

Settings are read live — call `app.config.get()` anytime to get the latest values.

## Writing Settings

Use the `config.set` permission to programmatically update settings:

```json
"permissions": ["config.get", "config.set"]
```

```javascript
app.config.set({ userName: "Alice" })
```

`config.set` merges the provided object with the existing config.

## How It Works

- Settings are stored in `config.json` inside your extension's folder
- The IDE reads and writes this file directly — no restart needed
- Changes made in the settings modal apply immediately on the next `app.config.get()` call
- A `config.json` is created automatically with defaults when the settings modal is first opened
