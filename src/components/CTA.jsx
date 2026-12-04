import { ArrowRight } from "lucide-react";

export default function CTA({ onContact }) {
  return (
    <section className="relative overflow-hidden rounded-t-[2.5rem] bg-gradient-to-br from-brand-900 via-brand-700 to-brand-600 px-4 py-16 text-center text-white sm:px-6">
      <div className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-brand-400/20 blur-3xl" />
      <div className="relative mx-auto max-w-3xl">
        <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          Ready to Maximize Your HR Technology Investment?
        </h2>
        <p className="mt-3 text-brand-100">
          Let's discuss your implementation, integration or managed services requirements.
        </p>
        <button onClick={onContact} className="btn-primary mt-8">
          Talk to an HR Technology Expert <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
