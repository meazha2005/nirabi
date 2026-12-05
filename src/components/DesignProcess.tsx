const PHASES = [
  {
    step: "01",
    phase: "Site Visit & Initial Discussion",
    summary:
      "We begin by visiting your property, understanding your requirements, taking accurate site measurements, and discussing your design preferences, lifestyle, and project expectations.",
    deliverable: "Site Measurements & Initial Requirement Assessment",
  },
  {
    step: "02",
    phase: "Basic Layout & Rough Quotation",
    summary:
      "Based on the site measurements and your requirements, we prepare a basic furniture layout to establish the space planning. Using this preliminary scope, we provide an approximate quotation to help you understand the initial project budget.",
    deliverable: "Basic Layout Plan & Preliminary Cost Estimate",
  },
  {
    step: "03",
    phase: "3D Visualization & Design Finalization",
    summary:
      "We transform the approved layout into detailed 3D visualizations. Explore your interiors through realistic renders, experience colour combinations, finishes, lighting, and furniture designs, and finalize every detail before execution begins.",
    deliverable: "Photorealistic 3D Views & Finalized Design Concepts",
  },
  {
    step: "04",
    phase: "Material Selection & Final Quotation",
    summary:
      "Once the 3D designs are finalized, we prepare a detailed quotation based on the approved design and scope of work. We then guide you through selecting laminates, plywood, hardware, finishes, countertops, and other materials that suit your design and budget.",
    deliverable: "Detailed Final Quotation & Approved Material Specifications",
  },
  {
    step: "05",
    phase: "Factory Production & Execution",
    summary:
      "With the designs and materials approved, we move into factory production. Our team processes custom furniture, modular units, wardrobes, and other specified interior components with careful attention to measurements, finishing, and quality standards.",
    deliverable: "Customized Furniture Production & Pre-Installation Quality Checks",
  },
  {
    step: "06",
    phase: "On-Site Execution, Quality Check & Handover",
    summary:
      "Our team brings everything together through systematic on-site installation and execution. We coordinate the finishing works, inspect every detail, conduct quality checks, and complete a thorough deep cleaning before handing over your beautifully finished space.",
    deliverable: "Completed Interiors, Final Quality Inspection & Clean Handover",
  },
];

export default function DesignProcess() {
  return (
    <section className="relative border-b border-white/10 bg-[#0A0A09] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-gold font-semibold">
              How We Work
            </span>
            <h2 className="mt-2 font-display text-3xl text-ivory sm:text-4xl">
              Our 6-Step Design &amp; Execution Process
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-ivory/70">
            From the first site visit to the final handover, we make your interior journey simple, transparent, and seamless.
          </p>
        </div>

        {/* 6-Phase Grid */}
        <div className="mt-8 grid grid-cols-1 gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {PHASES.map((p) => (
            <div
              key={p.step}
              className="group flex flex-col justify-between bg-[#0C0C0B] p-8 transition-colors hover:bg-[#121211]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-gold">STEP {p.step}</span>
                  <span className="font-mono text-[10px] uppercase text-ivory/50">0{p.step} of 06</span>
                </div>
                <h3 className="mt-4 font-display text-xl text-ivory transition-colors group-hover:text-gold">
                  {p.phase}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-ivory/70">
                  {p.summary}
                </p>
              </div>

              <div className="mt-8 border-t border-white/10 pt-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-ivory/50 block">What You Get</span>
                <span className="text-xs font-medium text-gold mt-0.5 block">{p.deliverable}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
