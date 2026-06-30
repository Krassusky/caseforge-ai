import { Link } from 'react-router-dom';
import { Header, Footer } from '../components/Layout';

export default function Landing() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-sm text-text-secondary">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            AI-Powered Consulting Tool
          </div>

          <h1 className="display mb-6 text-text-primary">
            Transform client data into executive-ready AI business cases — in minutes.
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-xl text-text-secondary">
            Built for AI transformation consultants.
          </p>

          <Link
            to="/generate"
            className="group inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:bg-primary-hover hover:shadow-primary/40"
          >
            Generate a Business Case
            <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
          </Link>

          <div className="mt-20 grid gap-6 sm:grid-cols-3">
            {[
              {
                title: 'Structured Input',
                desc: 'Capture client context, pain points, and solution parameters in a guided 3-step form.',
              },
              {
                title: 'McKinsey-Style Output',
                desc: 'Executive summary, financial models, risk matrix, and change management — all in one deliverable.',
              },
              {
                title: 'Interview-Ready',
                desc: 'Download polished PDF reports to showcase your AI consulting expertise.',
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-border bg-surface p-6 text-left shadow-lg"
              >
                <h3 className="mb-2 font-semibold text-text-primary">{feature.title}</h3>
                <p className="text-sm text-text-secondary">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
