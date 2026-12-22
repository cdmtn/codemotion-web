---
name: Permissions API
description: The Permissions API provides access to editor features, styling capabilities, application events, and UI components for building powerful extensions.
icon: key-variant
date: 1784812800
order: 7
category: extensions
---

## Editor Permissions

### `editor.dirs.newIconSet`

Register a custom icon set for use in the editor.

### `editor.hl.registerProvider`

Register a custom syntax highlighting provider.

```javascript
editor.hl.registerProvider({
  name: "my-provider",
  highlight: (code, mode) => {
    // Custom highlighting logic
    // For example, finding structs:
    const structRegex = /struct\s+(\w+)/g;
    return code.replace(structRegex, (match, name) => {
      return `<span class="type">${match}</span>`;
    });
  },
});
```

### `editor.onChange`

Listen for editor content changes.

```javascript
editor.onChange((event) => {
  console.log("Content changed:", event.content);
  console.log("Cursor position:", event.position);
});
```

### `editor.onClick`

Listen for click events in the editor.

```javascript
editor.onClick((event) => {
  console.log("Clicked at:", event.line, event.column);
});
```

## Styles Permissions

### `css.load`

Load custom CSS styles into the editor.

```javascript
css.load(`
  .my-custom-class {
    color: #ff0000;
    font-weight: bold;
  }
`);
```

### `theme.new`

Create a custom theme with CSS variables.

```javascript
theme.new({
  name: "my-theme",
  colors: {
    // CSS variables for theming
    "--bg-primary": "#1e1e2e",
    "--bg-secondary": "#2d2d44",
    "--text-primary": "#cdd6f4",
    "--text-secondary": "#a6adc8",
    "--accent": "#89b4fa",
    "--border": "#45475a",
    "--selection": "#313244",
    "--line-number": "#6c7086",
  },
});
```

## App Permissions

### `notification.send`

Display notifications to the user.

```javascript
notification.send({
  type: "success", // "danger" | "success" | "warn"
  message: "Extension loaded successfully!",
  duration: 3000,
});
```

| Type      | Description                    |
| --------- | ------------------------------ |
| `danger`  | Error notifications (red)      |
| `success` | Success notifications (green)  |
| `warn`    | Warning notifications (yellow) |

### `window.create` / `window.close`

Create and manage custom windows.

```javascript
const win = window.create({
  title: "My Extension Window",
  width: 800,
  height: 600,
});

// Later, close the window
window.close(win.id);
```

### `http.request`

Make HTTP requests from the extension.

```javascript
const response = await http.request({
  url: "https://api.example.com/data",
  method: "GET",
  headers: {
    Authorization: "Bearer token123",
  },
});

console.log(response.status); // HTTP status code
console.log(response.ok); // Boolean success
console.log(response.headers); // Response headers
console.log(response.data); // Response body
```

### `audio.play`

Play audio files from the extension.

```javascript
audio.play({
  src: "./assets/notification.mp3",
  volume: 0.5, // Range: 0.2 - 0.8
  speed: 1.0, // Range: 0.5 - 4.0
});
```

:::warning
Audio restrictions:

- Volume must be between 0.2 and 0.8
- Speed must be between 0.5 and 4.0
- Maximum duration is 30 seconds
  :::

### `localization.register`

Register localization strings for multi-language support.

```javascript
localization.register({
  en: {
    "extension.greeting": "Hello!",
    "extension.goodbye": "Goodbye!",
  },
  es: {
    "extension.greeting": "¡Hola!",
    "extension.goodbye": "¡Adiós!",
  },
});
```

## JavaScript Utilities

### `js.clearInterval` / `js.clearTimeout`

Clear previously set intervals or timeouts.

### `js.setInterval` / `js.setTimeout`

Set intervals or timeouts with proper cleanup.

```javascript
const intervalId = js.setInterval(() => {
  console.log("This runs every second");
}, 1000);

// Later, clear it
js.clearInterval(intervalId);

const timeoutId = js.setTimeout(() => {
  console.log("This runs after 5 seconds");
}, 5000);
```

## UI Permissions

### `app.ui.createElement`

Create custom UI elements in the editor.

```javascript
const element = app.ui.createElement({
  type: "div",
  className: "my-custom-element",
  content: "Hello from extension!",
});
```

### Default Methods

All UI elements support these methods:

| Method                   | Description            |
| ------------------------ | ---------------------- |
| `on(event, handler)`     | Add event listener     |
| `setSize(width, height)` | Set element dimensions |
| `setPosition(x, y)`      | Set element position   |

### `image.src`

Load and use images in UI elements.

```javascript
const img = app.ui.createElement({
  type: "img",
  src: image.src("./assets/logo.png"),
});
```

## Next Steps

- Learn about [defining your language](/documentation/extensions-define-your-own-language)
- Create [on-hover documentation](/documentation/extensions-on-hover)
- Register [templates](/documentation/extensions-register-templates) for your language
