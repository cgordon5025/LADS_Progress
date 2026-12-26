import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
    schema: "http://localhost:5001/graphql",

    documents: [
        "src/**/*.{js,jsx,ts,tsx}",
        "!src/generated/**"
    ],

    generates: {
        "./src/generated/graphql.ts": {
            plugins: [
                "typescript",
                "typescript-operations",
                "typed-document-node"
            ]
        }
    }
};

export default config;