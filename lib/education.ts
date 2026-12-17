export type EducationLevelId =
  | "pre_school"
  | "primary"
  | "junior_certificate"
  | "egcse"
  | "tertiary"
  | "tvet"
  | "adult_professional";

export type EducationLevel = {
  id: EducationLevelId;
  label: string;
  shortLabel: string;
  description: string;
};

export type Subject = {
  id: string;
  label: string;
  levels: EducationLevelId[];
};

/**
 * Starter taxonomy for Commune Bridge planning tools.
 * This is a product starting point, not an official curriculum mapping.
 * Subject availability can be refined with educators and curriculum sources.
 */
export const EDUCATION_LEVELS: EducationLevel[] = [
  {
    id: "pre_school",
    label: "Pre-school / Early Childhood",
    shortLabel: "Pre-school",
    description: "Short, play-based learning activities with caregiver support.",
  },
  {
    id: "primary",
    label: "Primary School",
    shortLabel: "Primary",
    description: "Foundation subjects and short daily practice.",
  },
  {
    id: "junior_certificate",
    label: "Junior Certificate (JC)",
    shortLabel: "Junior Certificate",
    description: "Broad lower-secondary study and revision tasks.",
  },
  {
    id: "egcse",
    label: "EGCSE",
    shortLabel: "EGCSE",
    description: "Subject revision, practice questions and exam preparation.",
  },
  {
    id: "tertiary",
    label: "Tertiary / University",
    shortLabel: "Tertiary",
    description: "Programme modules, assignments, research and independent study.",
  },
  {
    id: "tvet",
    label: "TVET / Vocational College",
    shortLabel: "TVET / Vocational",
    description: "Practical trade, technical and workplace skills.",
  },
  {
    id: "adult_professional",
    label: "Adult & Professional Learning",
    shortLabel: "Adult learning",
    description: "Flexible learning for work, digital skills and personal growth.",
  },
];

export const SUBJECTS: Subject[] = [
  // Early childhood
  { id: "early_literacy", label: "Early Literacy", levels: ["pre_school"] },
  { id: "early_numeracy", label: "Early Numeracy", levels: ["pre_school"] },
  { id: "play_motor_skills", label: "Play & Motor Skills", levels: ["pre_school", "primary"] },
  { id: "social_emotional_learning", label: "Social & Emotional Learning", levels: ["pre_school", "primary"] },
  { id: "creative_arts", label: "Creative Arts", levels: ["pre_school", "primary", "junior_certificate"] },
  { id: "language_communication", label: "Language & Communication", levels: ["pre_school", "primary"] },

  // School subjects
  { id: "mathematics", label: "Mathematics", levels: ["primary", "junior_certificate", "egcse", "tvet", "adult_professional"] },
  { id: "additional_mathematics", label: "Additional Mathematics", levels: ["egcse", "tertiary"] },
  { id: "english", label: "English", levels: ["primary", "junior_certificate", "egcse", "tvet", "adult_professional"] },
  { id: "siswati", label: "SiSwati", levels: ["primary", "junior_certificate", "egcse", "adult_professional"] },
  { id: "science", label: "Integrated Science", levels: ["primary", "junior_certificate"] },
  { id: "biology", label: "Biology", levels: ["egcse"] },
  { id: "chemistry", label: "Chemistry", levels: ["egcse"] },
  { id: "physics", label: "Physics", levels: ["egcse"] },
  { id: "agriculture", label: "Agriculture", levels: ["primary", "junior_certificate", "egcse", "tvet", "tertiary"] },
  { id: "religious_education", label: "Religious Education", levels: ["primary", "junior_certificate", "egcse"] },
  { id: "social_studies", label: "Social Studies", levels: ["primary", "junior_certificate"] },
  { id: "geography", label: "Geography", levels: ["junior_certificate", "egcse"] },
  { id: "history", label: "History", levels: ["junior_certificate", "egcse"] },
  { id: "business_studies", label: "Business Studies", levels: ["junior_certificate", "egcse", "tvet"] },
  { id: "economics", label: "Economics", levels: ["junior_certificate", "egcse"] },
  { id: "accounting", label: "Accounting", levels: ["junior_certificate", "egcse", "tvet"] },
  { id: "ict", label: "Information & Communication Technology", levels: ["primary", "junior_certificate", "egcse", "tvet"] },
  { id: "computer_science", label: "Computer Science", levels: ["egcse", "tertiary"] },
  { id: "design_technology", label: "Design & Technology", levels: ["junior_certificate", "egcse", "tvet"] },
  { id: "physical_education", label: "Physical Education", levels: ["primary", "junior_certificate", "egcse"] },
  { id: "french", label: "French", levels: ["egcse", "tertiary", "adult_professional"] },
  { id: "spanish", label: "Spanish", levels: ["egcse", "tertiary", "adult_professional"] },
  { id: "portuguese", label: "Portuguese", levels: ["egcse", "tertiary", "adult_professional"] },

  // Tertiary and professional
  { id: "academic_writing", label: "Academic Writing & Study Skills", levels: ["tertiary", "adult_professional"] },
  { id: "research_methods", label: "Research Methods", levels: ["tertiary"] },
  { id: "mathematics_statistics", label: "Mathematics & Statistics", levels: ["tertiary"] },
  { id: "business_management", label: "Business & Management", levels: ["tertiary", "adult_professional"] },
  { id: "economics_finance", label: "Economics & Finance", levels: ["tertiary"] },
  { id: "computing_programming", label: "Computing & Programming", levels: ["tertiary", "tvet"] },
  { id: "engineering_technology", label: "Engineering & Technology", levels: ["tertiary"] },
  { id: "health_sciences", label: "Health Sciences", levels: ["tertiary"] },
  { id: "education_teaching", label: "Education & Teaching", levels: ["tertiary", "tvet"] },
  { id: "law_governance", label: "Law & Governance", levels: ["tertiary"] },
  { id: "social_sciences", label: "Social Sciences", levels: ["tertiary"] },
  { id: "design_media", label: "Design & Media", levels: ["tertiary", "tvet"] },

  // TVET and adult learning
  { id: "electrical_installation", label: "Electrical Installation", levels: ["tvet"] },
  { id: "automotive_mechanics", label: "Automotive Mechanics", levels: ["tvet"] },
  { id: "construction_building", label: "Construction & Building", levels: ["tvet"] },
  { id: "hospitality_catering", label: "Hospitality & Catering", levels: ["tvet", "adult_professional"] },
  { id: "business_administration", label: "Business Administration", levels: ["tvet", "adult_professional"] },
  { id: "digital_literacy", label: "Digital Literacy", levels: ["adult_professional", "tvet"] },
  { id: "financial_literacy", label: "Financial Literacy", levels: ["adult_professional"] },
  { id: "entrepreneurship", label: "Entrepreneurship", levels: ["tvet", "adult_professional"] },
  { id: "career_development", label: "Career Development", levels: ["adult_professional", "tertiary"] },
];

export function getEducationLevel(
  id: string | null | undefined,
): EducationLevel | undefined {
  return EDUCATION_LEVELS.find((level) => level.id === id);
}

export function getSubjectsForLevel(levelId: string): Subject[] {
  return SUBJECTS.filter((subject) =>
    subject.levels.includes(levelId as EducationLevelId),
  );
}

export function getSubject(
  id: string | null | undefined,
): Subject | undefined {
  return SUBJECTS.find((subject) => subject.id === id);
}
