const ALLOWED_PUSH_HOSTS = new Set([
  "fcm.googleapis.com",
  "push.services.mozilla.com",
  "updates.push.services.mozilla.com",
  "web.push.apple.com",
])

const WINDOWS_PUSH_HOST = /^wns\d+-[a-z0-9]+(?:-[a-z0-9]+)*\.notify\.windows\.com$/

export function isAllowedPushEndpoint(endpoint: unknown): endpoint is string {
  if (typeof endpoint !== "string" || endpoint.length > 2048) return false

  try {
    const url = new URL(endpoint)
    return (
      url.protocol === "https:" &&
      url.username === "" &&
      url.password === "" &&
      url.port === "" &&
      url.hash === "" &&
      url.pathname !== "/" &&
      (ALLOWED_PUSH_HOSTS.has(url.hostname) || WINDOWS_PUSH_HOST.test(url.hostname))
    )
  } catch {
    return false
  }
}
