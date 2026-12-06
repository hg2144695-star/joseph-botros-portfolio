import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Award } from 'lucide-react';
import type { CertificateCategory, CertificateDto } from '../../types/portfolio';

interface CertificatesSectionProps {
  certificates: CertificateDto[];
}

const FILTER_TABS: Array<{ id: CertificateCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'data', label: 'Python and data' },
  { id: 'ai', label: 'AI and ML' },
];

export const CertificatesSection: React.FC<CertificatesSectionProps> = ({
  certificates,
}) => {
  const [filter, setFilter] = useState<CertificateCategory>('all');

  const visibleCerts = useMemo(() => {
    if (filter === 'all') return certificates;
    return certificates.filter((c) => c.category === filter);
  }, [certificates, filter]);

  return (
    <section
      id="certificates"
      className="py-16 sm:py-24"
      aria-labelledby="certificates-heading"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-xs font-semibold tracking-wider text-[var(--wh-accent)] uppercase">
              Credentials
            </p>
            <h2
              id="certificates-heading"
              className="font-display text-3xl font-extrabold tracking-tight text-[var(--wh-dark)] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Certificates
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[var(--wh-dark-12)] bg-[#f3efe9] p-1.5"
            role="tablist"
            aria-label="Certificate categories"
          >
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  filter === tab.id
                    ? 'bg-[var(--wh-dark)] text-[var(--wh-cream)]'
                    : 'text-[var(--wh-dark-50)] hover:text-[var(--wh-dark)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Crisp bordered cream cards modeled on Whdan .framer-1u44cz3 cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCerts.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.38, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
              className="wh-cream-card flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Award className="h-5 w-5 text-[var(--wh-accent)]" aria-hidden="true" />
                  <span className="text-xs font-medium text-[var(--wh-dark-50)]">
                    {cert.issuer}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-[var(--wh-dark)]">
                  {cert.title}
                </h3>
              </div>

              <div className="mt-6 border-t border-[var(--wh-dark-06)] pt-4">
                {cert.url ? (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--wh-dark)] hover:text-[var(--wh-accent)]"
                  >
                    <span>View certificate</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-xs text-[var(--wh-dark-50)]">
                    Completed program
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
