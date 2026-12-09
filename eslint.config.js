import js from "@eslint/js";
import globals from "globals";
import eslintReact from "@eslint-react/eslint-plugin";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    name: "app/ignores",
    ignores: ["dist", "coverage", "node_modules", "eslint.config.js"],
  },
  {
    name: "app/base",
    files: ["**/*.{js,jsx,ts,tsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { ...globals.browser },
    },
    rules: {
      ...js.configs.recommended.rules,
      // Poprawki, które nie wymagają typów — obowiązują w .js/.jsx i .ts/.tsx.
      eqeqeq: ["error", "always", { null: "ignore" }],
      "no-var": "error",
      "no-alert": "error",
    },
  },
  // Reguły @typescript-eslint/recommended dla .ts/.tsx.
  tseslint.configs.recommended,
  // Reguły @eslint-react: react-x, react-dom, react-jsx, hooks-extra,
  // naming-convention, web-api. Zestaw type-checked (66 reguł).
  eslintReact.configs["recommended-type-checked"],
  {
    name: "app/react",
    files: ["**/*.{js,jsx,ts,tsx}"],
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      // Hooki mają jednego właściciela: eslint-plugin-react-hooks. Zestaw
      // @eslint-react ma własne `rules-of-hooks` i `exhaustive-deps`, więc jego
      // odpowiedniki wyłączamy, żeby nie dublować raportów.
      "@eslint-react/rules-of-hooks": "off",
      "@eslint-react/exhaustive-deps": "off",
      // Ostrzeżenia są bezużyteczne przy `lint --max-warnings 0` — od razu błąd.
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "error",
      "react-refresh/only-export-components": [
        "error",
        { allowConstantExport: true },
      ],
      // Zastępuje react/no-unknown-property, ale nie jest włączone w
      // `recommended-type-checked` — dlatego włączamy je jawnie.
      "@eslint-react/dom-no-unknown-property": "error",
    },
  },
  {
    // Pliki TypeScript — dodawane stopniowo obok istniejących .js/.jsx.
    name: "app/typescript",
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        // Typy bierzemy z najbliższego tsconfig (obsługuje też pliki spoza
        // "include", np. konfiguracje), bez ręcznego wskazywania projektu.
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      "no-undef": "off",
      // `eslint-recommended` wyłącza część reguł bazowych dla TS — przywracamy
      // te, które chcemy egzekwować również w plikach typowanych.
      "no-var": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-non-null-assertion": "error",
      "@typescript-eslint/no-non-null-asserted-optional-chain": "error",
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { fixStyle: "separate-type-imports" },
      ],
      // Reguły wymagające informacji o typach (spełniają się na obecnym kodzie).
      "@typescript-eslint/await-thenable": "error",
      "@typescript-eslint/no-for-in-array": "error",
      "@typescript-eslint/no-implied-eval": "error",

      // --- Świadomie wyłączone (obecny kod by je łamał) ---
      // Splash.tsx używa łańcucha .then() bez await.
      "@typescript-eslint/no-floating-promises": "off",
      // Metody klasowe przekazywane jako referencje (Game/Splash/AppView).
      "@typescript-eslint/unbound-method": "off",
    },
  },
  {
    // Konfiguracja Vite działa w środowisku Node.
    name: "app/node",
    files: ["vite.config.ts"],
    languageOptions: { globals: { ...globals.node } },
  },
);
