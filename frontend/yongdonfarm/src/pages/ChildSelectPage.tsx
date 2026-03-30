import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import ChildSelectCard from '@/components/home/ChildSelectCard.tsx';
import { getParentMe, type ParentChildSummary } from '@/api/parent.ts';

interface ChildSelectPageProps {
  onSelectComplete?: (child: { childId: number; childName: string }) => void;
}

const ChildSelectPage = ({ onSelectComplete }: ChildSelectPageProps) => {
  const [children, setChildren] = useState<ParentChildSummary[]>([]);
  const [selectedChildId, setSelectedChildId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let isMounted = true;

    const fetchParentMe = async () => {
      try {
        setIsLoading(true);
        setErrorMessage('');

        const response = await getParentMe();

        if (!isMounted) {
          return;
        }

        setChildren(response.data.children);
      } catch {
        if (!isMounted) {
          return;
        }

        setErrorMessage('아이 목록을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void fetchParentMe();

    return () => {
      isMounted = false;
    };
  }, []);

  const selectedChild = children.find((child) => child.childId === selectedChildId) ?? null;

  return (
    <div className="relative min-h-screen overflow-hidden bg-[linear-gradient(180deg,_#FFF8DD_0%,_#F7EFC7_45%,_#F4E6D5_100%)] text-[var(--yd-text)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,_rgba(255,224,119,0.96),_transparent_72%)]" />
      <div className="pointer-events-none absolute -left-12 top-24 h-40 w-40 rounded-full bg-[#f4d98c]/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-12 top-40 h-48 w-48 rounded-full bg-[#e4c27a]/35 blur-3xl" />

      <main className="relative mx-auto flex min-h-screen w-full max-w-[520px] flex-col px-5 pb-8 pt-10 sm:px-8">
        <motion.header
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="text-center"
        >
          <h1 className="text-[1.9rem] font-black tracking-[-0.04em] text-[var(--yd-text)] sm:text-[2.1rem]">
            아이 계정을 선택해 주세요
          </h1>
          <p className="mt-3 text-[13px] leading-6 text-[var(--yd-text-soft)] sm:text-[15px]">
            선택한 아이의 용돈 농장 홈으로 바로 이동할게요.
          </p>
        </motion.header>

        {errorMessage ? (
          <div className="mt-8 rounded-[28px] border border-[var(--yd-border)] bg-[rgba(255,250,242,0.86)] p-6 text-center shadow-[0_18px_34px_rgba(121,90,32,0.10)]">
            <p className="text-sm font-semibold text-[#d64545]">{errorMessage}</p>
          </div>
        ) : null}

        {isLoading ? (
          <div className="mt-8 rounded-[28px] border border-[var(--yd-border)] bg-[rgba(255,250,242,0.86)] p-6 text-center shadow-[0_18px_34px_rgba(121,90,32,0.10)]">
            <p className="text-sm font-semibold text-[var(--yd-text-soft)]">아이 목록을 불러오는 중이에요.</p>
          </div>
        ) : (
          <section className="mt-8 grid grid-cols-2 gap-3">
            {children.map((child, index) => (
              <motion.div
                key={child.childId}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08, ease: 'easeOut' }}
                className="h-full"
              >
                <ChildSelectCard
                  name={child.nickname}
                  imageUrl={child.profileImageUrl}
                  selected={selectedChildId === child.childId}
                  onClick={() => setSelectedChildId(child.childId)}
                />
              </motion.div>
            ))}
          </section>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="mt-auto pt-8"
        >
          <button
            type="button"
            onClick={() => {
              if (selectedChild) {
                onSelectComplete?.({
                  childId: selectedChild.childId,
                  childName: selectedChild.nickname,
                });
              }
            }}
            disabled={!selectedChild || isLoading || Boolean(errorMessage)}
            className={`w-full rounded-[26px] px-5 py-4 text-[13px] font-black transition-all ${
              selectedChild && !isLoading && !errorMessage
                ? 'bg-[linear-gradient(180deg,#ffe46d_0%,#f0cf4c_100%)] text-[var(--yd-text)] shadow-[0_16px_28px_rgba(197,151,44,0.24)] hover:-translate-y-0.5'
                : 'cursor-not-allowed bg-[#e6dcc1] text-[#8d836d]'
            }`}
          >
            선택 완료
          </button>
        </motion.div>
      </main>
    </div>
  );
};

export default ChildSelectPage;
