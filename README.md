# map-keys-deep-lodash
> Map/rename keys recursively

Sometimes we need to map keys from an object recursively. map-keys-deep-lodash solves this and uses only lodash as external
dependency.

The module is plain CommonJS with lodash as its only dependency. Requires Node.js 18 or newer.

## Install

Install with [npm](https://www.npmjs.com/)

```sh
$ npm i map-keys-deep-lodash --save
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

## Related projects

* [lodash](https://github.com/lodash/lodash): The only external dependency. [more](https://github.com/lodash/lodash)

## Running tests

Install dev dependencies:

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

