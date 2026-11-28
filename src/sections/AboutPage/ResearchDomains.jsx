import { RevealSection } from '../../components/RevealSection';
import { HandDrawnUnderline } from '../../components/decorations/Decorations';
import {
  IconComputing,
  IconWebIntelligence,
  IconSustainable,
  IconLearn,
} from '../../components/icons/Icons';

const domainIcons = {
  computing: IconComputing,
  data: IconWebIntelligence,
  sustainable: IconSustainable,
  creative: IconLearn,
};

function DomainIcon({ type }) {
  const Icon = domainIcons[type];
  return <Icon />;
}

const domains = [
  { id: '01', title: 'Computing & Engineering', icon: 'computing', description: 'Exploring intelligent systems, software, electronics, computing infrastructure and physical technologies.' },
  { id: '02', title: 'Data & Automation', icon: 'data', description: 'Discovering, extracting and organising information while experimenting with smarter, automated workflows.' },
  { id: '03', title: 'Energy & Sustainable Systems', icon: 'sustainable', description: 'Exploring alternative energy, water harvesting, resource recovery and practical approaches to sustainable living.' },
  { id: '04', title: 'Creative & Interdisciplinary', icon: 'creative', description: 'Combining ideas, science, materials and technologies from different disciplines to explore unusual possibilities.' },
];

export default function ResearchDomains() {
  return (
    <RevealSection>
      <section id="research-domains" aria-labelledby="research-domains-heading" className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-20 border-t border-[#E4E7EB]">

        {/* Header */}
        <div className="mb-8 sm:mb-10 max-w-2xl">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-px bg-[#2684FF]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9099A6]">
              Research Domains
            </span>
          </div>
          <h2 id="research-domains-heading" className="text-[1.55rem] sm:text-[1.9rem] font-bold text-[#1E2432] tracking-tight leading-snug">
            What we&apos;re{' '}
            <span className="relative inline-block font-sketch text-[#2684FF] text-[1.1em] leading-none">
              curious about.
              <span className="block absolute left-0 right-0 -bottom-1">
                <HandDrawnUnderline className="w-full h-2.5" />
              </span>
            </span>
          </h2>
          <p className="mt-4 text-[1rem] sm:text-[1.0625rem] text-[#5A6270] leading-[1.8]">
            Our curiosity isn&apos;t limited to a single discipline. We explore wherever ideas lead us.
          </p>
        </div>

        {/* Domain cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {domains.map((domain) => (
            <article
              key={domain.id}
              className="group relative flex h-full flex-col bg-white border border-[#E8ECF0] rounded-2xl p-6 hover:border-[#2684FF]/50 hover:shadow-lg transition-all duration-300"
            >
              {/* Domain number */}
              <span
                className="absolute top-5 right-5 font-sketch text-3xl font-bold text-[#EDF0F4] group-hover:text-[#2684FF]/15 transition-colors select-none"
                aria-hidden="true"
              >
                {domain.id}
              </span>

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-[#EDF5FF] flex items-center justify-center mb-5 group-hover:bg-[#2684FF]/10 transition-colors duration-300">
                <DomainIcon type={domain.icon} />
              </div>

              <h3 className="text-[1rem] font-semibold text-[#1E2432] mb-2 pr-6">{domain.title}</h3>
              <p className="text-[0.9375rem] text-[#5A6270] leading-[1.8]">{domain.description}</p>
            </article>
          ))}
        </div>

        {/* Footer note */}
        <p className="mt-7 font-sketch text-[#2684FF] text-xl font-bold opacity-70">
          Not boundaries, just starting points.
        </p>

      </section>
    </RevealSection>
  );
}
