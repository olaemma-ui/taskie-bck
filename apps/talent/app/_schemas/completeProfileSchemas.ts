import * as z from "zod";

export const step1Schema = z.object({
  city: z.string().nonempty("City is required"),
  country: z.string().nonempty("Country is required"),
  timeZone: z.string().nonempty("Postal code is required"),
  primaryRole: z.string().nonempty("Primary role is required"),
  yearsOfExperience: z.coerce.number().min(0, "Experience must be >= 0"),
});

export const step2Schema = z.object({
  skills: z.array(z.string()).min(1, "Select at least one skill"),
});

export const step3Schema = z.object({
  engagementType: z.string().nonempty(),
  availability: z.string().nonempty(),
  workplace: z.string().nonempty(),
  workHours: z.string().nonempty(),
});

export const step4Schema = z.object({
  bio: z
    .string()
    .nonempty("Bio is required.")
    .max(150, "Bio must be under 150 characters"),
  resume: z.object({
    fileUrl: z.string().url(),
    originalName: z.string(),
  }),
  // caseStudies: z
  //   .object({
  //     title: z.string().nonempty(),
  //     fileUrl: z.string().url(),
  //   })
  //   .optional(),
});

export const step5Schema = z.object({
  documentMimeType: z.string().nonempty(),
  documentUrl: z.string().url(),

  references: z
    .array(
      z.object({
        name: z.string().nonempty(),
        phoneNumber: z
          .string()
          .regex(/^\+?[0-9]{7,15}$/, "Invalid phone number"),
      })
    )
    .min(1, "At least one reference required"),

  certifications: z
    .array(
      z.object({
        title: z.string().nonempty(),
        certifyingBody: z.string().nonempty(),
      })
    )
    .optional(),

  education: z.array(
    z.object({
      institution: z.string().nonempty(),
      degree: z.string().nonempty(),
    })
  ),
});

export const CompleteProfileFormDefaultValues = {
  // Step 1
  city: "",
  state: "",
  // postalCode: "",
  country: "",
  bio: "",

  // Step 2
  primaryRole: "",
  yearsOfExperience: 0,
  skills: [],

  // Step 3
  // workPreferences: {
  //   preferredRoles: [],
  //   workOptions: [],
  //   salaryRange: "",
  // },

  // Step 4
  resume: {
    fileUrl: "",
    originalName: "",
  },
  caseStudies: {
    title: "",
    fileUrl: "",
  },

  // Step 5
  references: [{ name: "", phoneNumber: "" }],
  certifications: [{ title: "", certifyingBody: "" }],
  education: [{ institution: "", degree: "" }],
  documentUrl: "",
  documentMimeType: "",
};
