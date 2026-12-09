import { fileURLToPath } from "node:url";
import { generateApi } from "swagger-typescript-api";

const url = process.env.OPENAPI_URL ?? "http://localhost:8080/api/docs-json";
const response = await fetch(url);
if (!response.ok) {
  throw new Error(`OpenAPI: HTTP ${response.status} (${url})`);
}

const spec = await response.json();
spec.paths = Object.fromEntries(
  Object.entries(spec.paths).filter(([path]) =>
    path.startsWith("/api/dehydration/"),
  ),
);

await generateApi({
  spec,
  fileName: "Api.ts",
  output: fileURLToPath(new URL("../src/api", import.meta.url)),
  httpClientType: "axios",
  enumStyle: "union",
});
