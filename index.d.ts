// Deep key renaming is not expressible in the type system, so the result is `any`.
type MapKeysDeepCallback = (value: unknown, key: string, object: object) => PropertyKey;

/**
 * Map/rename object keys recursively using lodash.
 */
declare function mapKeysDeep(
  obj: any,
  cb: MapKeysDeepCallback,
  /** @deprecated Internal/legacy flag; do not use. */
  isRecursive?: boolean
): any;

export = mapKeysDeep;
