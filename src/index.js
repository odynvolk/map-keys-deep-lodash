const {isPlainObject, mapKeys} = require("lodash");

// `seen` maps each input object/array to its output so circular and shared references resolve to one object.
function mapKeysDeepInner(obj, cb, isRecursive, seen) {
  if (!obj && !isRecursive) {
    return {};
  }

  if (!isRecursive) {
    if (typeof obj === "string" || typeof obj === "number" || typeof obj === "boolean") {
      return {};
    }
  }

  if (Array.isArray(obj)) {
    if (seen.has(obj)) {
      return seen.get(obj);
    }

    const out = new Array(obj.length);
    seen.set(obj, out);

    // Copy indexed elements only: holes stay holes, Array subclasses collapse to plain Array, non-index props drop.
    for (let i = 0; i < obj.length; i++) {
      if (i in obj) {
        out[i] = mapKeysDeepInner(obj[i], cb, true, seen);
      }
    }

    return out;
  }

  if (!isPlainObject(obj)) {
    return obj;
  }

  if (seen.has(obj)) {
    return seen.get(obj);
  }

  const result = mapKeys(obj, cb);
  seen.set(obj, result);

  // Write mapped values in place; defineProperty keeps __proto__ a data property without relying on lodash internals.
  for (const key of Reflect.ownKeys(result)) {
    Object.defineProperty(result, key, {
      configurable: true,
      enumerable: true,
      writable: true,
      value: mapKeysDeepInner(result[key], cb, true, seen)
    });
  }

  return result;
}

module.exports = function mapKeysDeepLodash(obj, cb, isRecursive) {
  if (typeof cb !== "function") {
    throw new TypeError("mapKeysDeep: callback must be a function");
  }

  return mapKeysDeepInner(obj, cb, isRecursive, new Map());
};
