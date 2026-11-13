// Response contract shared by every Next.js route handler under app/api.
// Success: { status: "success", data, error: null }
// Failure: { status: "error", data: null, error: { code, message } }
export type ApiSuccess<T> = {
  status: "success";
  data: T;
  error: null;
};

export type ApiFailure = {
  status: "error";
  data: null;
  error: { code: ApiErrorCode; message: string };
};

export type ApiEnvelope<T> = ApiSuccess<T> | ApiFailure;

export type ApiErrorCode =
  | "INVALID_PARAMS"
  | "NOT_FOUND"
  | "UPSTREAM_ERROR"
  | "UNKNOWN";
