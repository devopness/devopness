import { SdkModels } from "../src/index";

test("generated enum objects keep the spec values", () => {
  expect(SdkModels.ActionStatus.InProgress).toBe("in-progress");
  expect(SdkModels.ActionStatusReasonCode.INPROGRESS).toBe("IN_PROGRESS");
  expect(SdkModels.CredentialProviderTypeEnum.CloudProvider).toBe("cloud_provider");
});

test("enum objects expose exactly the values from the spec", () => {
  expect(Object.values(SdkModels.ActionStatus)).toEqual([
    "pending",
    "waiting",
    "skipped",
    "queued",
    "in-progress",
    "completed",
    "failed",
  ]);
  expect(Object.values(SdkModels.ActionStatusReasonCode)).toEqual([
    "COMPLETED",
    "FAILED_INSUFFICIENT_CREDITS",
    "FAILED",
    "IN_PROGRESS",
    "PENDING",
    "QUEUED",
    "SKIPPED",
    "WAITING_CONCURRENCY_PIPELINE",
    "WAITING_CONCURRENCY_TARGET",
  ]);
});
