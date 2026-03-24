import { type ReactNode } from 'react';
import TopBar from '@/components/common/TopBar';

interface TermsDetailLayoutProps {
  title: string;
  onBack?: () => void;
  backgroundClassName?: string;
  cardClassName?: string;
  headerContent?: ReactNode;
  bodyContent: ReactNode;
  footerContent?: ReactNode;
}

const TermsDetailLayout = ({
  title,
  onBack,
  backgroundClassName = 'bg-white',
  cardClassName,
  headerContent,
  bodyContent,
  footerContent,
}: TermsDetailLayoutProps) => {
  return (
    <div className={`min-h-screen ${backgroundClassName} pb-10`}>
      <TopBar
        title={title}
        centerTitle
        leftSlot={
          <button
            type="button"
            onClick={onBack}
            aria-label="뒤로 가기"
            className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5"
          >
            <span className="text-3xl leading-none text-[var(--yd-text)]">{'‹'}</span>
          </button>
        }
      />

      <main className="mx-auto mt-4 max-w-[520px] px-5">
        <section
          className={
            cardClassName ??
            'rounded-[28px] border border-[rgba(63,44,28,0.12)] bg-white px-5 py-6 shadow-[0_16px_40px_rgba(121,93,36,0.08)]'
          }
        >
          {headerContent}
          {bodyContent}
          {footerContent}
        </section>
      </main>
    </div>
  );
};

export default TermsDetailLayout;
