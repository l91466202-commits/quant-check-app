import { describe, expect, it } from "vitest";
import { getLegacyHostRedirect } from "./legacy-host-redirect";

describe("getLegacyHostRedirect", () => {
  it("permanently redirects the old public address while preserving the URL", () => {
    const response = getLegacyHostRedirect(
      new Request("https://quant-check-app.lovable.app/contact?source=google"),
    );

    expect(response?.status).toBe(301);
    expect(response?.headers.get("location")).toBe(
      "https://advocaterajesh.com/contact?source=google",
    );
  });

  it("does not redirect the custom domain or preview hosts", () => {
    expect(
      getLegacyHostRedirect(new Request("https://advocaterajesh.com/")),
    ).toBeNull();
    expect(
      getLegacyHostRedirect(
        new Request("https://id-preview--14973bd4-b7d3-4ca5-b06c-f7467ca74d30.lovable.app/"),
      ),
    ).toBeNull();
  });
});