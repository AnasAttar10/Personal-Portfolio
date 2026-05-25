import js from "@eslint/js";

export default [
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      globals: {
        document: "readonly",
        window: "readonly",
        alert: "readonly",
        console: "readonly",
        fetch: "readonly",
        URL: "readonly"
      }
    },
    rules: {
      "no-unused-vars": "warn",
      "no-console": "warn",
      "eqeqeq": "error",
      "prefer-const": "error"
    }
  },
  {
    ignores: ["dist/**", ".parcel-cache/**", "node_modules/**"]
  },
  {
    files: ["test/**/*.js", "cypress/**/*.js", "gulpfile.js"],
    languageOptions: {
      globals: {
        describe: "readonly",
        it: "readonly",
        beforeEach: "readonly",
        cy: "readonly",
        Cypress: "readonly",
        expect: "readonly",
        require: "readonly",
        process: "readonly",
        __dirname: "readonly"
      }
    }
  }
];
