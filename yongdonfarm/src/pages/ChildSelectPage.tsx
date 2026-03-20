import { useState } from 'react';
import { motion } from 'framer-motion';
import ChildSelectCard from '@/components/home/ChildSelectCard';
import cowIcon from '@/assets/icons/cow.png';
import scarecrowIcon from '@/assets/icons/scarecrow-happy.png';

interface ChildSelectPageProps {
  onSelectComplete?: (childName: string) => void;
}

const linkedChildren = [
  {
    name: '김튼튼',
    subtitle: '이번 주 금융 미션 3개가 진행 중이에요.',
    badgeLabel: '우리집 농장',
    imageUrl: cowIcon,
  },
  {
    name: '박쑥쑥',
    subtitle: '최근 저축 목표 달성률이 꾸준히 오르고 있어요.',
    badgeLabel: '함께 자라요',
    imageUrl: scarecrowIcon,
  },
];

const ChildSelectPage = ({ onSelectComplete }: ChildSelectPageProps) => {
  const [selectedChildName, setSelectedChildName] = useState<string | null>(null);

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
            함께 들어갈 자녀를 선택해 주세요
          </h1>
          <p className="mt-3 text-[13px] leading-6 text-[var(--yd-text-soft)] sm:text-[15px]">
            연결된 자녀의 농장 중에서 이번에 살펴볼 대상을 선택할 수 있어요.
          </p>
        </motion.header>

        <section className="mt-8 grid grid-cols-2 gap-3">
          {linkedChildren.map((child, index) => (
            <motion.div
              key={child.name}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08, ease: 'easeOut' }}
              className="h-full"
            >
              <ChildSelectCard
                name={child.name}
                imageUrl={child.imageUrl}
                subtitle={child.subtitle}
                badgeLabel={child.badgeLabel}
                selected={selectedChildName === child.name}
                onClick={() => setSelectedChildName(child.name)}
              />
            </motion.div>
          ))}
        </section>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="mt-auto pt-8"
        >
          <button
            type="button"
            onClick={() => {
              if (selectedChildName) {
                onSelectComplete?.(selectedChildName);
              }
            }}
            disabled={!selectedChildName}
            className={`w-full rounded-[26px] px-5 py-4 text-[13px] font-black transition-all ${
              selectedChildName
                ? 'bg-[linear-gradient(180deg,#ffe46d_0%,#f0cf4c_100%)] text-[var(--yd-text)] shadow-[0_16px_28px_rgba(197,151,44,0.24)] hover:-translate-y-0.5'
                : 'cursor-not-allowed bg-[#e6dcc1] text-[#8d836d]'
            }`}
          >
            다음
          </button>
        </motion.div>
      </main>
    </div>
  );
};

export default ChildSelectPage;
