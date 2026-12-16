import { SdkModels } from "../../src/index";

// The generated names are both values and types. Every assignment below must
// keep compiling, and the arbitrary string on the last line must keep failing.
// If either changes, the type assertion below fails the build.
const fromMember: SdkModels.ActionStatus = SdkModels.ActionStatus.InProgress;
const fromLiteral: SdkModels.ActionStatus = "in-progress";
const reasonLiteral: SdkModels.ActionStatusReasonCode = "IN_PROGRESS";
const inlineLiteral: SdkModels.CredentialProviderTypeEnum = "cloud_provider";

// @ts-expect-error arbitrary strings are rejected
const invalid: SdkModels.ActionStatus = "not-a-status";

void [fromMember, fromLiteral, reasonLiteral, inlineLiteral, invalid];
