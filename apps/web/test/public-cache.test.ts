import { NextResponse } from "next/server";
import { describe, expect, it } from "vitest";
import { jsonError, withPublicCache } from "@/lib/http";

describe("withPublicCache", () => {
  it("lets the CDN serve a successful read for the window", () => {
    const response = withPublicCache(NextResponse.json({ ok: true }));
    expect(response.headers.get("Cache-Control")).toBe(
      "public, s-maxage=3600, stale-while-revalidate=86400",
    );
  });

  it("honours a shorter window", () => {
    const response = withPublicCache(NextResponse.json({ ok: true }), 600);
    expect(response.headers.get("Cache-Control")).toBe(
      "public, s-maxage=600, stale-while-revalidate=86400",
    );
  });

  it("caches a 404 briefly so a just-published id appears quickly", () => {
    const response = withPublicCache(jsonError(404, "Package not found"));
    expect(response.headers.get("Cache-Control")).toBe(
      "public, s-maxage=300, stale-while-revalidate=86400",
    );
  });

  it("never caches a server error, so an outage isn't pinned at the edge", () => {
    const response = withPublicCache(jsonError(500, "boom"));
    expect(response.headers.get("Cache-Control")).toBeNull();
  });
});
