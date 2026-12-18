# Unreleased
- Throw `TypeError` when the callback is missing or not a function, checked before any other logic.
- Handle circular and shared references via a `seen` map: circular inputs terminate, shared/circular references resolve to the same output object.
- Recursion moved into a private helper; the third `isRecursive` argument is now internal/deprecated but still works.
- Added TypeScript types (`index.d.ts`) and `sideEffects: false`.
- Documented behavior notes in the README.

# v1.2.4
- Updated some packages

# v1.2.1
- Fix of falsy values converting to empty object. (#6)

# v1.2.0
- Made output consistent. (#2)
- Updated some dependencies.
