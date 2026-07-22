# About @meetdavehq/react-use-previous

## The problem

In React hooks you often need “what was this value last render?” — e.g. detect when `userId` changed, or compare old props in `useEffect`. People:

- Stuff previous values into wrong ref update order
- Trigger effects twice or never
- Copy slightly broken SO snippets into every codebase

## What this solves

One hook:

```ts
const prev = usePrevious(value) // undefined on first render
```

Correct ref + effect pattern so you always read the **previous** render’s value while the current render sees the latest.

## Who it’s for

React apps with transition logic, analytics on field changes, or migration from class `componentDidUpdate`.

## Author

Dave · [meetdave.space](https://meetdave.space) · [@meetdavehq](https://github.com/meetdavehq) · Build100
