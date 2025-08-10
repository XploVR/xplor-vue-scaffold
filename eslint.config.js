import js from "@eslint/js";
import tseslint from "typescript-eslint";
import vue from "eslint-plugin-vue";

export default tseslint.config(
  { ignores: ["dist"] },
  {
    files: ["**/*.{ts,tsx,vue}"],
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommended,
      "plugin:vue/vue3-recommended",
    ],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: "module",
    },
    plugins: { vue },
    rules: {
      "@typescript-eslint/no-unused-vars": "off",
      "vue/multi-word-component-names": "off"
    }
  }
);
