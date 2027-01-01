# v3.0.0
- **Breaking:** Lodash is now a peer dependency (`>=4.17.21 <=4.18.1`) instead of a direct dependency; consumers must install a compatible version.

# v2.0.0
- **Breaking:** calls without a function callback now throw `TypeError`; previously they returned `{}` or an identity-mapped deep copy via lodash shorthands.
- Output arrays are always plain `Array`s; for `Array` subclass inputs the species constructor is dropped, as are non-index own array properties (indexed elements and holes are preserved).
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
