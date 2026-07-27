export interface MockPlacementData {
  company: string;
  roundType: "OA" | "Interview" | "HR" | "Resume Review" | "General";
  role: string;
  placementCycle: string;
}

// Parse placement details from prefixed tags to support form submissions without database schema change.
// This function returns only real user-submitted values, and does not fall back to generating fake details.
export function getPlacementDetails(id: string, tags: string[] = []): Partial<MockPlacementData> {
  let company = "";
  let role = "";
  let roundType: any = "";
  let placementCycle = "";

  if (Array.isArray(tags)) {
    tags.forEach((t) => {
      if (t.startsWith("company:")) company = t.substring("company:".length);
      else if (t.startsWith("role:")) role = t.substring("role:".length);
      else if (t.startsWith("roundType:")) roundType = t.substring("roundType:".length);
      else if (t.startsWith("cycle:")) placementCycle = t.substring("cycle:".length);
    });
  }

  return { company, roundType, role, placementCycle };
}
