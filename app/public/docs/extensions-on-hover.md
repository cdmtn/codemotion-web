---
name: Own On-Hover Documentation
description: Provide helpful tooltips for your language by registering on-hover documentation for keywords, operators, and built-in functions.
icon: tooltip-text-outline
date: 1784812800
order: 6
category: extensions
---

## Prerequisites

You must first register your language extension. See [Extensions Introduction](/documentation/extensions-introduction) for details.

## Registration

Add a `docs.register` entry to your extension's `package.json`:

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
  "docs": {
    "register": "./docs.json"
  }
}
```

## Documentation Configuration

Create a `docs.json` file with the following structure:

```json
{
  "__$props__": {
    "onMode": "my-lang"
  },
  "keywords": {
    "if": {
      "type": "keyword",
      "description": "Executes a block of code if the specified condition is true",
      "example": "if (x > 0) {\n\tconsole.log('Positive');\n}",
      "sources": [
        {
          "url": "https://example.com/docs/if",
          "title": "If Statement Documentation"
        }
      ]
    },
    "else": {
      "type": "keyword",
      "description": "Executes a block of code if the condition is false",
      "example": "if (x > 0) {\n\t// ...\n} else {\n\t// ...\n}",
      "sources": []
    }
  },
  "operators": {
    "+": {
      "type": "operator",
      "description": "Addition operator - adds two values",
      "example": "3 + 5 // Returns 8",
      "sources": []
    },
    "=>": {
      "type": "operator",
      "description": "Arrow function syntax",
      "example": "const add = (a, b) => a + b;",
      "sources": []
    }
  },
  "functions": {
    "print": {
      "type": "function",
      "description": "Outputs text to the console",
      "example": "print('Hello, World!')",
      "sources": [
        {
          "url": "https://example.com/docs/print",
          "title": "Print Function"
        }
      ]
    }
  },
  "types": {
    "String": {
      "type": "type",
      "description": "Represents a sequence of characters",
      "example": "let name = 'John';",
      "sources": []
    }
  }
}
```

### Fields

| Field        | Type   | Description                                 |
| ------------ | ------ | ------------------------------------------- |
| `__$props__` | object | Configuration properties                    |
| `onMode`     | string | Language mode this documentation applies to |
| `keywords`   | object | Documentation for language keywords         |
| `operators`  | object | Documentation for operators                 |
| `functions`  | object | Documentation for built-in functions        |
| `types`      | object | Documentation for data types                |

### Documentation Entry Fields

| Field         | Type   | Description                                                                   |
| ------------- | ------ | ----------------------------------------------------------------------------- |
| `type`        | string | Documentation type (see [Types](/documentation/extensions-hover-doc-types)) |
| `description` | string | Brief description of the construct                                            |
| `example`     | string | Code example demonstrating usage                                              |
| `sources`     | array  | Reference links (optional)                                                    |

### Sources

Each source entry contains:

| Field   | Type   | Description                |
| ------- | ------ | -------------------------- |
| `url`   | string | URL to the documentation   |
| `title` | string | Display title for the link |

:::warning
The `onMode` field must match your language's `name` field from `language.json`. Mismatched values will result in documentation not appearing.
:::

## Example

For a language with `my-lang` as its name:

```json
{
  "__$props__": {
    "onMode": "my-lang"
  },
  "keywords": {
    "let": {
      "type": "keyword",
      "description": "Declares a block-scoped local variable",
      "example": "let count = 0;",
      "sources": []
    },
    "const": {
      "type": "keyword",
      "description": "Declares a read-only named constant",
      "example": "const PI = 3.14159;",
      "sources": []
    }
  }
}
```

## Next Steps

- Explore the [Permissions API](/documentation/extensions-permissions-api) for more extension capabilities
- Learn about [defining your language](/documentation/extensions-define-your-own-language)
- Register [templates](/documentation/extensions-register-templates) for your language
