import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FinancialTable from '../components/FinancialTable';
import RiskBadge from '../components/RiskBadge';
import { useAppContext } from '../context/AppContext';
import { STORAGE_KEYS } from '../types';

const SECTIONS = [
  { id: 'executive-summary', number: '01', title: 'Executive Summary' },
  { id: 'problem-statement', number: '02', title: 'Problem Statement & Quantified Impact' },
  { id: 'proposed-solution', number: '03', title: 'Proposed AI Solution' },
  { id: 'financial-model', number: '04', title: 'Financial Model' },
  { id: 'value-engineering', number: '05', title: 'Value Engineering Breakdown' },
  { id: 'risk-assessment', number: '06', title: 'Risk Assessment Matrix' },
  { id: 'change-management', number: '07', title: 'Change Management' },
  { id: 'next-steps', number: '08', title: 'Recommended Next Steps' },
  { id: 'strategic-fit', number: '09', title: 'Strategic Fit Summary' },
];

export default function Result() {
  const navigate = useNavigate();
  const { businessCase, setBusinessCase, resetAll } = useAppContext();
  const [activeSection, setActiveSection] = useState(SECTIONS[0].id);
  const clientName = sessionStorage.getItem(STORAGE_KEYS.clientName) || 'Client';

  useEffect(() => {
    if (!businessCase) {
      const stored = sessionStorage.getItem(STORAGE_KEYS.businessCase);
      if (stored) {
        setBusinessCase(JSON.parse(stored));
      }
    }
  }, [businessCase, setBusinessCase]);
  const generatedDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  useEffect(() => {
    const stored = sessionStorage.getItem(STORAGE_KEYS.businessCase);
    if (!businessCase && !stored) {
      navigate('/generate');
    }
  }, [businessCase, navigate]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 },
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [businessCase]);

  const data = businessCase;

  if (!data) return null;

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePrint = () => {
    window.print();
  };

  const handleNewCase = () => {
    resetAll();
    sessionStorage.removeItem(STORAGE_KEYS.formData);
    sessionStorage.removeItem(STORAGE_KEYS.businessCase);
    sessionStorage.removeItem(STORAGE_KEYS.clientName);
    navigate('/generate');
  };

  return (
    <div className="min-h-screen bg-background print:bg-white">
      {/* Action bar — hidden on print */}
      <div className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm print:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">
              CF
            </div>
            <span className="font-semibold text-text-primary">CaseForge AI</span>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handlePrint}
              className="rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-medium text-text-primary transition-colors hover:bg-border"
            >
              Download as PDF
            </button>
            <button
              onClick={handleNewCase}
              className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
            >
              Generate New Case
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl gap-8 px-6 py-10 print:max-w-none print:px-0 print:py-0">
        {/* Sidebar navigation — hidden on print */}
        <aside className="hidden w-56 shrink-0 lg:block print:hidden">
          <nav className="sticky top-24 space-y-1">
            <p className="label mb-4 text-text-secondary">Contents</p>
            {SECTIONS.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollTo(section.id)}
                className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                  activeSection === section.id
                    ? 'bg-primary/10 font-medium text-primary'
                    : 'text-text-secondary hover:bg-surface hover:text-text-primary'
                }`}
              >
                <span className="mr-2 text-xs opacity-60">{section.number}</span>
                {section.title}
              </button>
            ))}
          </nav>
        </aside>

        {/* Document */}
        <article className="min-w-0 flex-1 print:text-black">
          {/* Document header */}
          <header className="mb-10 rounded-2xl border border-border bg-surface p-8 shadow-lg print:rounded-none print:border-0 print:shadow-none">
            <p className="label mb-2 text-text-secondary print:text-gray-500">
              Confidential — Prepared by CaseForge AI
            </p>
            <h1 className="display mb-2 text-text-primary print:text-black">
              AI Transformation Business Case
            </h1>
            <div className="flex flex-wrap gap-6 text-sm text-text-secondary print:text-gray-600">
              <span>
                <strong className="text-text-primary print:text-black">Client:</strong> {clientName}
              </span>
              <span>
                <strong className="text-text-primary print:text-black">Date:</strong> {generatedDate}
              </span>
            </div>
            <hr className="my-6 border-border print:border-gray-300" />
          </header>

          {/* Section 1 */}
          <section id="executive-summary" className="doc-section">
            <SectionHeader number="01" title="Executive Summary" />
            <div className="prose-content">
              {data.executiveSummary.split('\n\n').map((para: string, i: number) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          {/* Section 2 */}
          <section id="problem-statement" className="doc-section">
            <SectionHeader number="02" title="Problem Statement & Quantified Impact" />
            <div className="prose-content">
              {data.problemStatement.split('\n\n').map((para: string, i: number) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          {/* Section 3 */}
          <section id="proposed-solution" className="doc-section">
            <SectionHeader number="03" title="Proposed AI Solution" />
            <div className="prose-content">
              {data.proposedSolution.split('\n\n').map((para: string, i: number) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          {/* Section 4 */}
          <section id="financial-model" className="doc-section">
            <SectionHeader number="04" title="Financial Model" />
            <p className="mb-6 text-text-secondary print:text-gray-600">
              Investment estimates and ROI projections across three scenarios.
            </p>
            <FinancialTable scenarios={data.financialModel.scenarios} />
          </section>

          {/* Section 5 */}
          <section id="value-engineering" className="doc-section">
            <SectionHeader number="05" title="Value Engineering Breakdown" />
            <ul className="space-y-4">
              {data.valueEngineering.map((item: string, i: number) => (
                <li
                  key={i}
                  className="flex gap-4 rounded-xl border border-border bg-surface/50 p-5 print:border-gray-200"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/20 text-sm font-bold text-accent print:bg-green-100 print:text-green-800">
                    {i + 1}
                  </span>
                  <p className="text-text-primary print:text-black">{item}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* Section 6 */}
          <section id="risk-assessment" className="doc-section">
            <SectionHeader number="06" title="Risk Assessment Matrix" />
            <div className="space-y-4">
              {data.riskMatrix.map((risk: { risk: string; likelihood: 'High' | 'Medium' | 'Low'; impact: 'High' | 'Medium' | 'Low'; mitigation: string }, i: number) => (
                <div
                  key={i}
                  className="rounded-xl border border-border bg-surface/50 p-6 print:border-gray-200"
                >
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    <h4 className="font-semibold text-text-primary print:text-black">{risk.risk}</h4>
                    <RiskBadge value={risk.likelihood} type="likelihood" />
                    <RiskBadge value={risk.impact} type="impact" />
                  </div>
                  <p className="text-sm text-text-secondary print:text-gray-600">
                    <strong className="text-text-primary print:text-black">Mitigation:</strong>{' '}
                    {risk.mitigation}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 7 */}
          <section id="change-management" className="doc-section">
            <SectionHeader number="07" title="Change Management Considerations" />
            <div className="prose-content">
              {data.changeManagement.split('\n\n').map((para: string, i: number) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          {/* Section 8 */}
          <section id="next-steps" className="doc-section">
            <SectionHeader number="08" title="Recommended Next Steps" />
            <ol className="space-y-3">
              {data.nextSteps.map((step: string, i: number) => (
                <li
                  key={i}
                  className="flex gap-4 rounded-xl border border-primary/20 bg-primary/5 p-5 print:border-blue-200 print:bg-blue-50"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <p className="text-text-primary print:text-black">{step}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Section 9 */}
          <section id="strategic-fit" className="doc-section">
            <SectionHeader number="09" title="Strategic Fit Summary" />
            <div className="prose-content">
              {data.strategicFit.split('\n\n').map((para: string, i: number) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          <footer className="mt-12 border-t border-border pt-8 text-center text-sm text-text-secondary print:border-gray-300 print:text-gray-500">
            <p>Confidential — Prepared by CaseForge AI</p>
            <p className="mt-1">
              Built by Guilherme Menegatti — AI Transformation Consultant
            </p>
          </footer>
        </article>
      </div>
    </div>
  );
}

function SectionHeader({ number, title }: { number: string; title: string }) {
  return (
    <div className="mb-6">
      <span className="label text-primary print:text-blue-700">Section {number}</span>
      <h2 className="heading mt-1 text-text-primary print:text-black">{title}</h2>
      <hr className="mt-4 border-border print:border-gray-300" />
    </div>
  );
}
