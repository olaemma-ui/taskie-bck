import * as z from "zod";
import { CompleteClientProfileDto } from '../../../../packages/core/domain/entities/complete-client-profile';

// STEP 1 - Company Details
export const step1Schema = z.object({
  companyName: z.string().nonempty("Company name is required"),
  industry: z.string().nonempty("Industry is required"),
  companySize: z.string().nonempty("Company size is required"),
  country: z.string().nonempty("Country is required"),
  city: z.string().nonempty("City is required"),
});

// STEP 2 - Hiring Needs (from admin DB list)
export const step2Schema = z.object({
  hiringNeed: z.enum([
    "Full-Time Hire",
    "Trial-to-Hire",
    "Fully Managed Operations",
    "One-Time Task/Project",
    "Offshore Outsourcing Solution",
  ]),
});

// STEP 3 - Role / Project Details
export const step3Schema = z.object({
  // Full-Time / Trial-to-Hire
  roleTitle: z.string().nonempty("Role Title is required"),
  keySkills: z.array(z.string()).min(1, "At least one skill required"),
  experienceLevel: z.string().nonempty("Experience level is required"),
  budgetRange: z.string().nonempty("Budget range is required"),

  // Managed Ops
  areaOfOperations: z.string().optional(),
  teamSizeNeeded: z.string().optional(),
  budgetRangeManagedOps: z.string().optional(),
  expectedDuration: z.string().optional(),

  // One-Time Task
  taskCategory: z.string().optional(),
  taskDescription: z.string().optional(),
  budgetRangeTask: z.string().optional(),
  deadline: z.string().datetime().optional(),
});

// STEP 4 - Scheduling
export const step4Schema = z.object({
  scheduleCallNow: z.string().datetime().optional(),
  skipForNow: z.boolean(),
});

// Combined schema
export const completeClientProfileSchema = z.object({
  step1: step1Schema,
  step2: step2Schema,
  step3: step3Schema,
  step4: step4Schema,
});




export const DEFAULT_CLIENT_PROFILE: CompleteClientProfileDto = {
  // Step 1 - Company Info
  companyName: '',
  industry: '',
  companySize: '',
  country: '',
  city: '',

  // Relation to HiringNeeds (empty array by default)
  hiringNeeds: [],

  // Step 3 - Role / Project Details
  roleTitle: '',
  keySkills: [],
  experienceLevel: '',
  budgetRange: '',

  // Managed Ops
  areaOfOperations: '',
  teamSizeNeeded: '',
  budgetRangeManagedOps: '',
  expectedDuration: '',

  // One-Time Task
  taskCategory: '',
  taskDescription: '',
  budgetRangeTask: '',
  deadline: undefined,

  // Offshore Outsourcing
  offshoreRegion: '',
  offshoreTeamSize: '',
  offshoreBudget: '',

  // Step 4 - Scheduling
  scheduleCallNow: false,
  skipForNow: false,
};
