export interface FormData {
  companyName: string;
  industry: string;
  companySize: string;
  annualRevenue: string;
  geography: string;
  primaryPainPoint: string;
  currentProcess: string;
  alreadyTried: string;
  annualCost: string;
  solutionTypes: string[];
  implementationTimeline: string;
  riskTolerance: 'Low' | 'Medium' | 'High';
  stakeholders: string[];
  strategicObjectives: string[];
}

export interface FinancialScenario {
  name: string;
  investment: string;
  year1ROI: string;
  year2ROI: string;
  year3ROI: string;
  payback: string;
}

export interface RiskItem {
  risk: string;
  likelihood: 'High' | 'Medium' | 'Low';
  impact: 'High' | 'Medium' | 'Low';
  mitigation: string;
}

export interface BusinessCase {
  executiveSummary: string;
  problemStatement: string;
  proposedSolution: string;
  financialModel: {
    scenarios: FinancialScenario[];
  };
  valueEngineering: string[];
  riskMatrix: RiskItem[];
  changeManagement: string;
  nextSteps: string[];
  strategicFit: string;
}

export const INDUSTRIES = [
  'Manufacturing',
  'Financial Services',
  'Retail',
  'Healthcare',
  'Logistics',
  'Professional Services',
  'Energy',
  'Other',
] as const;

export const COMPANY_SIZES = ['<500', '500–2000', '2000–10000', '10000+'] as const;

export const REVENUE_RANGES = [
  '<$10M',
  '$10–50M',
  '$50–200M',
  '$200M–1B',
  '>$1B',
] as const;

export const ANNUAL_COSTS = ['<$500K', '$500K–2M', '$2M–10M', '>$10M'] as const;

export const SOLUTION_TYPES = [
  'Process Automation',
  'Predictive Analytics',
  'NLP/Document Intelligence',
  'Computer Vision',
  'Decision Support',
  'Generative AI',
] as const;

export const TIMELINES = ['3 months', '6 months', '12 months', '18+ months'] as const;

export const STAKEHOLDERS = ['CFO', 'COO', 'CTO', 'CEO', 'Board', 'HR Director'] as const;

export const STRATEGIC_OBJECTIVES = [
  'Cost Reduction',
  'Revenue Growth',
  'Compliance',
  'Customer Experience',
  'Operational Resilience',
] as const;

export const INITIAL_FORM_DATA: FormData = {
  companyName: '',
  industry: '',
  companySize: '',
  annualRevenue: '',
  geography: '',
  primaryPainPoint: '',
  currentProcess: '',
  alreadyTried: '',
  annualCost: '',
  solutionTypes: [],
  implementationTimeline: '',
  riskTolerance: 'Medium',
  stakeholders: [],
  strategicObjectives: [],
};

export const STORAGE_KEYS = {
  formData: 'caseforge-form-data',
  formStep: 'caseforge-form-step',
  businessCase: 'caseforge-business-case',
  clientName: 'caseforge-client-name',
} as const;

export function loadStoredFormData(): FormData {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEYS.formData);
    if (stored) {
      return { ...INITIAL_FORM_DATA, ...JSON.parse(stored) };
    }
  } catch {
    // ignore invalid stored data
  }
  return INITIAL_FORM_DATA;
}

export function saveFormData(data: FormData) {
  sessionStorage.setItem(STORAGE_KEYS.formData, JSON.stringify(data));
}

export function loadStoredFormStep(): number {
  const step = sessionStorage.getItem(STORAGE_KEYS.formStep);
  const parsed = step ? Number(step) : 1;
  return parsed >= 1 && parsed <= 3 ? parsed : 1;
}

export function saveFormStep(step: number) {
  sessionStorage.setItem(STORAGE_KEYS.formStep, String(step));
}
