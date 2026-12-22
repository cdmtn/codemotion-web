---
name: Tokens List
description: Complete reference of syntax highlighting tokens compatible with Ace editor themes in CodeMotion.
icon: card-text
date: 1784812800
order: 10
category: extensions
---

## General

| Token  | Description        | Example        |
| ------ | ------------------ | -------------- |
| `text` | Default text token | Any plain text |

## Keywords

| Token              | Description                 | Example                                 |
| ------------------ | --------------------------- | --------------------------------------- |
| `keyword`          | General keywords            | `var`, `let`, `const`                   |
| `keyword.control`  | Control flow keywords       | `if`, `else`, `while`, `for`, `return`  |
| `keyword.operator` | Keywords that are operators | `new`, `delete`, `typeof`, `instanceof` |
| `keyword.other`    | Other language keywords     | `import`, `export`, `from`, `class`     |

## Storage

| Token              | Description              | Example                                   |
| ------------------ | ------------------------ | ----------------------------------------- |
| `storage`          | General storage keywords | `var`, `let`, `function`                  |
| `storage.type`     | Type declarations        | `class`, `interface`, `enum`, `struct`    |
| `storage.modifier` | Storage modifiers        | `static`, `public`, `private`, `abstract` |

## Constants

| Token                       | Description         | Example                                     |
| --------------------------- | ------------------- | ------------------------------------------- |
| `constant`                  | General constants   | Any constant value                          |
| `constant.numeric`          | Numeric constants   | `42`, `3.14`, `0xFF`, `1e10`                |
| `constant.language`         | Language constants  | `true`, `false`, `null`, `undefined`, `NaN` |
| `constant.character`        | Character constants | `'a'`, `'Z'`                                |
| `constant.character.escape` | Escape sequences    | `\n`, `\t`, `\u0041`, `\\`                  |
| `constant.other`            | Other constants     | Custom constants                            |

## Strings

| Token                 | Description          | Example                                |
| --------------------- | -------------------- | -------------------------------------- |
| `string`              | General strings      | Any string literal                     |
| `string.quoted`       | Quoted strings       | `"hello"`, `'world'`, `` `template` `` |
| `string.regexp`       | Regular expressions  | `/pattern/g`, `/\d+/`                  |
| `string.interpolated` | Interpolated strings | `` `Hello ${name}` ``                  |

## Comments

| Token           | Description          | Example                |
| --------------- | -------------------- | ---------------------- |
| `comment`       | General comments     | Any comment            |
| `comment.line`  | Single-line comments | `// This is a comment` |
| `comment.block` | Multi-line comments  | `/* Block comment */`  |

## Usage in Language Rules

When defining your language's syntax rules, map your patterns to these tokens:

```javascript
module.exports = {
  syntax: {
    // These map to specific token types
    keywords: ["if", "else", "while"],
    // These map to keyword tokens
    operators: ["+", "-", "*"],
    // These map to keyword.operator tokens
    string: /"(?:[^"\\]|\\.)*"/,
    // These map to string tokens
    comment: /\/\/.*|\/\*[\s\S]*?\*\//,
    // These map to comment tokens
    constants: ["NULL", "TRUE"],
    // These map to constant.language tokens
    numbers: /\b\d+(?:\.\d+)?\b/,
    // These map to constant.numeric tokens
  },
};
```

## Custom Token Types

You can define custom token types using the `syntax.custom` array:

```javascript
module.exports = {
  syntax: {
    custom: [
      {
        regex: /@\w+/,
        type: "storage.modifier", // Maps to storage.modifier token
      },
      {
        regex: /#\w+/,
        type: "constant.other", // Maps to constant.other token
      },
    ],
  },
};
```

:::note
Token types must be valid Ace editor token types. Using invalid tokens may result in incorrect syntax highlighting.
:::

## Theme Compatibility

Most Ace themes support these token types. Check your theme's documentation for specific color assignments. Common color mappings:

- `keyword` → Blue/Purple
- `string` → Green
- `comment` → Gray/Italic
- `constant.numeric` → Orange
- `storage.type` → Cyan

## Next Steps

- [Define your language](/documentation/extensions-define-your-own-language) using these tokens
- [Register templates](/documentation/extensions-register-templates) for your language
- Create [on-hover documentation](/documentation/extensions-on-hover) for your tokens
