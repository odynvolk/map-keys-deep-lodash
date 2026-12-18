import js from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import globals from "globals";

const coreRules = {
  "no-caller": "error",
  "no-eval": "error",
  "no-extend-native": "error",
  "no-extra-bind": "error",
  "no-implied-eval": "error",
  "no-iterator": "error",
  "no-label-var": "error",
  "no-labels": "error",
  "no-lone-blocks": "error",
  "no-loop-func": "error",
  "no-multi-str": "error",
  "no-new": "error",
  "no-new-func": "error",
  "no-new-wrappers": "error",
  "no-octal-escape": "error",
  "no-process-exit": "error",
  "no-return-assign": "error",
  "no-script-url": "error",
  "no-sequences": "error",
  "no-shadow": "error",
  "no-shadow-restricted-names": "error",
  "no-undef-init": "error",
  "no-unused-expressions": "error",
  "no-use-before-define": ["error", {functions: false}],
  "no-with": "error",
  camelcase: "error",
  curly: ["error", "multi-line"],
  "dot-notation": "error",
  eqeqeq: "error",
  "new-cap": "error",
  "new-parens": "error",
  yoda: ["error", "never"],
  "no-console": "warn"
};

const stylisticRules = {
  "@stylistic/brace-style": ["error", "1tbs", {allowSingleLine: false}],
  "@stylistic/comma-spacing": "error",
  "@stylistic/eol-last": "error",
  "@stylistic/key-spacing": ["error", {beforeColon: false, afterColon: true}],
  "@stylistic/keyword-spacing": "error",
  "@stylistic/no-extra-parens": ["error", "functions"],
  "@stylistic/no-multi-spaces": "error",
  "@stylistic/no-trailing-spaces": "error",
  "@stylistic/quotes": ["error", "double"],
  "@stylistic/semi": ["error", "always"],
  "@stylistic/semi-spacing": ["error", {before: false, after: true}],
  "@stylistic/space-before-blocks": "error",
  "@stylistic/space-before-function-paren": ["error", {anonymous: "always", named: "never"}],
  "@stylistic/space-infix-ops": "error",
  "@stylistic/space-unary-ops": ["error", {words: true, nonwords: false}]
};

export default [
  {ignores: ["lib/", "node_modules/", "coverage/", "tmp/"]},
  js.configs.recommended,
  {
    files: ["**/*.js"],
    plugins: {"@stylistic": stylistic},
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "commonjs",
      globals: globals.node
    },
    rules: {...coreRules, ...stylisticRules}
  },
  {
    files: ["test/**/*.js"],
    languageOptions: {
      globals: {...globals.node, ...globals.mocha, expect: "readonly"}
    },
    rules: {
      "no-unused-expressions": "off"
    }
  }
];
