import { describe, expect, it } from "vitest"
import { isAllowedPushEndpoint } from "./push-endpoint"

describe("isAllowedPushEndpoint", () => {
  it.each([
    "https://fcm.googleapis.com/fcm/send/token",
    "https://updates.push.services.mozilla.com/wpush/v2/token",
    "https://web.push.apple.com/token",
    "https://wns2-par02p.notify.windows.com/w/?token=token",
  ])("allows supported push endpoint %s", (endpoint) => {
    expect(isAllowedPushEndpoint(endpoint)).toBe(true)
  })

  it.each([
    "http://fcm.googleapis.com/fcm/send/token",
    "https://127.0.0.1/push",
    "https://localhost/push",
    "https://fcm.googleapis.com.attacker.example/push",
    "https://user@fcm.googleapis.com/push",
    "https://fcm.googleapis.com:8443/push",
    "https://fcm.googleapis.com/",
    "https://wns2-.notify.windows.com/push",
    "not a URL",
  ])("rejects unsupported push endpoint %s", (endpoint) => {
    expect(isAllowedPushEndpoint(endpoint)).toBe(false)
  })
})
