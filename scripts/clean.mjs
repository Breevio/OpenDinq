import { rm } from "node:fs/promises";

// Never list apps/web/.next-dev here: pnpm build runs this first and must be
// safe to run while `pnpm dev` holds that directory open.
const generatedPaths = [
  "dist",
  "apps/api/dist",
  "apps/mcp/dist",
  "apps/web/.next",
  "packages/cards/dist",
  "packages/connectors/dist",
  "packages/core/dist",
  "packages/db/dist",
  "packages/llm/dist",
  "packages/search/dist",
  "packages/shared/dist"
];

for (const generatedPath of generatedPaths) {
  await rm(generatedPath, { recursive: true, force: true });
}
