const {URL} = require("url");

const mapKeysDeep = require("../src/index");

describe(".mapKeysDeep()", () => {
  describe("valid mappings", () => {
    it("should return correct object with different type of values", () => {
      const bar = mapKeysDeep({
        a: 1,
        b: 0,
        c: null,
        d: undefined,
        e: NaN,
        f: false
      }, (value, key) => {
        return `${key}2`;
      });

      expect(bar).to.eql({
        a2: 1,
        b2: 0,
        c2: null,
        d2: undefined,
        e2: NaN,
        f2: false
      });
    });

    it("should return correct object with different subkeys", () => {
      const foo = mapKeysDeep({
        a: "b",
        c: "d",
        e: {
          c: "f",
          g: {
            c: "h"
          }
        }
      }, (value, key) => {
        if (key === "c") return "zzz";

        return key;
      });

      expect(foo).eql({
        a: "b",
        zzz: "d",
        e: {
          zzz: "f",
          g: {
            zzz: "h"
          }
        }
      });
    });

    it("should return correct object with same subkeys", () => {
      const bar = mapKeysDeep({
        a: {
          a: {
            a: "b"
          }
        }
      }, (value, key) => {
        if (key === "a") return "zzz";

        return key;
      });

      expect(bar).eql({
        zzz: {
          zzz: {
            zzz: "b"
          }
        }
      });
    });

    it("should not manipulate keys if there is not match", () => {
      const bar = mapKeysDeep({
        x: ["a", "b"]
      }, (value, key) => {
        if (key === "y") return "zzz";

        return key;
      });

      expect(bar).to.eql({
        x: ["a", "b"]
      });
    });

    it("should return correct object with array at first level", () => {
      const bar = mapKeysDeep({
        x: ["a", "b"]
      }, (value, key) => {
        if (key === "x") return "zzz";

        return key;
      });

      expect(bar).to.eql({
        zzz: ["a", "b"]
      });
    });

    it("should return correct object with array at deeper levels", () => {
      const bar = mapKeysDeep({
        x: {
          y: ["a", "b"]
        }

      }, (value, key) => {
        if (key === "y") return "zzz";

        return key;
      });

      expect(bar).to.exist;
      expect(bar.x).eql({
        zzz: ["a", "b"]
      });
    });
  });

  describe("invalid mappings", () => {
    it("should return empty object when undefined", () => {
      const something = undefined;

      const bar = mapKeysDeep(something, () => {});

      expect(bar).to.eql({});
    });

    it("should return empty object when null", () => {
      const something = null;

      const bar = mapKeysDeep(something, () => {});

      expect(bar).to.eql({});
    });

    it("should return empty object when string", () => {
      const something = "something";

      const bar = mapKeysDeep(something, () => {});

      expect(bar).to.eql({});
    });

    it("should return empty object when number", () => {
      const something = 123;

      const bar = mapKeysDeep(something, () => {});

      expect(bar).to.eql({});
    });

    it("should return empty object when boolean", () => {
      const something = true;

      const bar = mapKeysDeep(something, () => {});

      expect(bar).to.eql({});
    });

    it("should return same non plain object", () => {
      const url = new URL("http://www.google.com");

      const bar = mapKeysDeep(url, () => {});
      expect(url).to.eql(bar);
    });
  });
});

describe("v1 hardening", () => {
  const identity = (value, key) => key;

  it("should terminate on circular objects and reuse the output", () => {
    const a = {x: 1};
    a.self = a;

    const result = mapKeysDeep(a, identity);

    expect(result.x).to.equal(1);
    expect(result.self).to.equal(result);
  });

  it("should terminate on circular arrays and reuse the output", () => {
    const arr = [1];
    arr.push(arr);

    const result = mapKeysDeep(arr, identity);

    expect(result[0]).to.equal(1);
    expect(result[1]).to.equal(result);
  });

  it("should map a shared reference to the same output object", () => {
    const s = {n: 1};

    const result = mapKeysDeep({p: s, q: s}, identity);

    expect(result.p).to.equal(result.q);
  });

  it("should throw TypeError when callback is missing", () => {
    expect(() => mapKeysDeep({a: 1})).to.throw(TypeError, /callback must be a function/);
  });

  it("should throw TypeError when callback is not a function", () => {
    expect(() => mapKeysDeep({a: 1}, 42)).to.throw(TypeError, /callback must be a function/);
  });

  it("should throw TypeError for null input before early-return", () => {
    expect(() => mapKeysDeep(null)).to.throw(TypeError, /callback must be a function/);
  });

  it("should map objects inside arrays", () => {
    const result = mapKeysDeep({x: [{a: 1}]}, (value, key) => `${key}2`);

    expect(result).to.eql({x2: [{a2: 1}]});
  });

  it("should map objects in a top-level array", () => {
    const result = mapKeysDeep([{a: 1}], (value, key) => `${key}2`);

    expect(result).to.eql([{a2: 1}]);
  });

  it("should not mutate the input", () => {
    const input = {a: {b: [1, {c: 2}]}, d: new Date("2020-01-01").toISOString()};
    const clone = JSON.parse(JSON.stringify(input));

    mapKeysDeep(input, identity);

    expect(input).to.eql(clone);
  });

  it("should keep last-writer-wins on key collisions", () => {
    expect(mapKeysDeep({a: 1, b: 2}, () => "b")).to.eql({b: 2});
  });

  it("should map keys of a null-prototype object", () => {
    const input = Object.create(null);
    input.a = 1;

    expect(mapKeysDeep(input, (value, key) => `${key}2`)).to.eql({a2: 1});
  });

  it("should return empty object for falsy top-level values", () => {
    expect(mapKeysDeep(0, identity)).to.eql({});
    expect(mapKeysDeep("", identity)).to.eql({});
    expect(mapKeysDeep(false, identity)).to.eql({});
    expect(mapKeysDeep(NaN, identity)).to.eql({});
  });

  it("should preserve nested Date by reference", () => {
    const d = new Date();

    expect(mapKeysDeep({when: d}, identity).when).to.equal(d);
  });

  it("should pass through an own __proto__ key without polluting prototypes", () => {
    const input = JSON.parse("{\"a\": {\"__proto__\": \"pwned\"}}");

    const result = mapKeysDeep(input, identity);

    expect(Object.prototype.hasOwnProperty.call(result.a, "__proto__")).to.equal(true);
    expect(Object.getPrototypeOf(result.a)).to.equal(Object.prototype);
    expect({}.pwned).to.equal(undefined);
  });

  it("should re-key the object value under an own __proto__ key", () => {
    const input = JSON.parse("{\"a\": {\"__proto__\": {\"c\": 1}}}");

    const result = mapKeysDeep(input, (value, key) => key === "c" ? "z" : key);

    expect(Object.getPrototypeOf(result.a)).to.equal(Object.prototype);
    expect(Object.getOwnPropertyDescriptor(result.a, "__proto__").value).to.eql({z: 1});
    expect({}.z).to.equal(undefined);
  });

  it("should keep the deprecated third-arg flag working", () => {
    expect(mapKeysDeep("hi", identity, true)).to.equal("hi");
    expect(mapKeysDeep(null, identity, true)).to.equal(null);
  });

  it("should pass through bigint and symbol top-level inputs unchanged", () => {
    const big = 10n;
    const sym = Symbol("s");

    expect(mapKeysDeep(big, identity)).to.equal(big);
    expect(mapKeysDeep(sym, identity)).to.equal(sym);
  });

  it("should preserve sparse array holes", () => {
    const sparse = new Array(3);
    sparse[0] = 1;
    sparse[2] = 3;

    const result = mapKeysDeep(sparse, identity);

    expect(result.length).to.equal(3);
    expect(0 in result).to.equal(true);
    expect(1 in result).to.equal(false);
    expect(2 in result).to.equal(true);
  });

  it("should put integer-like output keys first", () => {
    const result = mapKeysDeep({b: 1, a: 2}, (value, key) => key === "b" ? "0" : "1");

    expect(Object.keys(result)).to.eql(["0", "1"]);
  });

  it("should return a plain Array for Array subclass input", () => {
    class OddArray extends Array {}

    const result = mapKeysDeep(new OddArray({a: 1}), identity);

    expect(result.constructor).to.equal(Array);
    expect(result[0]).to.eql({a: 1});
  });
});
