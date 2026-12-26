import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: process.env.VITE_CMS_API_URL || 'https://oli-cms.hi-4ce.workers.dev/api/graphql',
  documents: ['**/*.tsx', '**/*.ts', '!lib/generated/**/*'],
  ignoreNoDocuments: true,
  generates: {
    // Only the types are used; the queries themselves live in lib/queries.ts
    './lib/generated/graphql.ts': {
      plugins: ['typescript', 'typescript-operations'],
    },
  },
};

export default config;
