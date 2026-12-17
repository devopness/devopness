import { ApiError, ErrorResponseData } from "../../src/common/Exceptions";

const response: ErrorResponseData = {
  message: "Invalid input",
  errors: { email: ["Taken"] },
};

declare const error: ApiError<unknown>;
const responseMessages: string[] | undefined = response.errors?.email;
const errorMessages: string[] | undefined = error.errors?.email;

// @ts-expect-error field errors must contain arrays of messages
const invalidErrors: NonNullable<ErrorResponseData["errors"]> = { email: "Taken" };

void [responseMessages, errorMessages, invalidErrors];
