import { isDomainBlocked } from "./domain-rules.js";
import { getActiveDomains, type FilterList } from "./filter-manager.js";
import { createStats, recordRequest, type AdShieldStats } from "./stats.js";

export interface ProtectionResult {
  url: string;
  blocked: boolean;
  reason: "blocked-domain" | "allowed";
}

export class ProtectionEngine {
  private stats: AdShieldStats;

  constructor(private filterLists: FilterList[]) {
    this.stats = createStats();
  }

  checkRequest(url: string): ProtectionResult {
    const activeDomains = getActiveDomains(this.filterLists);
    const blocked = isDomainBlocked(url, activeDomains);

    recordRequest(
      this.stats,
      blocked,
      blocked ? "ad" : "normal"
    );

    return {
      url,
      blocked,
      reason: blocked ? "blocked-domain" : "allowed"
    };
  }

  getStats(): AdShieldStats {
    return { ...this.stats };
  }
}
