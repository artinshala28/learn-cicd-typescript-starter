import { describe, expect, test } from "vitest";
import { getAPIKey } from "../api/auth.js";

describe("getAPIKey", () => {
  test("returns the key from a valid ApiKey header", () => {
    expect(getAPIKey({ authorization: "ApiKey my-secret-key" })).toBe(
      "my-secret-key",
    );
  });

  test("returns null when the authorization header is missing", () => {
    expect(getAPIKey({})).toBeNull();
  });

  test("returns null when the authorization header is empty", () => {
    expect(getAPIKey({ authorization: "" })).toBeNull();
  });

  test("returns null when the scheme is not ApiKey", () => {
    expect(getAPIKey({ authorization: "Bearer my-secret-key" })).toBeNull();
  });

  test("returns null when the key is missing after the scheme", () => {
    expect(getAPIKey({ authorization: "ApiKey" })).toBeNull();
  });

  test("is case-sensitive about the ApiKey scheme", () => {
    expect(getAPIKey({ authorization: "apikey my-secret-key" })).toBeNull();
  });
});
