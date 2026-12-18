const {isPlainObject, mapKeys, mapValues} = require("lodash");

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

  const mapped = mapValues(result, value => mapKeysDeepInner(value, cb, true, seen));

  return Object.assign(result, mapped);
}

module.exports = function mapKeysDeepLodash(obj, cb, isRecursive) {
  if (typeof cb !== "function") {
    throw new TypeError("mapKeysDeep: callback must be a function");
  }

  return mapKeysDeepInner(obj, cb, isRecursive, new Map());
};
