
# 🧼 Cleanzr

Removes `null`, `undefined`, empty strings, or `NaN` values from objects **recursively**.

Perfect for cleaning API payloads or form data before submission.

## 🚀 Installation

```bash
npm install cleanzr
```

or with Yarn:

```bash
yarn add cleanzr
```

## 🧩 Usage

```typescript
import { cleanzr } from "cleanzr";

const data = {
  name: "",
  age: null,
  address: { city: "New York", zip: undefined },
  score: NaN,
};

const cleaned = cleanzr(data);
// => { address: { city: "New York" } }
```

## ⚙️ Features
- Recursively removes unwanted values.
- Works with arrays and nested objects.
- TypeScript and JavaScript compatible.

## 🪪 License
MIT © 2025 [Vinod Selvin](https://github.com/vinodselvin)

If you like **maskly**, please ⭐ it on [npm](https://www.npmjs.com/package/cleanzr) or [GitHub](https://github.com/vinodselvin/cleanzr)!
