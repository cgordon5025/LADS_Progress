import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
    schema: "http://localhost:5050/graphql",

    generates: {
        "./graphql/generated/resolvers-types.ts": {
            plugins: [
                "typescript",
                "typescript-resolvers"
            ],
            config: {
                contextType: "../context.js#Context"
            }
        }
    }
};

export default config;