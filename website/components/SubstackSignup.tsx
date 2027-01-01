import { SUBSTACK_EMBED_ENABLED, SUBSTACK_EMBED_URL } from '@/lib/substack'

interface SubstackSignupProps {
  className?: string
  variant?: 'default' | 'compact'
}

/**
 * Substack email signup: live iframe when enabled, otherwise a preview placeholder.
 */
export default function SubstackSignup({ className = '', variant = 'default' }: SubstackSignupProps) {
  const isCompact = variant === 'compact'

  return (
    <section
      className={`${isCompact ? 'py-10' : 'border-t border-smoke bg-white py-16 sm:py-20'} ${className}`}
      aria-labelledby={isCompact ? undefined : 'substack-signup-heading'}
    >
      <div className={`mx-auto px-6 lg:px-8 ${isCompact ? 'max-w-[65ch]' : 'max-w-2xl text-center'}`}>
        <h2
          id="substack-signup-heading"
          className={`font-manrope font-bold text-phantom ${isCompact ? 'text-2xl mb-2' : 'text-3xl sm:text-4xl'}`}
        >
          Get the next one by email
        </h2>
        <p className={`font-manrope text-graphite ${isCompact ? 'text-base mb-6' : 'mt-4 text-lg'}`}>
          A short video about once a month. What I tried, where AI helped, and where it didn&apos;t.
        </p>

        {SUBSTACK_EMBED_ENABLED ? (
          <div
            className={`mt-8 flex justify-center ${isCompact ? '' : 'px-0'}`}
            data-testid="substack-signup-embed"
          >
            <iframe
              src={SUBSTACK_EMBED_URL}
              title="Subscribe on Substack"
              className="w-full max-w-[480px] rounded-lg border border-smoke bg-white"
              height={isCompact ? 180 : 220}
              style={{ border: '1px solid #e5e5e5', background: 'white', minHeight: isCompact ? 180 : 220 }}
              referrerPolicy="strict-origin-when-cross-origin"
              loading="lazy"
              data-testid="substack-signup-iframe"
            />
          </div>
        ) : (
          <div
            className={`mt-8 rounded-xl border-2 border-dashed border-primary-300 bg-primary-50/40 p-6 ${isCompact ? 'text-left' : 'text-center'}`}
            data-testid="substack-signup-placeholder"
          >
            <p className="font-manrope text-sm font-semibold uppercase tracking-wide text-primary-700">
              Preview placeholder
            </p>
            <p className="mt-2 font-manrope text-sm text-graphite">
              Substack embed will load here after the publication is created and{' '}
              <code className="rounded bg-white px-1 text-xs">SUBSTACK_EMBED_ENABLED</code> is turned on
              in <code className="rounded bg-white px-1 text-xs">lib/substack.ts</code>.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}