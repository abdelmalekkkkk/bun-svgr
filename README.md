# bun-svgr

Bun plugin to transform SVG into React components using [svgr](https://github.com/gregberge/svgr).

## Installation

```sh
bun add -D bun-svgr
```

## Setup

### 1. Bun dev server

Add `bun-svg` to the list of plugins in `bunfig.toml`.

```toml
[serve.static]
plugins = [..., "bun-svgr"]
```

### 2. Bun bundler

Import `bun-svg` and add it to list of the plugins when calling `Bun.build`.

```ts
import svgr from "bun-svgr";

Bun.build({
  entrypoints: ["./src/index.html"],
  plugins: [..., svgr],
})
```

### 3. TypeScript

Add a reference to `bun-svgr/client` in `bun-env.d.ts` or a new declarations file.

```ts
/// <reference types="bun-svgr/client" />
```

## Usage

Import any SVG file with the `?react` suffix in order to use it as a React component.

```tsx
import Logo from "@/icons/logo.svg?react"
import LogoURL from "@/icons/logo.svg"

export default function App() {
  return <div>
    <Logo width={20} height={20} />
    <img src={LogoURL} />
  </div>
}
```
