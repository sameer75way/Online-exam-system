module.exports = {
  root: true,

  parser: "@typescript-eslint/parser",

  parserOptions: {
    ecmaVersion: 2022,
    sourceType: "module"
  },

  plugins: [
    "@typescript-eslint",
    "unused-imports",
    "import",
    "react",
    "react-hooks"
  ],

  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:react/recommended",
    "plugin:react-hooks/recommended",
    "prettier"
  ],

  settings: {
    react: {
      version: "detect"
    }
  },

  rules: {
    "@typescript-eslint/no-explicit-any": "error",

    "@typescript-eslint/explicit-function-return-type": "off",

    "unused-imports/no-unused-imports": "error",

    "unused-imports/no-unused-vars": [
      "warn",
      {
        "vars": "all",
        "varsIgnorePattern": "^_",
        "args": "after-used",
        "argsIgnorePattern": "^_"
      }
    ],

    "import/order": [
      "warn",
      {
        "groups": [
          "builtin",
          "external",
          "internal",
          "parent",
          "sibling",
          "index"
        ],
        "newlines-between": "always"
      }
    ],

    "react/react-in-jsx-scope": "off",

    "react/prop-types": "off"
  }
};