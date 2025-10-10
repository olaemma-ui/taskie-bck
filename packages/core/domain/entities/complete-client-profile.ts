export interface CompleteClientProfileDto {
  companyName: string;
  industry: string;
  companySize: string;
  country: string;
  city: string;

  hiringNeeds: [];
    // | "Full-Time Hire"
    // | "Trial-to-Hire"
    // | "Fully Managed Operations"
    // | "One-Time Task/Project"
    // | "Offshore Outsourcing Solution";

  roleTitle: string;
  keySkills: string[];
  experienceLevel: string;
  budgetRange: string;

  // Managed Operations fields
  areaOfOperations?: string;
  teamSizeNeeded?: string;
  budgetRangeManagedOps?: string;
  expectedDuration?: string;

  // One-Time Task fields
  taskCategory?: string;
  taskDescription?: string;
  budgetRangeTask?: string;
  deadline?: string;

  // Offshore Outsourcing Solution fields
  offshoreRegion?: string;
  offshoreTeamSize?: string;
  offshoreBudget?: string;

  // Scheduling fields
  scheduleCallNow: boolean;
  skipForNow: boolean;
}
