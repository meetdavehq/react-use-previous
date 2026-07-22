# @meetdavehq/react-use-previous

[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Build100](https://img.shields.io/badge/Build100-%2339-blue)](#)
[![Portfolio](https://img.shields.io/badge/portfolio-meetdave.space-purple)](https://meetdave.space)

> **React package:** `usePrevious` — compare old vs new values in effects.

## Source of the problem

[SO — Compare oldValues and newValues on React hooks useEffect](https://stackoverflow.com/questions/53446020/how-to-compare-oldvalues-and-newvalues-on-react-hooks-useeffect)

## Installation

```bash
npm install github:meetdavehq/react-use-previous
```

## Usage

```tsx
import { usePrevious } from "@meetdavehq/react-use-previous";

const prev = usePrevious(userId);
useEffect(() => {
  if (prev !== undefined && prev !== userId) {
    // user changed
  }
}, [userId, prev]);
```

## Author

Built by **Dave** ([@meetdavehq](https://github.com/meetdavehq)) · [meetdave.space](https://meetdave.space)

## License

MIT
