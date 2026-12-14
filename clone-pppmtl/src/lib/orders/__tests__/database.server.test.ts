import { afterEach, describe, expect, it } from "vitest";
import { pppTenantId } from "../database.server";

const originalTenantId = process.env["PPP_TENANT_ID"];

afterEach(() => {
  if (originalTenantId === undefined) delete process.env["PPP_TENANT_ID"];
  else process.env["PPP_TENANT_ID"] = originalTenantId;
});

describe("durable-order tenant configuration", () => {
  it("fails closed when no tenant is configured", () => {
    delete process.env["PPP_TENANT_ID"];
    expect(() => pppTenantId()).toThrow("PPP_TENANT_ID must be explicitly configured");
  });

  it("fails closed when the configured tenant is blank", () => {
    process.env["PPP_TENANT_ID"] = "  \t ";
    expect(() => pppTenantId()).toThrow("PPP_TENANT_ID must be explicitly configured");
  });

  it("returns the explicitly configured tenant after trimming", () => {
    process.env["PPP_TENANT_ID"] = " inntime ";
    expect(pppTenantId()).toBe("inntime");
  });
});
