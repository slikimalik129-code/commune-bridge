export type AssessmentLike = {
  score: number;
  max_score: number;
  weight_percent: number;
};

export type ModuleLike = {
  credits: number;
};

export type ModuleStanding = {
  recordedWeight: number;
  recordedPoints: number;
  standingPercent: number | null;
  isWeightingComplete: boolean;
};

export type CreditWeightedStanding = {
  standingPercent: number | null;
  assessedCredits: number;
  totalCredits: number;
  assessedModules: number;
  totalModules: number;
};

function toFiniteNumber(value: unknown): number {
  const parsed = typeof value === "number" ? value : Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function roundTo(value: number, decimals = 2): number {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

/**
 * Standing among assessments entered so far.
 * This is NOT an official result or a predicted final grade.
 */
export function calculateModuleStanding(
  assessments: AssessmentLike[],
): ModuleStanding {
  let recordedWeight = 0;
  let recordedPoints = 0;

  for (const assessment of assessments) {
    const score = toFiniteNumber(assessment.score);
    const maxScore = toFiniteNumber(assessment.max_score);
    const weight = toFiniteNumber(assessment.weight_percent);

    if (maxScore <= 0 || score < 0 || score > maxScore || weight <= 0) {
      continue;
    }

    recordedWeight += weight;
    recordedPoints += (score / maxScore) * weight;
  }

  if (recordedWeight <= 0) {
    return {
      recordedWeight: 0,
      recordedPoints: 0,
      standingPercent: null,
      isWeightingComplete: false,
    };
  }

  return {
    recordedWeight: roundTo(recordedWeight, 4),
    recordedPoints: roundTo(recordedPoints, 4),
    standingPercent: roundTo((recordedPoints / recordedWeight) * 100, 2),
    isWeightingComplete: recordedWeight >= 99.995,
  };
}

/**
 * Credit-weighted standing across modules that have at least one mark.
 * Modules without recorded assessments are excluded and reported separately.
 * Institution-specific pass marks, classifications and rounding are not assumed.
 */
export function calculateCreditWeightedStanding(
  modules: (ModuleLike & { assessments: AssessmentLike[] })[],
): CreditWeightedStanding {
  let assessedCredits = 0;
  let totalCredits = 0;
  let weightedTotal = 0;
  let assessedModules = 0;

  for (const moduleRecord of modules) {
    const credits = toFiniteNumber(moduleRecord.credits);
    if (credits > 0) {
      totalCredits += credits;
    }

    const standing = calculateModuleStanding(moduleRecord.assessments);
    if (standing.standingPercent !== null && credits > 0) {
      weightedTotal += standing.standingPercent * credits;
      assessedCredits += credits;
      assessedModules += 1;
    }
  }

  return {
    standingPercent:
      assessedCredits > 0
        ? roundTo(weightedTotal / assessedCredits, 2)
        : null,
    assessedCredits: roundTo(assessedCredits, 2),
    totalCredits: roundTo(totalCredits, 2),
    assessedModules,
    totalModules: modules.length,
  };
}
