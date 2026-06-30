import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { generateBusinessCase } from '../api';
import { useAppContext } from '../context/AppContext';
import { STORAGE_KEYS, loadStoredFormData, type FormData } from '../types';

const LOADING_STEPS = [
  'Analyzing business context...',
  'Calculating ROI scenarios...',
  'Mapping change management risks...',
  'Structuring executive narrative...',
  'Finalizing recommendations...',
];

export default function Loading() {
  const navigate = useNavigate();
  const { setBusinessCase, setFormData } = useAppContext();
  const [completedSteps, setCompletedSteps] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem(STORAGE_KEYS.formData);
    if (!stored) {
      navigate('/generate');
      return;
    }

    const formData: FormData = JSON.parse(stored);
    setFormData(formData);

    let stepIndex = 0;
    const stepInterval = setInterval(() => {
      stepIndex += 1;
      setCompletedSteps(stepIndex);
      if (stepIndex >= LOADING_STEPS.length) {
        clearInterval(stepInterval);
      }
    }, 400);

    const generate = async () => {
      try {
        const result = await generateBusinessCase(formData);
        sessionStorage.setItem(STORAGE_KEYS.businessCase, JSON.stringify(result));
        setBusinessCase(result);

        await new Promise((resolve) =>
          setTimeout(resolve, Math.max(2000, LOADING_STEPS.length * 400)),
        );

        navigate('/result');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Something went wrong');
        clearInterval(stepInterval);
      }
    };

    generate();

    return () => clearInterval(stepInterval);
  }, [navigate, setBusinessCase, setFormData]);

  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6">
        <div className="max-w-md rounded-2xl border border-danger/30 bg-surface p-8 text-center">
          <div className="mb-4 text-4xl">⚠️</div>
          <h2 className="mb-2 text-xl font-semibold text-text-primary">Generation Failed</h2>
          <p className="mb-6 text-text-secondary">{error}</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              onClick={() => {
                const saved = loadStoredFormData();
                setFormData(saved);
                navigate('/generate');
              }}
              className="rounded-lg border border-border bg-background px-6 py-3 font-medium text-text-primary transition-colors hover:bg-surface"
            >
              Back to Form
            </button>
            <button
              onClick={() => {
                setError(null);
                setCompletedSteps(0);
                window.location.reload();
              }}
              className="rounded-lg bg-primary px-6 py-3 font-medium text-white hover:bg-primary-hover"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6">
      <div className="w-full max-w-lg">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/20">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          </div>
          <h1 className="text-2xl font-semibold text-text-primary">Generating Your Business Case</h1>
          <p className="mt-2 text-text-secondary">CaseForge AI is crafting your executive deliverable...</p>
        </div>

        <div className="space-y-4">
          {LOADING_STEPS.map((step, index) => {
            const isComplete = index < completedSteps;
            const isActive = index === completedSteps;

            return (
              <div
                key={step}
                className={`flex items-center gap-4 rounded-xl border px-5 py-4 transition-all duration-300 ${
                  isComplete
                    ? 'border-accent/30 bg-accent/5'
                    : isActive
                      ? 'border-primary/50 bg-primary/5'
                      : 'border-border bg-surface/50 opacity-50'
                }`}
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                    isComplete
                      ? 'bg-accent text-white'
                      : isActive
                        ? 'bg-primary/20 text-primary'
                        : 'bg-border text-text-secondary'
                  }`}
                >
                  {isComplete ? (
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : isActive ? (
                    <div className="h-3 w-3 animate-pulse rounded-full bg-primary" />
                  ) : (
                    <span className="text-xs">{index + 1}</span>
                  )}
                </div>
                <span
                  className={`text-sm ${
                    isComplete ? 'text-accent' : isActive ? 'text-text-primary' : 'text-text-secondary'
                  }`}
                >
                  {step}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
