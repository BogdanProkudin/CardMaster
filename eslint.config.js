// eslint.config.js
import js from "@eslint/js";
import nextPlugin from "@next/eslint-plugin-next";
import tsParser from "@typescript-eslint/parser";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import importPlugin from "eslint-plugin-import";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import unusedImports from "eslint-plugin-unused-imports";
import reactHooks from "eslint-plugin-react-hooks";
import jsxA11y from "eslint-plugin-jsx-a11y";
import cssModules from "eslint-plugin-css-modules";

const nextRules = nextPlugin.configs["core-web-vitals"].rules;

export default [
  js.configs.recommended,
  {
    files: ["**/*.{ts,tsx,js,jsx}"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        project: "./tsconfig.json",
        tsconfigRootDir: import.meta.dirname,
        ecmaFeatures: { jsx: true },
      },
    },
    settings: {
      // чтобы import-плагин понимал алиасы из tsconfig
      "import/resolver": {
        typescript: true,
        node: { extensions: [".js", ".jsx", ".ts", ".tsx"] },
      },
    },
    plugins: {
      "@typescript-eslint": tsPlugin,
      "@next/next": nextPlugin,
      import: importPlugin,
      "simple-import-sort": simpleImportSort,
      "unused-imports": unusedImports,
      "react-hooks": reactHooks,
      "jsx-a11y": jsxA11y,
      "css-modules": cssModules,
    },
    rules: {
      ...nextRules,

      /* Base */
      "no-undef": "off",
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": "off",
      "@typescript-eslint/no-explicit-any": "warn",

      /* Unused imports/vars */
      "unused-imports/no-unused-imports": "error",
      "unused-imports/no-unused-vars": [
        "warn",
        { vars: "all", varsIgnorePattern: "^_", argsIgnorePattern: "^_" },
      ],

      /* Import order (simple-import-sort) */
      "simple-import-sort/imports": [
        "error",
        {
          groups: [
            // 1) react/next и сторонние пакеты
            ["^react$", "^next", "^@?\\w"],
            // 2) node built-ins (по желанию)
            ["^node:(.*)$"],
            // 3) side-effect импорты
            ["^\\u0000"],
            // 4) стили
            ["^.+\\.(?:css|scss)$"],
            // 5) алиасы FSD (снизу вверх по зависимостям)
            ["^@/shared(/.*)?$"],
            ["^@/entities(/.*)?$"],
            ["^@/features(/.*)?$"],
            ["^@/widgets(/.*)?$"],
            ["^@/processes(/.*)?$"],
            ["^@/app(/.*)?$"],
            // 6) относительные (сначала те, что глубже)
            [
              "^\\.(?=.*/)(?!.*\\.(?:css|scss)$)",
              "^\\./(?!.+\\.(?:css|scss)$)",
              "^\\./.*\\.(?:css|scss)$",
            ],
          ],
        },
      ],
      "simple-import-sort/exports": "error",
      "import/newline-after-import": "error",
      "import/no-duplicates": "error",

      /* Запрет относительных импортов вверх (только алиасы) */
      "import/no-relative-parent-imports": "error",

      /* Архитектура FSD: запрет импортов «вверх» по слоям */
      "import/no-restricted-paths": [
        "error",
        {
          zones: [
            // никто не тянет из app
            { target: "src/app", from: "src/shared" },
            { target: "src/app", from: "src/entities" },
            { target: "src/app", from: "src/features" },
            { target: "src/app", from: "src/widgets" },
            { target: "src/app", from: "src/processes" },

            // processes выше widgets/features/entities/shared
            { target: "src/processes", from: "src/shared" },
            { target: "src/processes", from: "src/entities" },
            { target: "src/processes", from: "src/features" },
            { target: "src/processes", from: "src/widgets" },

            // widgets выше features/entities/shared
            { target: "src/widgets", from: "src/shared" },
            { target: "src/widgets", from: "src/entities" },
            { target: "src/widgets", from: "src/features" }, // features → widgets запрещён

            // features выше entities/shared
            { target: "src/features", from: "src/shared" }, // shared → features разрешён (по зависимостям вниз),
            { target: "src/features", from: "src/entities" }, // но entities → features запрещён

            // entities выше shared
            { target: "src/entities", from: "src/shared" }, // shared → entities разрешён (ниже слой),
            // обратное (entities → shared) разрешено — это «вниз». Нам важно блокировать «вверх».
            // Если хочешь ещё жёстче — убери эту и оставь избирательно.
          ],
        },
      ],

      /* React */
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",

      /* A11y */
      "jsx-a11y/anchor-is-valid": "off",

      /* SCSS Modules */
      "css-modules/no-unused-class": "warn",
      "css-modules/no-undef-class": "error",
    },
  },
];
