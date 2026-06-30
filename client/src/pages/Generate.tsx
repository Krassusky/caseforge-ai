import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header, Footer } from '../components/Layout';
import ProgressBar from '../components/ProgressBar';
import FormStep, { Field, inputClassName, selectClassName, textareaClassName } from '../components/FormStep';
import { useAppContext } from '../context/AppContext';
import {
  ANNUAL_COSTS,
  COMPANY_SIZES,
  INDUSTRIES,
  REVENUE_RANGES,
  SOLUTION_TYPES,
  STAKEHOLDERS,
  STRATEGIC_OBJECTIVES,
  TIMELINES,
  loadStoredFormData,
  loadStoredFormStep,
  saveFormData,
  saveFormStep,
  type FormData,
} from '../types';
import { STORAGE_KEYS } from '../types';

const STEP_LABELS = ['Client Context', 'Problem & Opportunity', 'AI Solution'];

type FormErrors = Partial<Record<keyof FormData, string>>;

function validateStep(step: number, data: FormData): FormErrors {
  const errors: FormErrors = {};

  if (step === 1) {
    if (!data.companyName.trim()) errors.companyName = 'Company name is required';
    if (!data.industry) errors.industry = 'Industry is required';
    if (!data.companySize) errors.companySize = 'Company size is required';
    if (!data.annualRevenue) errors.annualRevenue = 'Revenue range is required';
    if (!data.geography.trim()) errors.geography = 'Geography is required';
  }

  if (step === 2) {
    if (!data.primaryPainPoint.trim()) errors.primaryPainPoint = 'Primary pain point is required';
    if (data.primaryPainPoint.trim().length < 20)
      errors.primaryPainPoint = 'Please provide more detail (at least 20 characters)';
    if (!data.currentProcess.trim()) errors.currentProcess = 'Current process description is required';
    if (!data.annualCost) errors.annualCost = 'Estimated annual cost is required';
  }

  if (step === 3) {
    if (data.solutionTypes.length === 0)
      errors.solutionTypes = 'Select at least one solution type';
    if (!data.implementationTimeline) errors.implementationTimeline = 'Timeline is required';
    if (data.stakeholders.length === 0)
      errors.stakeholders = 'Select at least one stakeholder';
    if (data.strategicObjectives.length === 0)
      errors.strategicObjectives = 'Select at least one strategic objective';
  }

  return errors;
}

function toggleArrayItem<T>(arr: T[], item: T): T[] {
  return arr.includes(item) ? arr.filter((i) => i !== item) : [...arr, item];
}

export default function Generate() {
  const navigate = useNavigate();
  const { formData, setFormData } = useAppContext();
  const [step, setStep] = useState(loadStoredFormStep);
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    const saved = loadStoredFormData();
    setFormData(saved);
    setStep(loadStoredFormStep());
  }, [setFormData]);

  useEffect(() => {
    saveFormData(formData);
  }, [formData]);

  useEffect(() => {
    saveFormStep(step);
  }, [step]);

  const updateField = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setFormData((prev: FormData) => {
      const next = { ...prev, [key]: value };
      saveFormData(next);
      return next;
    });
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleNext = () => {
    const stepErrors = validateStep(step, formData);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setStep((s) => {
      const next = s + 1;
      saveFormStep(next);
      return next;
    });
  };

  const handleBack = () => {
    setErrors({});
    setStep((s) => {
      const next = s - 1;
      saveFormStep(next);
      return next;
    });
  };

  const handleSubmit = () => {
    const stepErrors = validateStep(3, formData);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    sessionStorage.setItem(STORAGE_KEYS.formData, JSON.stringify(formData));
    sessionStorage.setItem(STORAGE_KEYS.clientName, formData.companyName);
    saveFormStep(3);
    navigate('/loading');
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12">
        <ProgressBar currentStep={step} totalSteps={3} labels={STEP_LABELS} />

        <div className="rounded-2xl border border-border bg-surface p-8 shadow-xl">
          {step === 1 && (
            <FormStep
              title="Client Context"
              description="Tell us about the client organization and market context."
            >
              <Field label="Company Name" required error={errors.companyName}>
                <input
                  type="text"
                  className={inputClassName}
                  placeholder="e.g. Acme Logistics Corp"
                  value={formData.companyName}
                  onChange={(e) => updateField('companyName', e.target.value)}
                />
              </Field>

              <Field label="Industry" required error={errors.industry}>
                <select
                  className={selectClassName}
                  value={formData.industry}
                  onChange={(e) => updateField('industry', e.target.value)}
                >
                  <option value="">Select industry</option>
                  {INDUSTRIES.map((ind) => (
                    <option key={ind} value={ind}>
                      {ind}
                    </option>
                  ))}
                </select>
              </Field>

              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Company Size" required error={errors.companySize}>
                  <select
                    className={selectClassName}
                    value={formData.companySize}
                    onChange={(e) => updateField('companySize', e.target.value)}
                  >
                    <option value="">Select size</option>
                    {COMPANY_SIZES.map((size) => (
                      <option key={size} value={size}>
                        {size} employees
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Annual Revenue Range" required error={errors.annualRevenue}>
                  <select
                    className={selectClassName}
                    value={formData.annualRevenue}
                    onChange={(e) => updateField('annualRevenue', e.target.value)}
                  >
                    <option value="">Select range</option>
                    {REVENUE_RANGES.map((rev) => (
                      <option key={rev} value={rev}>
                        {rev}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <Field label="Geography" required error={errors.geography}>
                <input
                  type="text"
                  className={inputClassName}
                  placeholder="e.g. Mexico, Latin America"
                  value={formData.geography}
                  onChange={(e) => updateField('geography', e.target.value)}
                />
              </Field>
            </FormStep>
          )}

          {step === 2 && (
            <FormStep
              title="Problem & Opportunity"
              description="Describe the business challenge and its quantified impact."
            >
              <Field label="Primary Pain Point" required error={errors.primaryPainPoint}>
                <textarea
                  className={textareaClassName}
                  placeholder="e.g. Manual invoice processing taking 3 FTEs and causing 15% error rate"
                  value={formData.primaryPainPoint}
                  onChange={(e) => updateField('primaryPainPoint', e.target.value)}
                />
              </Field>

              <Field label="Current Process Description" required error={errors.currentProcess}>
                <textarea
                  className={textareaClassName}
                  placeholder="Describe the end-to-end workflow today..."
                  value={formData.currentProcess}
                  onChange={(e) => updateField('currentProcess', e.target.value)}
                />
              </Field>

              <Field label="What has already been tried?">
                <textarea
                  className={textareaClassName}
                  placeholder="Optional — prior initiatives, tools, or pilots..."
                  value={formData.alreadyTried}
                  onChange={(e) => updateField('alreadyTried', e.target.value)}
                />
              </Field>

              <Field label="Estimated Annual Cost of the Problem" required error={errors.annualCost}>
                <select
                  className={selectClassName}
                  value={formData.annualCost}
                  onChange={(e) => updateField('annualCost', e.target.value)}
                >
                  <option value="">Select cost range</option>
                  {ANNUAL_COSTS.map((cost) => (
                    <option key={cost} value={cost}>
                      {cost}
                    </option>
                  ))}
                </select>
              </Field>
            </FormStep>
          )}

          {step === 3 && (
            <FormStep
              title="AI Solution Parameters"
              description="Define the proposed AI approach and stakeholder alignment."
            >
              <Field label="Proposed AI Solution Type" required error={errors.solutionTypes}>
                <div className="grid gap-3 sm:grid-cols-2">
                  {SOLUTION_TYPES.map((type) => (
                    <label
                      key={type}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 transition-colors ${
                        formData.solutionTypes.includes(type)
                          ? 'border-primary bg-primary/10'
                          : 'border-border bg-background hover:border-primary/50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                        checked={formData.solutionTypes.includes(type)}
                        onChange={() =>
                          updateField('solutionTypes', toggleArrayItem(formData.solutionTypes, type))
                        }
                      />
                      <span className="text-sm text-text-primary">{type}</span>
                    </label>
                  ))}
                </div>
              </Field>

              <Field label="Expected Implementation Timeline" required error={errors.implementationTimeline}>
                <select
                  className={selectClassName}
                  value={formData.implementationTimeline}
                  onChange={(e) => updateField('implementationTimeline', e.target.value)}
                >
                  <option value="">Select timeline</option>
                  {TIMELINES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Risk Tolerance">
                <div className="space-y-3">
                  <input
                    type="range"
                    min={0}
                    max={2}
                    step={1}
                    value={['Low', 'Medium', 'High'].indexOf(formData.riskTolerance)}
                    onChange={(e) => {
                      const levels = ['Low', 'Medium', 'High'] as const;
                      updateField('riskTolerance', levels[Number(e.target.value)]);
                    }}
                    className="w-full accent-primary"
                  />
                  <div className="flex justify-between text-sm">
                    {(['Low', 'Medium', 'High'] as const).map((level) => (
                      <span
                        key={level}
                        className={
                          formData.riskTolerance === level
                            ? 'font-semibold text-primary'
                            : 'text-text-secondary'
                        }
                      >
                        {level}
                      </span>
                    ))}
                  </div>
                </div>
              </Field>

              <Field label="Key Stakeholders to Address" required error={errors.stakeholders}>
                <div className="flex flex-wrap gap-2">
                  {STAKEHOLDERS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() =>
                        updateField('stakeholders', toggleArrayItem(formData.stakeholders, s))
                      }
                      className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                        formData.stakeholders.includes(s)
                          ? 'border-primary bg-primary text-white'
                          : 'border-border bg-background text-text-secondary hover:border-primary/50'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </Field>

              <Field label="Strategic Objectives to Connect" required error={errors.strategicObjectives}>
                <div className="flex flex-wrap gap-2">
                  {STRATEGIC_OBJECTIVES.map((obj) => (
                    <button
                      key={obj}
                      type="button"
                      onClick={() =>
                        updateField(
                          'strategicObjectives',
                          toggleArrayItem(formData.strategicObjectives, obj),
                        )
                      }
                      className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                        formData.strategicObjectives.includes(obj)
                          ? 'border-accent bg-accent/20 text-accent'
                          : 'border-border bg-background text-text-secondary hover:border-accent/50'
                      }`}
                    >
                      {obj}
                    </button>
                  ))}
                </div>
              </Field>
            </FormStep>
          )}

          <div className="mt-10 flex gap-4">
            {step > 1 && (
              <button
                type="button"
                onClick={handleBack}
                className="flex-1 rounded-lg border border-border bg-background px-6 py-3 font-medium text-text-primary transition-colors hover:bg-surface"
              >
                Back
              </button>
            )}
            {step < 3 ? (
              <button
                type="button"
                onClick={handleNext}
                className="flex-1 rounded-lg bg-primary px-6 py-3 font-medium text-white transition-colors hover:bg-primary-hover"
              >
                Continue
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="glow-button flex-1 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition-all hover:bg-primary-hover"
              >
                Generate Business Case
              </button>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
