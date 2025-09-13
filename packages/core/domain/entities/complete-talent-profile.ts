export interface CompleteTalentProfileDto {
  contactInfo: {
    city: string;
    state?: string;
    country: string;
    timeZone: string;
    bio: string;
  };
  documentUrl: string;
  documentMimeType: string;

  workPreferences: {
    primaryRole: string;
    availability: string;
    workHours: string;
    workplace: string;
  };

  yearsOfExperience: number;
  skills: string[];

  resume: {
    fileUrl: string;
    originalName: string;
  };

  caseStudies?: {
    title: string;
    fileUrl: string;
  };

  references: {
    name: string;
    phoneNumber: string;
    linkedin?: string; // ✅ kept
  }[];

  certifications?: {
    title: string;
    certifyingBody: string;
    link?: string; // ✅ added
  }[];

  education: {
    institution: string;
    degree: string;
    startYear: string;
    endYear?: string; // ✅ optional
  }[];
}



function mapToCompleteTalentProfileDto(jsObject: any): CompleteTalentProfileDto {
  return {
    contactInfo: {
      city: jsObject.city,
      state: jsObject.state || undefined,
      country: jsObject.country,
      timeZone: jsObject.timeZone,
      bio: jsObject.bio
    },
    documentUrl: jsObject.documentUrl,
    documentMimeType: jsObject.documentMimeType,

    workPreferences: {
      primaryRole: jsObject.primaryRole,
      availability: jsObject.availability,
      workHours: jsObject.workHours,
      workplace: jsObject.workplace
    },

    yearsOfExperience: parseInt(jsObject.yearsOfExperience, 10) || 0,
    skills: jsObject.skills || [],

    resume: {
      fileUrl: jsObject.resume?.fileUrl || '',
      originalName: jsObject.resume?.originalName || ''
    },

    caseStudies: jsObject.caseStudies ? {
      title: jsObject.caseStudies.title,
      fileUrl: jsObject.caseStudies.fileUrl
    } : undefined,

    references: jsObject.references?.map((ref: any) => ({
      name: ref.name,
      phoneNumber: ref.phoneNumber,
      linkedin: ref.linkedin || undefined
    })) || [],

    certifications: jsObject.certifications?.map((cert: any) => ({
      title: cert.title,
      certifyingBody: cert.certifyingBody,
      link: cert.link || undefined
    })) || undefined,

    education: jsObject.education?.map((edu: any) => ({
      institution: edu.institution,
      degree: edu.degree,
      startYear: edu.startYear,
      endYear: edu.endYear || undefined
    })) || []
  };
}