export interface AdShieldStats {
  totalBlocked: number;
  blockedAds: number;
  blockedTrackers: number;
  totalRequests: number;
}

export function createStats(): AdShieldStats {
  return {
    totalBlocked: 0,
    blockedAds: 0,
    blockedTrackers: 0,
    totalRequests: 0
  };
}

export function recordRequest(
  stats: AdShieldStats,
  blocked: boolean,
  type: "ad" | "tracker" | "normal"
): AdShieldStats {
  stats.totalRequests++;

  if (blocked) {
    stats.totalBlocked++;

    if (type === "ad") {
      stats.blockedAds++;
    }

    if (type === "tracker") {
      stats.blockedTrackers++;
    }
  }

  return stats;
}
