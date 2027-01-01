import { describe, expect, it } from "vitest";

import { formatConstraint, getUnionEnumValues } from "@/lib/schema-constraints";

describe("formatConstraint", () => {
  it("turns lower bounds into >= or >", () => {
    expect(formatConstraint("1 <= value")).toBe(">= 1");
    expect(formatConstraint("1 < value")).toBe("> 1");
  });

  it("turns upper bounds into <= or <", () => {
    expect(formatConstraint("value <= 100")).toBe("<= 100");
    expect(formatConstraint("value < 100")).toBe("< 100");
  });

  it("keeps both bounds separated by a comma", () => {
    expect(formatConstraint("1 <= value <= 100")).toBe(">= 1, <= 100");
    expect(formatConstraint("3 <= length <= 60")).toBe(">= 3, <= 60");
  });

  it("returns unrecognized strings unchanged", () => {
    expect(formatConstraint("must be a valid path")).toBe("must be a valid path");
  });
});

describe("getUnionEnumValues", () => {
  it("finds enum values inside a nullable anyOf union", () => {
    expect(
      getUnionEnumValues({
        anyOf: [{ type: "string", enum: ["en", "pt"] }, { type: "null" }],
      }),
    ).toEqual(['"en"', '"pt"']);
  });

  it("resolves $ref-value branches attached by Fumadocs", () => {
    expect(
      getUnionEnumValues({
        anyOf: [
          {
            $ref: "#/components/schemas/Language",
            "$ref-value": { type: "string", enum: ["en", "pt"] },
          },
          { type: "null" },
        ],
      }),
    ).toEqual(['"en"', '"pt"']);
  });

  it("returns undefined for unions without an enum branch", () => {
    expect(getUnionEnumValues({ anyOf: [{ type: "string" }, { type: "null" }] })).toBeUndefined();
    expect(getUnionEnumValues(undefined)).toBeUndefined();
  });
});
