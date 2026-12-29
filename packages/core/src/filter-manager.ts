export interface FilterList {
  name: string;
  description: string;
  domains: string[];
  enabled: boolean;
}

export function createFilterList(
  name: string,
  description: string,
  domains: string[]
): FilterList {
  return {
    name,
    description,
    domains: [...new Set(
      domains.map((domain) => domain.trim().toLowerCase()).filter(Boolean)
    )],
    enabled: true
  };
}

export function getActiveDomains(lists: FilterList[]): string[] {
  return [
    ...new Set(
      lists
        .filter((list) => list.enabled)
        .flatMap((list) => list.domains)
    )
  ];
}
