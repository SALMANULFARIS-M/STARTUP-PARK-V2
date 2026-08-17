/** Editorial grouping only — not sourced from the PDF. */
export type FacilityCluster = 'work' | 'build' | 'connect' | 'learn' | 'create' | 'live';

export interface Facility {
  id: string;
  name: string;
  description: string;
  cluster: FacilityCluster;
  /** True when the PDF lists this facility under overlapping/near-duplicate naming. */
  needsConsolidation?: boolean;
  consolidationNote?: string;
}
