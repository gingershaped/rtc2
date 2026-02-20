import nextConfig from "eslint-config-next";
import tseslint from "typescript-eslint";
import stylistic from "@stylistic/eslint-plugin";
import tsParser from "@typescript-eslint/parser";

const config = [
    ...nextConfig,
    ...tseslint.configs.recommended,
    {
        ignores: ["*.cjs", "src/**/historic/*", "dist/*"],
    },
    {
        files: ["**/*.ts", "**/*.tsx"],
        plugins: {
            "@stylistic": stylistic,
        },

        languageOptions: {
            parser: tsParser,
        },

        rules: {
            camelcase: "warn",
            curly: "warn",
            "@typescript-eslint/no-unused-vars": "warn",

            "@stylistic/member-delimiter-style": ["warn", {
                multiline: {
                    delimiter: "comma",
                },

                singleline: {
                    delimiter: "comma",
                },
            }],

            "@stylistic/semi": "warn",
            "@stylistic/jsx-child-element-spacing": "error",
            "@stylistic/jsx-closing-bracket-location": "error",
            "@stylistic/jsx-tag-spacing": "warn",
            "@stylistic/jsx-first-prop-new-line": ["warn", "multiline"],
            "@stylistic/indent": ["error", 4],
            "@stylistic/comma-dangle": ["error", "always-multiline"],
            "@stylistic/brace-style": "error",
            "@stylistic/space-before-function-paren": ["error", "never"],
            "@stylistic/keyword-spacing": "error",
        },
    },
];

export default config;
