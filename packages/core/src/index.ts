


export const ADSHIELD_VERSION = "0.1.0";

export interface ProtectionStatus {
  enabled: boolean;
  blockedAds: number;
  blockedTrackers: number;
}

export function createProtectionStatus(): ProtectionStatus {
  return {
    enabled: true,
    blockedAds: 0,
    blockedTrackers: 0
  };
}

export function getAdShieldInfo(): string {
  return `AdShield Core v${ADSHIELD_VERSION}`;
}

export { isDomainBlocked } from "./domain-rules.js";
export { DEFAULT_BLOCKED_DOMAINS } from "./default-rules.js";

export {
  createFilterList,
  getActiveDomains
} from "./filter-manager.js";

export type { FilterList } from "./filter-manager.js";

export {
  createStats,
  recordRequest
} from "./stats.js";

export type { AdShieldStats } from "./stats.js";

export { ProtectionEngine } from "./protection-engine.js";
export type { ProtectionResult } from "./protection-engine.js";
