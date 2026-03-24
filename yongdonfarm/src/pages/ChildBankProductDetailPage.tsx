import { useEffect, useState } from 'react';
import { Navigate, useLocation, useParams } from 'react-router-dom';
import ChildBankProductSignupPage from '@/pages/ChildBankProductSignupPage';
import TopBar from '@/components/common/TopBar';
import PrimaryButton from '@/components/common/PrimaryButton';
import {
  getBankProductById,
  getBankProductTermsAgreed,
} from '@/constants/bankProductDetails';

interface ChildBankProductDetailPageProps {
  onBack?: () => void;
  onTermsClick?: (productId: string) => void;
}

const ChildBankProductDetailPage = ({ onBack, onTermsClick }: ChildBankProductDetailPageProps) => {
  const { productId } = useParams();
  const location = useLocation();
  const product = productId ? getBankProductById(productId) : undefined;
  const [isSignupModalOpen, setIsSignupModalOpen] = useState(false);
  const [isTermsAgreed, setIsTermsAgreed] = useState(() =>
    productId ? getBankProductTermsAgreed(productId) : false
  );

  useEffect(() => {
    if (!productId) return;
    setIsTermsAgreed(getBankProductTermsAgreed(productId));
  }, [location.key, productId]);

  if (!product) {
    return <Navigate to="/child/bank-products" replace />;
  }

  return (
    <div className="min-h-screen bg-[#fffdfa] pb-10">
      <TopBar
        title={product.category === 'deposit' ? '적금' : '예금'}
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

      <main className="mx-auto mt-4 max-w-[520px]">
        <section className="bg-[linear-gradient(180deg,#fff0a8_0%,#fff9e4_100%)] px-6 py-6">
          <p className="text-[1.55rem] font-black leading-[1.45] tracking-[-0.03em] text-[var(--yd-text-soft)]">
            {product.headline}
          </p>

          <div className="mt-5 flex items-start justify-between gap-3">
            <h2 className="text-[2rem] font-black tracking-[-0.05em] text-[var(--yd-text)]">
              {product.productTitle}
            </h2>

            <img src={product.heroImageUrl} alt="" className="h-44 w-44 object-contain" />
          </div>

          <div className="mt-4 rounded-[24px] border border-[rgba(63,44,28,0.16)] bg-white/92 px-5 py-5 shadow-[0_12px_28px_rgba(121,93,36,0.06)]">
            <dl className="space-y-5">
              <div className="grid grid-cols-[64px_1fr] items-center gap-4">
                <dt className="text-[1rem] font-black text-[var(--yd-text)]">금리</dt>
                <dd className="text-[1.1rem] font-black text-[#6d95ff]">{product.highlightRate}</dd>
              </div>
              <div className="grid grid-cols-[64px_1fr] items-center gap-4">
                <dt className="text-[1rem] font-black text-[var(--yd-text)]">기간</dt>
                <dd className="text-[1.1rem] font-black text-[var(--yd-text)]">{product.highlightPeriod}</dd>
              </div>
              <div className="grid grid-cols-[64px_1fr] items-center gap-4">
                <dt className="text-[1rem] font-black text-[var(--yd-text)]">금액</dt>
                <dd className="text-[1.1rem] font-black leading-[1.5] text-[var(--yd-text)]">
                  {product.highlightAmount}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="divide-y divide-[rgba(63,44,28,0.08)] bg-white">
          {product.detailSections.map((section) => (
            <article key={section.title} className="px-6 py-5">
              <h3 className="text-[1.32rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
                {section.title}
              </h3>
              {Array.isArray(section.description) ? (
                <ul className="mt-3 list-disc space-y-2 pl-6 text-[1.04rem] font-semibold leading-[1.7] text-[var(--yd-text)]">
                  {section.description.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-[1.04rem] font-semibold leading-[1.7] text-[var(--yd-text)]">
                  {section.description}
                </p>
              )}
            </article>
          ))}
        </section>

        <div className="px-6 py-7">
          <button
            type="button"
            onClick={() => onTermsClick?.(product.id)}
            className="flex w-full items-center justify-between rounded-[14px] border border-[rgba(63,44,28,0.2)] bg-white px-5 py-4 text-left shadow-[0_10px_22px_rgba(121,93,36,0.05)]"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[rgba(255,231,138,0.28)] text-[1.3rem]">
                <span>📄</span>
              </div>
              <span className="text-[1rem] font-black text-[var(--yd-text)]">{product.termsTitle}</span>
            </div>
            <span
              className={[
                'inline-flex h-7 w-7 items-center justify-center rounded-[8px] border-2 text-[0.95rem] font-black transition',
                isTermsAgreed
                  ? 'border-[#f0cf4c] bg-[linear-gradient(180deg,#ffe46d_0%,#f0cf4c_100%)] text-[var(--yd-text)]'
                  : 'border-[var(--yd-text-soft)] bg-white text-transparent',
              ].join(' ')}
              aria-label={isTermsAgreed ? '약관 동의 완료' : '약관 미동의'}
            >
              ✓
            </span>
          </button>
        </div>
      </main>

      <div className="sticky bottom-0 bg-white/96 px-6 pb-8 pt-2 backdrop-blur">
        <PrimaryButton
          type="button"
          className="rounded-[14px] py-4 text-[1.2rem] shadow-none"
          disabled={!isTermsAgreed}
          onClick={() => {
            if (!isTermsAgreed) return;
            setIsSignupModalOpen(true);
          }}
        >
          서명하기
        </PrimaryButton>
      </div>

      {productId ? (
        <ChildBankProductSignupPage
          open={isSignupModalOpen}
          productId={productId}
          onClose={() => setIsSignupModalOpen(false)}
        />
      ) : null}
    </div>
  );
};

export default ChildBankProductDetailPage;
