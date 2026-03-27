import { useEffect, useMemo, useState } from 'react';
import questStage1Image from '@/assets/icons/quest-1.png';
import questStage2Image from '@/assets/icons/quest-2.png';
import questStage3Image from '@/assets/icons/quest-3.png';
import questStage4Image from '@/assets/icons/quest-4.png';
import questStage5Image from '@/assets/icons/quest-5.png';
import { getQuests, type ApiQuestStatus, type QuestResponseItem } from '@/api/quest';
import CategoryChip from '@/components/bank-products/CategoryChip';
import BottomTabBar from '@/components/common/BottomTabBar';
import TopBar from '@/components/common/TopBar';
import QuestCard from '@/components/quest/QuestCard';
import QuestReviewModal from '@/components/quest/QuestReviewModal';
import {
  questStatusOptions,
  type QuestItem,
  type QuestStatus,
  type QuestUploadImage,
} from '@/constants/quest';
import { createChildHomeTabs } from '@/constants/navigation';

interface ChildQuestPageProps {
  onHomeClick?: () => void;
  onProductPageClick?: () => void;
  onStoreClick?: () => void;
}

interface QuestStatusData {
  reviewScore: number;
  quests: QuestItem[];
}

const emptyQuestStatusData: QuestStatusData = {
  reviewScore: 0,
  quests: [],
};

const apiStatusByTab: Record<Exclude<QuestStatus, 'done'>, ApiQuestStatus> = {
  before: 'WAIT',
  doing: 'ACTIVE',
};

const getQuestStageImage = (reviewScore: number) => {
  if (reviewScore < 1) return questStage1Image;
  if (reviewScore < 2) return questStage2Image;
  if (reviewScore < 3) return questStage3Image;
  if (reviewScore < 4) return questStage4Image;
  return questStage5Image;
};

const mapQuestItem = (item: QuestResponseItem, status: QuestStatus): QuestItem => {
  const rewardAmountText = `${item.reward.toLocaleString('ko-KR')}원`;

  if (status === 'before') {
    return {
      id: String(item.questId),
      title: item.title,
      description: item.content,
      rewardText: `${rewardAmountText} 보상`,
      tag: item.category,
      status,
      primaryActionLabel: '시작하기',
    };
  }

  if (status === 'doing') {
    return {
      id: String(item.questId),
      title: item.title,
      description: item.content,
      rewardText: `${rewardAmountText} 보상`,
      tag: item.category,
      status,
      secondaryActionLabel: '취소하기',
      primaryActionLabel: '완료하기',
    };
  }

  return {
    id: String(item.questId),
    title: item.title,
    description: item.content,
    rewardText:
      typeof item.review === 'number'
        ? `${rewardAmountText} 지급완료`
        : `${rewardAmountText} 지급 대기 중...`,
    tag: item.category,
    status,
    completedDate: item.completedTime ? `완료 일자 - ${item.completedTime}` : undefined,
    primaryActionLabel: typeof item.review === 'number' ? undefined : '리뷰 대기중...',
    rating: item.review,
  };
};

const ChildQuestPage = ({ onHomeClick, onProductPageClick, onStoreClick }: ChildQuestPageProps) => {
  const [selectedStatus, setSelectedStatus] = useState<QuestStatus>('before');
  const [activeQuest, setActiveQuest] = useState<QuestItem | null>(null);
  const [reviewImages, setReviewImages] = useState<Record<string, QuestUploadImage[]>>({});
  const [questDataByStatus, setQuestDataByStatus] = useState<Record<QuestStatus, QuestStatusData>>({
    before: emptyQuestStatusData,
    doing: emptyQuestStatusData,
    done: emptyQuestStatusData,
  });
  const [loadedStatuses, setLoadedStatuses] = useState<Record<QuestStatus, boolean>>({
    before: false,
    doing: false,
    done: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let isMounted = true;

    const fetchQuests = async () => {
      if (loadedStatuses[selectedStatus]) {
        return;
      }

      try {
        setIsLoading(true);
        setErrorMessage('');

        if (selectedStatus === 'done') {
          const [requestResponse, completeResponse] = await Promise.all([
            getQuests('REQUEST'),
            getQuests('COMPLETE'),
          ]);

          if (!isMounted) {
            return;
          }

          setQuestDataByStatus((current) => ({
            ...current,
            done: {
              reviewScore: requestResponse.data.reviewScore,
              quests: [
                ...requestResponse.data.quests.map((item) => mapQuestItem(item, 'done')),
                ...completeResponse.data.quests.map((item) => mapQuestItem(item, 'done')),
              ],
            },
          }));
        } else {
          const response = await getQuests(apiStatusByTab[selectedStatus]);

          if (!isMounted) {
            return;
          }

          setQuestDataByStatus((current) => ({
            ...current,
            [selectedStatus]: {
              reviewScore: response.data.reviewScore,
              quests: response.data.quests.map((item) => mapQuestItem(item, selectedStatus)),
            },
          }));
        }

        setLoadedStatuses((current) => ({
          ...current,
          [selectedStatus]: true,
        }));
      } catch {
        if (!isMounted) {
          return;
        }

        setErrorMessage('심부름 정보를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchQuests();

    return () => {
      isMounted = false;
    };
  }, [loadedStatuses, selectedStatus]);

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

  const visibleQuests = questDataByStatus[selectedStatus].quests;
  const activeQuestImages = activeQuest ? reviewImages[activeQuest.id] ?? [] : [];
  const reviewScore = questDataByStatus[selectedStatus].reviewScore;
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
          {errorMessage ? (
            <div className="rounded-[20px] border border-[rgba(214,69,69,0.18)] bg-[rgba(255,242,242,0.9)] px-4 py-3 text-sm font-semibold text-[#c24343]">
              {errorMessage}
            </div>
          ) : null}

          {isLoading && visibleQuests.length === 0 ? (
            <div className="rounded-[20px] border border-[rgba(63,44,28,0.12)] bg-white px-4 py-5 text-center text-sm font-semibold text-[var(--yd-text-soft)]">
              심부름 정보를 불러오는 중이에요.
            </div>
          ) : null}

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
