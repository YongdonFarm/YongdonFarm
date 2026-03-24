import { useMemo, useState } from 'react';
import questStage1Image from '@/assets/icons/quest-1.png';
import questStage2Image from '@/assets/icons/quest-2.png';
import questStage3Image from '@/assets/icons/quest-3.png';
import questStage4Image from '@/assets/icons/quest-4.png';
import questStage5Image from '@/assets/icons/quest-5.png';
import CategoryChip from '@/components/bank-products/CategoryChip';
import BottomTabBar from '@/components/common/BottomTabBar';
import TopBar from '@/components/common/TopBar';
import QuestCard from '@/components/quest/QuestCard';
import QuestReviewModal from '@/components/quest/QuestReviewModal';
import {
  questItems,
  questStatusOptions,
  type QuestItem,
  type QuestStatus,
  type QuestUploadImage,
} from '@/constants/quest';
import { createChildHomeTabs } from '@/constants/navigation';

interface ChildQuestPageProps {
  reviewScore?: number;
  onHomeClick?: () => void;
  onProductPageClick?: () => void;
  onStoreClick?: () => void;
}

const getQuestStageImage = (reviewScore: number) => {
  if (reviewScore < 1) return questStage1Image;
  if (reviewScore < 2) return questStage2Image;
  if (reviewScore < 3) return questStage3Image;
  if (reviewScore < 4) return questStage4Image;
  return questStage5Image;
};

const ChildQuestPage = ({
  reviewScore = 3.4,
  onHomeClick,
  onProductPageClick,
  onStoreClick,
}: ChildQuestPageProps) => {
  const [selectedStatus, setSelectedStatus] = useState<QuestStatus>('before');
  const [activeQuest, setActiveQuest] = useState<QuestItem | null>(null);
  const [reviewImages, setReviewImages] = useState<Record<string, QuestUploadImage[]>>({});

  const visibleQuests = useMemo(
    () => questItems.filter((item) => item.status === selectedStatus),
    [selectedStatus]
  );

  const tabItems = useMemo(
    () =>
      createChildHomeTabs({
        activeKey: 'quest',
        onTabClick: (key) => {
          if (key === 'home') onHomeClick?.();
          if (key === 'allowance') onProductPageClick?.();
          if (key === 'store') onStoreClick?.();
        },
      }),
    [onHomeClick, onProductPageClick, onStoreClick]
  );

  const handleAddImages = (files: FileList | null) => {
    if (!files || !activeQuest) return;

    const currentImages = reviewImages[activeQuest.id] ?? [];
    const remainingSlots = Math.max(0, 4 - currentImages.length);
    if (remainingSlots === 0) return;

    const nextImages = Array.from(files)
      .slice(0, remainingSlots)
      .map((file, index) => ({
        id: `${activeQuest.id}-${Date.now()}-${index}`,
        url: URL.createObjectURL(file),
        name: file.name,
      }));

    setReviewImages((current) => ({
      ...current,
      [activeQuest.id]: [...currentImages, ...nextImages],
    }));
  };

  const handleRemoveImage = (imageId: string) => {
    if (!activeQuest) return;

    setReviewImages((current) => {
      const currentImages = current[activeQuest.id] ?? [];
      const nextImages = currentImages.filter((image) => {
        if (image.id === imageId) {
          URL.revokeObjectURL(image.url);
          return false;
        }

        return true;
      });

      return {
        ...current,
        [activeQuest.id]: nextImages,
      };
    });
  };

  const activeQuestImages = activeQuest ? reviewImages[activeQuest.id] ?? [] : [];
  const questStageImage = getQuestStageImage(Math.max(0, Math.min(reviewScore, 5)));

  return (
    <div className="min-h-screen bg-[#fffdfa] pb-28">
      <TopBar title="심부름" />

      <section className="mt-4 overflow-hidden border-y border-[rgba(63,44,28,0.08)] bg-[linear-gradient(180deg,#fff5c4_0%,#fff8df_100%)]">
        <div className="px-4 py-5">
          <h2 className="text-[1.6rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">
            내 농장의 벼 상태
          </h2>
        </div>
        <div className="px-2 pb-1">
          <img src={questStageImage} alt="벼 상태 단계" className="h-[108px] w-full object-cover" />
        </div>
      </section>

      <main className="px-4 pt-4">
        <div className="flex flex-wrap gap-2.5">
          {questStatusOptions.map((status) => (
            <CategoryChip
              key={status.key}
              active={selectedStatus === status.key}
              label={status.label}
              onClick={() => setSelectedStatus(status.key)}
            />
          ))}
        </div>

        <section className="mt-7 space-y-4">
          {visibleQuests.map((item) => (
            <QuestCard key={item.id} item={item} onCompleteClick={() => setActiveQuest(item)} />
          ))}
        </section>
      </main>

      <BottomTabBar items={tabItems} />

      <QuestReviewModal
        quest={activeQuest}
        images={activeQuestImages}
        open={Boolean(activeQuest)}
        onClose={() => setActiveQuest(null)}
        onAddImages={handleAddImages}
        onRemoveImage={handleRemoveImage}
      />
    </div>
  );
};

export default ChildQuestPage;
