import type { SignFilters } from "./types";

function parseBound(value: string | null): number | undefined {
  if (!value?.trim()) return undefined;
  const number = Number(value);
  return Number.isSafeInteger(number) && number >= 0 ? number : undefined;
}

export function parseSignFilters(search: string): SignFilters {
  const params = new URLSearchParams(search);
  return {
    search: params.get("search") ?? undefined,
    min: parseBound(params.get("min")),
    max: parseBound(params.get("max")),
  };
}

export function signFilterParams({
  search,
  min,
  max,
}: SignFilters): URLSearchParams {
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (min !== undefined) params.set("min", String(min));
  if (max !== undefined) params.set("max", String(max));
  return params;
}
