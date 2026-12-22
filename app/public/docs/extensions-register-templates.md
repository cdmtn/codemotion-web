---
name: Register Own Templates
description: Templates are pre-defined content that appears when creating new files. They help users get started quickly with proper file structure.
icon: file-document-edit
date: 1784812800
order: 4
category: extensions
---

## Registration

Add a `templates.register` entry to your extension's `package.json`:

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
  "templates": {
    "register": "./templates.json"
  }
}
```

## Template Configuration

Create a `templates.json` file with templates organized by language:

```json
{
  "my-lang": [
    {
      "name": "Empty File",
      "content": ""
    },
    {
      "name": "Basic Structure",
      "content": "#!/usr/bin/env my-lang\n\nfunction main() {\n\t// Your code here\n}\n\nmain();"
    },
    {
      "name": "Class Template",
      "content": "class ${1:ClassName} {\n\tconstructor(${2:parameters}) {\n\t\t$0\n\t}\n\n\tmethodName() {\n\t\t// TODO: Implement\n\t}\n}"
    }
  ],
  "javascript": [
    {
      "name": "React Component",
      "content": "import React from 'react';\n\nconst ${1:ComponentName} = (${2:props}) => {\n\treturn (\n\t\t<div>\n\t\t\t$0\n\t\t</div>\n\t);\n};\n\nexport default ${1:ComponentName};"
    }
  ]
}
```

### Fields

| Field        | Type   | Description                                             |
| ------------ | ------ | ------------------------------------------------------- |
| Language key | string | The language identifier (e.g., `my-lang`, `javascript`) |
| `name`       | string | Display name for the template                           |
| `content`    | string | The template content that populates new files           |

### Formatting

Use escape sequences for proper formatting:

- `\n` for newlines
- `\t` for tabs

### Tab Stops

Templates support tab stops using the `${N:placeholder}` syntax:

- `${1:placeholder}` - First tab stop with placeholder text
- `${2:placeholder}` - Second tab stop
- `$0` - Final cursor position

## Example

When a user creates a new file with the `.ml` extension and selects "Basic Structure", the file will be populated with:

```javascript
#!/usr/bin/env my-lang

function main() {
  // Your code here
}

main();
```

:::note
Template names are shown in the new file dialog. Choose descriptive names that help users understand the template's purpose.
:::
