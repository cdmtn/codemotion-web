---
name: Define Your Own Language
description: This is a quick guide on how to use an extension to create your own language with custom highlighting
icon: file-code
date: 1784812800
order: 3
category: extensions
---

## Getting Started

First, you’ll need to learn how to create your own extension. [You can find detailed instructions here](/documentation/extensions-introduction)

After that, you need to add the following to your package.json:

```json
{
  "language.register": "language/config"
}
```

Where `language/config` is the location of the .json file for your language’s configuration. In other words, the extension manager will interpret this as `language/config.json`

## Language Registration

It is important to understand that your language must not conflict with the languages already present in the application. We are currently discussing language extensions and IDs; everything else can be left as is.

Language configuration refers to its registration. You will define the structure, highlighting, and so on in a separate file. Here is an example of the configuration:

```json
{
  "name": "slim",
  "displayName": "Slim",
  "extensions": ["slim"],
  "rules": "language/rules",
  "icon": "language/icon.svg"
}
```

## Language Configuration

Create a `language.json` file with the following structure:

```json
{
  "name": "my-lang",
  "displayName": "My Language",
  "extensions": [".ml", ".mylang"],
  "rules": "./rules.js",
  "icon": "file-code"
}
```

### Fields

| Field         | Type   | Description                                   |
| ------------- | ------ | --------------------------------------------- |
| `name`        | string | Unique identifier for the language            |
| `displayName` | string | Human-readable name shown in the UI           |
| `extensions`  | array  | File extensions associated with this language |
| `rules`       | string | Path to the syntax rules file                 |
| `icon`        | string | Icon name for the language                    |

## Syntax Rules

Create a `rules.js` file that exports syntax and autocomplete configuration:

```javascript
module.exports = {
  syntax: {
    keywords: ["if", "else", "while", "for", "return", "function"],
    operators: ["+", "-", "*", "/", "=", "==", "!=", "<", ">"],
    string: /"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/,
    comment: /\/\/.*|\/\*[\s\S]*?\*\//,
    constants: ["NULL", "TRUE", "FALSE"],
    booleans: ["true", "false"],
    isUppercaseConstant: true,
    numbers: /\b\d+(?:\.\d+)?\b/,
    camelCaseAsClassname: true,
    defineFunctionKeyword: "function",
    functionCalls: /\b([a-zA-Z_]\w*)\s*(?=\()/,
    characters: /'(?:[^'\\]|\\.)*'/,
    defineClassKeyword: "class",
    types: ["int", "string", "boolean", "array", "object"],
  },
  autocomplete: {
    auto: true,
    keywords: [
      {
        prefix: "fun",
        body: "function ${1:name}(${2:params}) {\n\t$0\n}",
        description: "Function declaration",
      },
      {
        prefix: "if",
        body: "if (${1:condition}) {\n\t$0\n}",
        description: "If statement",
      },
    ],
  },
};
```

### Syntax Properties

| Property                | Description                                    |
| ----------------------- | ---------------------------------------------- |
| `keywords`              | Array of language keywords                     |
| `operators`             | Array of operator symbols                      |
| `string`                | Regex pattern for string literals              |
| `comment`               | Regex pattern for comments                     |
| `constants`             | Array of constant names                        |
| `booleans`              | Array of boolean values                        |
| `isUppercaseConstant`   | Treat uppercase identifiers as constants       |
| `numbers`               | Regex pattern for numeric literals             |
| `camelCaseAsClassname`  | Highlight camelCase identifiers as class names |
| `defineFunctionKeyword` | Keyword used to define functions               |
| `functionCalls`         | Regex pattern for function calls               |
| `characters`            | Regex pattern for character literals           |
| `defineClassKeyword`    | Keyword used to define classes                 |
| `types`                 | Array of type names                            |

### Custom Syntax

For advanced use cases, you can define custom syntax tokens:

```javascript
module.exports = {
  syntax: {
    // ... standard properties
    custom: [
      {
        regex: /@(\w+)/,
        type: "annotation",
      },
      {
        regex: /\$[a-zA-Z_]\w*/,
        type: "variable",
      },
    ],
  },
};
```

### Autocomplete

Configure autocompletion behavior:

```javascript
module.exports = {
  autocomplete: {
    auto: true,
    keywords: [
      {
        prefix: "log",
        body: "console.log(${1:message})",
        description: "Log a message to the console",
      },
      {
        prefix: "for",
        body: "for (let ${1:i} = 0; ${1:i} < ${2:length}; ${1:i}++) {\n\t$0\n}",
        description: "For loop",
      },
    ],
  },
};
```

:::warning
Custom syntax rules may override built-in language rules if there are conflicts. Test your language thoroughly to ensure proper highlighting.
:::

## Next Steps

- [Register templates](/documentation/extensions-register-templates) for your language
- [Register file extensions](/documentation/extensions-register-file-extension) for your language
- Add [on-hover documentation](/documentation/extensions-on-hover) for your keywords
