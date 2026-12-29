export function isDomainBlocked(
  requestUrl: string,
  blockedDomains: string[]
): boolean {
  let hostname: string;

  try {
    hostname = new URL(requestUrl).hostname.toLowerCase();
  } catch {
    return false;
  }

  return blockedDomains.some((domain) => {
    const normalizedDomain = domain.trim().toLowerCase();

    if (!normalizedDomain) return false;

    return (
      hostname === normalizedDomain ||
      hostname.endsWith(`.${normalizedDomain}`)
    );
  });
}
