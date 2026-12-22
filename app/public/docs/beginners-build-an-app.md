---
name: How Do I Build an App?
description: This guide walks you through building CodeMotion IDE from source code. Perfect for beginners who want to contribute or customize the IDE.
icon: hammer-wrench
date: 1784812800
order: 11
category: for-beginners
---

## Prerequisites

### Install Node.js

Download and install Node.js from [nodejs.org](https://nodejs.org/). We recommend the LTS version.

### Install Git

Download and install Git from [git-scm.com](https://git-scm.com/).

## Verify Installation

Open your terminal and run:

```bash
npm -v
```

```bash
git --version
```

You should see version numbers for both commands.

## Build Steps

### 1. Create a Working Folder

```bash
mkdir codemotion-build
cd codemotion-build
```

### 2. Clone the Repository

```bash
git clone https://github.com/cdmtn-dev/codemotion-ide.git
```

### 3. Install Dependencies

```bash
npm install
```

This may take several minutes depending on your internet connection.

### 4. Start the IDE

```bash
npm start
```

The CodeMotion IDE should now launch!

:::note
For development mode with additional debugging tools:

```bash
npm run dev
```

:::

## Troubleshooting

### Electron Installation Failed

If you encounter errors related to Electron installation:

```bash
npm remove electron
npm install electron --save-dev
```

### Still Not Working?

Try a clean installation:

```bash
rm -rf node_modules
rm package-lock.json
npm cache clean --force
npm install
```

## Getting Help

If you're still having issues, join our community:

- **Telegram**: [@mtn_cd](https://t.me/mtn_cd)

:::warning
Make sure you have a stable internet connection during the installation process. Some packages may require additional system dependencies.
:::

## Next Steps

- Learn about [Extensions](/documentation/extensions-introduction)
- Join the [Telegram community](https://t.me/mtn_cd) for support
