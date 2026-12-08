import js from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import jest from "eslint-plugin-jest";
import globals from "globals";

export default [
  js.configs.recommended,
  {
    name: "uwburn/base",
    plugins: {
      "@stylistic": stylistic,
      jest
    },
    languageOptions: {
      ecmaVersion: "latest",
      globals: {
        ...globals.node,
        ...globals.jest
      }
    },
    rules: {
      "no-var": [
        "warn"
      ],
      "strict": [
        "error"
      ],
      "no-console": [
        "off"
      ],
      "no-constant-condition": [
        "off"
      ],
      "@stylistic/indent": [
        "warn",
        2
      ],
      "@stylistic/linebreak-style": [
        "error",
        "unix"
      ],
      "@stylistic/quotes": [
        "warn",
        "double"
      ],
      "@stylistic/semi": [
        "error",
        "always"
      ],
      "@stylistic/brace-style": [
        "warn",
        "stroustrup",
        { "allowSingleLine": true }
      ],
      "@stylistic/space-before-function-paren": [
        "warn",
        {
          "named": "never",
          "anonymous": "never",
          "asyncArrow": "always"
        }
      ],
      "@stylistic/space-in-parens": [
        "warn"
      ],
      "@stylistic/keyword-spacing": [
        "warn"
      ],
      "@stylistic/space-before-blocks": [
        "warn"
      ],
      "@stylistic/comma-spacing": [
        "warn"
      ],
      "@stylistic/comma-style": [
        "warn"
      ],
      "@stylistic/space-unary-ops": [
        "warn"
      ],
      "@stylistic/key-spacing": [
        "warn"
      ],
      // Replaces the deprecated array-bracket-spacing, object-curly-spacing and object-property-newline
      "@stylistic/list-style": [
        "warn",
        {
          "singleLine": { "spacing": "never" },
          "overrides": {
            "{}": { "singleLine": { "spacing": "always" } },
            "()": "off",
            "<>": "off"
          }
        }
      ],
      "@stylistic/no-multiple-empty-lines": [
        "warn"
      ],
      "@stylistic/no-trailing-spaces": [
        "warn"
      ],
      "@stylistic/no-multi-spaces": [
        "warn"
      ],
      "@stylistic/comma-dangle": [
        "error"
      ]
    }
  }
];
