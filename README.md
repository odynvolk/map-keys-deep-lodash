# map-keys-deep-lodash
> Map/rename keys recursively

Sometimes we need to map keys from an object recursively. map-keys-deep-lodash solves this and uses lodash as a peer dependency.

The module is plain CommonJS with lodash as its peer dependency. Requires Node.js 20 or newer.
Consumers must provide a compatible Lodash version (`>=4.17.21 <=4.18.1`).

## Install

Install with [npm](https://www.npmjs.com/) and provide the required Lodash peer:

```sh
$ npm i map-keys-deep-lodash "lodash@>=4.17.21 <=4.18.1" --save
```

## Usage

```js
const mapKeysDeep = require("map-keys-deep-lodash");

mapKeysDeep({a: "b", c: "d", e: {c: "f", g: {c: "h"}}}, (value, key) => {
  if (key === "c") {
    return "zzz";
  }

  return key;
});
//=> {a: "b", zzz: "d", e: {zzz: "f", g: {zzz: "h"}}}
```

## Behavior notes

* Callback is required; a non-function `cb` throws a `TypeError`. It receives `(value, key, object)`.
* Circular inputs are supported: shared and circular references resolve to the same output object.
* Non-plain objects (Date, Map, Set, class instances) pass through by reference, they are not cloned.
* Symbol keys are dropped (lodash maps string keys only).
* Arrays copy indexed elements only: holes are preserved, `Array` subclasses become plain Arrays and non-index array properties are dropped.
* Duplicate mapped keys are last-writer-wins.
* String, number, boolean and falsy top-level inputs return `{}`; functions, symbols and bigints pass through unchanged.
* Output key order may put integer-like keys first.

## Related projects

* [lodash](https://github.com/lodash/lodash): The only external peer dependency. [more](https://github.com/lodash/lodash)

## Running tests

Install dev dependencies, including Lodash:

```sh
$ npm i -d && npm test
```

## Contributing

Pull requests and stars are always welcome. For bugs and feature requests, [please create an issue](https://github.com/odynvolk/map-keys-deep-lodash/issues/new)

## Author

+ [github/odynvolk](https://github.com/odynvolk)
+ [github/goliney](https://github.com/goliney)

## License

Released under the MIT license.

