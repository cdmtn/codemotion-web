---
name: On-Hover Documentation Types
description: CodeMotion supports several documentation types for on-hover tooltips. Each type has specific display formatting and is best suited for different language constructs.
icon: information-outline
date: 1784812800
order: 5
category: extensions
---

## Available Types

| Type       | Description                          | Example                          |
| ---------- | ------------------------------------ | -------------------------------- |
| `function` | Function or method documentation     | `console.log()`, `Math.random()` |
| `keyword`  | Language keywords                    | `if`, `else`, `while`, `return`  |
| `operator` | Operators and symbols                | `+`, `-`, `==`, `=>`             |
| `variable` | Variables and properties             | `myVar`, `self`, `this`          |
| `type`     | Data types and classes               | `String`, `Array`, `Promise`     |
| `string`   | String literals and escape sequences | `"hello"`, `\n`, `\t`            |
| `number`   | Numeric literals                     | `42`, `3.14`, `0xFF`             |

## Usage

When creating [on-hover documentation](/documentation/extensions-on-hover) for your language, specify the appropriate type for each entry:

```json
{
  "type": "function",
  "description": "Adds two numbers together",
  "example": "add(1, 2) // Returns 3"
}
```

## Best Practices

- Use `function` for callable constructs
- Use `keyword` for language syntax elements
- Use `operator` for symbols that perform operations
- Use `type` for data type references
- Use `variable` for mutable or reference values

:::note
The type affects how the tooltip is styled in the editor. Using the correct type ensures consistent visual presentation.
:::

## Next Steps

- Learn how to create [on-hover documentation](/documentation/extensions-on-hover) for your language
- Review the [Permissions API](/documentation/extensions-permissions-api) for advanced extension capabilities
