type MapKeysDeepCallback = (value: any, key: string, object: any) => string;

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
