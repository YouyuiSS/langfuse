describe("Next.js iframe response headers", () => {
  it("allows a page from the same origin to embed Langfuse", async () => {
    const { default: nextConfig } = await import("../../../../next.config.mjs");
    const headerRules = await nextConfig.headers();

    const cspRule = headerRules.find(
      (rule) => rule.source === "/:path((?!api).*)*",
    );
    const cspHeader = cspRule?.headers.find(
      (header) => header.key === "Content-Security-Policy",
    );
    const xFrameOptionsRule = headerRules.find(
      (rule) =>
        rule.source === "/:path*" &&
        rule.headers.some((header) => header.key === "x-frame-options"),
    );

    expect(cspHeader?.value).toContain("frame-ancestors 'self';");
    expect(xFrameOptionsRule?.headers).toContainEqual({
      key: "x-frame-options",
      value: "SAMEORIGIN",
    });
  });
});
