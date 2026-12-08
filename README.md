# eslint-config-uwburn

Because i don't like cuddled `else` and i want `;`. Lots of them.

## Installation

```sh
npm install --save-dev eslint eslint-config-uwburn
```

Requires ESLint 10+ (flat config) and Node.js `^20.19.0 || ^22.13.0 || >=24`.

## Usage

`eslint.config.js`:

```js
import { defineConfig } from "eslint/config";
import uwburn from "eslint-config-uwburn";

export default defineConfig([
  ...uwburn,
  {
    // your overrides
  }
]);
```

## Example

```js
const a = 123;
```
