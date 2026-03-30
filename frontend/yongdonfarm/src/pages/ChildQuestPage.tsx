import { useEffect, useMemo, useState } from 'react';
import {
  getQuests,
  submitChildQuestReview,
  updateChildQuestStatus,
  type ApiQuestStatus,
  type ParentQuestItem,
} from '@/api/quest.ts';
import { uploadImageFile } from '@/api/imageUpload.ts';
import grain1Image from '@/assets/icons/grain1.png';
import grain2Image from '@/assets/icons/grain2.png';
import grain3Image from '@/assets/icons/grain3.png';
import grain4Image from '@/assets/icons/grain4.png';
import grain5Image from '@/assets/icons/grain5.png';
import CategoryChip from '@/components/bank-products/CategoryChip.tsx';
import BottomTabBar from '@/components/common/BottomTabBar.tsx';
import TopBar from '@/components/common/TopBar.tsx';
import QuestCard from '@/components/quest/QuestCard.tsx';
import QuestReviewModal from '@/components/quest/QuestReviewModal.tsx';
import {
  questStatusOptions,
  type QuestItem,
  type QuestStatus,
  type QuestUploadImage,
} from '@/constants/quest.ts';
import { createChildHomeTabs } from '@/constants/navigation.ts';

interface ChildQuestPageProps {
  onHomeClick?: () => void;
  onProductPageClick?: () => void;
  onStoreClick?: () => void;
}

const grainStages = [
  {
    image: grain1Image,
    title: '씨앗 단계의 새싹 농부예요',
    description: '리뷰 점수를 모으면서 차근차근 성장해 보세요.',
  },
  {
    image: grain2Image,
    title: '조금씩 자라고 있어요',
    description: '꾸준히 일과를 해내면 더 멋진 곡식으로 자라나요.',
  },
  {
    image: grain3Image,
    title: '튼튼하게 성장 중이에요',
    description: '지금처럼만 하면 금방 다음 단계로 올라갈 수 있어요.',
  },
  {
    image: grain4Image,
    title: '풍성한 수확이 가까워요',
    description: '리뷰 점수가 많이 쌓였어요. 조금만 더 힘내봐요.',
  },
  {
    image: grain5Image,
    title: '최고 단계의 곡식이에요',
    description: '정말 잘하고 있어요. 지금까지의 노력이 그대로 보이네요.',
  },
];

const questApiStatusMap: Record<QuestStatus, ApiQuestStatus[]> = {
  before: ['WAIT'],
  doing: ['ACTIVE'],
  done: ['REQUEST', 'COMPLETE'],
};

const formatCurrency = (value: number) => `${value.toLocaleString('ko-KR')}원`;

const getGrainStage = (reviewScore: number) => {
  if (reviewScore < 1) return grainStages[0];
  if (reviewScore < 2) return grainStages[1];
  if (reviewScore < 3) return grainStages[2];
  if (reviewScore < 4) return grainStages[3];
  return grainStages[4];
};

const mapQuestItem = (quest: ParentQuestItem, apiStatus: ApiQuestStatus): QuestItem => {
  const baseItem = {
    id: String(quest.childQuestId),
    childQuestId: quest.childQuestId,
    title: quest.title,
    description: quest.content,
    rewardText: `보상 ${formatCurrency(quest.reward)}`,
    tag: quest.category,
  };

  if (apiStatus === 'WAIT') {
    return {
      ...baseItem,
      status: 'before',
      primaryActionLabel: '시작하기',
    };
  }

  if (apiStatus === 'ACTIVE') {
    return {
      ...baseItem,
      status: 'doing',
      primaryActionLabel: '완료하기',
      secondaryActionLabel: '취소하기',
    };
  }

  if (apiStatus === 'REQUEST') {
    return {
      ...baseItem,
      status: 'done',
      completedDate: quest.completedTime,
      primaryActionLabel: '검토 대기 중',
      primaryActionDisabled: true,
    };
  }

  return {
    ...baseItem,
    status: 'done',
    completedDate: quest.completedTime,
    rating: quest.review,
  };
};

const ChildQuestPage = ({ onHomeClick, onProductPageClick, onStoreClick }: ChildQuestPageProps) => {
  const [selectedStatus, setSelectedStatus] = useState<QuestStatus>('before');
  const [activeQuest, setActiveQuest] = useState<QuestItem | null>(null);
  const [reviewImages, setReviewImages] = useState<Record<string, QuestUploadImage[]>>({});
  const [visibleQuests, setVisibleQuests] = useState<QuestItem[]>([]);
  const [reviewScore, setReviewScore] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isReviewSubmitting, setIsReviewSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const fetchQuests = async (status: QuestStatus) => {
    const apiStatuses = questApiStatusMap[status];
    const responses = await Promise.all(
      apiStatuses.map(async (apiStatus) => ({
        apiStatus,
        response: await getQuests(apiStatus),
      }))
    );

    setVisibleQuests(
      responses.flatMap(({ apiStatus, response }) =>
        response.data.quests.map((quest) => mapQuestItem(quest, apiStatus))
      )
    );
    setReviewScore(Math.max(...responses.map(({ response }) => response.data.reviewScore), 0));
  };

  const tabItems = useMemo(
    () =>
      createChildHomeTabs({
        activeKey: 'quest',
        onTabClick: (key) => {
          if (key === 'home') onHomeClick?.();
          if (key === 'product') onProductPageClick?.();
          if (key === 'store') onStoreClick?.();
        },
      }),
    [onHomeClick, onProductPageClick, onStoreClick]
  );

  useEffect(() => {
    let isMounted = true;

    const loadQuests = async () => {
      try {
        setIsLoading(true);
        setErrorMessage('');

        await fetchQuests(selectedStatus);
      } catch {
        if (!isMounted) {
          return;
        }

        setVisibleQuests([]);
        setReviewScore(0);
        setErrorMessage('일과 목록을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void loadQuests();

    return () => {
      isMounted = false;
    };
  }, [selectedStatus]);

  useEffect(() => {
    if (!activeQuest) {
      return;
    }

    if (!visibleQuests.some((quest) => quest.id === activeQuest.id)) {
      setActiveQuest(null);
    }
  }, [activeQuest, visibleQuests]);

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
        file,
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

  const handleUpdateQuestStatus = async (
    childQuestId: number,
    nextStatus: Extract<ApiQuestStatus, 'WAIT' | 'ACTIVE'>
  ) => {
    try {
      setErrorMessage('');
      await updateChildQuestStatus(childQuestId, { status: nextStatus });
      setActiveQuest(null);
      await fetchQuests(selectedStatus);
    } catch {
      setErrorMessage('일과 상태 변경에 실패했어요. 잠시 후 다시 시도해 주세요.');
    }
  };

  const handleSubmitReview = async () => {
    if (!activeQuest || isReviewSubmitting) {
      return;
    }

    const images = reviewImages[activeQuest.id] ?? [];

    if (images.length < 1 || images.length > 4) {
      return;
    }

    try {
      setIsReviewSubmitting(true);
      setErrorMessage('');

      const uploadedImages = await Promise.all(images.map((image) => uploadImageFile(image.file)));

      await submitChildQuestReview(activeQuest.childQuestId, {
        imageUrls: uploadedImages.map((image) => image.publicUrl),
      });

      setActiveQuest(null);
      await fetchQuests(selectedStatus);
    } catch {
      setErrorMessage('리뷰 요청 업로드에 실패했어요. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsReviewSubmitting(false);
    }
  };

  const activeQuestImages = activeQuest ? reviewImages[activeQuest.id] ?? [] : [];
  const grainStage = getGrainStage(Math.max(0, Math.min(reviewScore, 5)));

  return (
    <div className="min-h-screen bg-[#fffdfa] pb-28">
      <TopBar title="일과" />

      <section className="mt-4 overflow-hidden border-y border-[rgba(63,44,28,0.08)] bg-[linear-gradient(180deg,#fff5c4_0%,#fff8df_100%)]">
        <div className="px-4 pt-5">
          <h2 className="text-[1.55rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">
            오늘의 성장 점수
          </h2>
          <p className="mt-2 text-[0.92rem] font-semibold leading-5 text-[var(--yd-text-soft)]">
            {grainStage.title}
          </p>
          <p className="mt-1 text-[0.82rem] font-semibold leading-5 text-[rgba(63,44,28,0.58)]">
            {grainStage.description}
          </p>
        </div>
        <div className="px-3 pb-3 pt-3">
          <div className="rounded-[24px] bg-[linear-gradient(180deg,rgba(255,248,220,0.75)_0%,rgba(255,239,181,0.95)_100%)] px-5 py-5">
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0 flex-1">
                <p className="text-[1.7rem] font-black tracking-[-0.05em] text-[#f2ae27]">
                  {reviewScore}점
                </p>
                <p className="mt-2 text-[0.88rem] font-semibold leading-5 text-[rgba(63,44,28,0.65)]">
                  부모님 리뷰 점수가 쌓일수록 곡식이 더 크게 자라나요.
                </p>
              </div>

              <div className="relative shrink-0">
                <div className="absolute inset-2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.92)_0%,rgba(255,246,204,0.86)_62%,rgba(245,205,86,0.2)_100%)] blur-[2px]" />
                <div className="relative flex h-[134px] w-[134px] items-center justify-center rounded-full border-[6px] border-[rgba(255,255,255,0.7)] bg-[radial-gradient(circle_at_30%_30%,#fffdf5_0%,#fff4c4_52%,#f5cd56_100%)] shadow-[0_18px_34px_rgba(209,165,42,0.22)]">
                  <img
                    src={grainStage.image}
                    alt={grainStage.title}
                    className="h-[96px] w-[72px] object-contain drop-shadow-[0_10px_12px_rgba(126,94,22,0.18)]"
                  />
                </div>
              </div>
            </div>
          </div>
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
          {isLoading ? (
            <div className="rounded-[28px] border border-[rgba(63,44,28,0.16)] bg-white px-5 py-6 text-center text-[0.95rem] font-bold text-[var(--yd-text-soft)] shadow-[0_14px_28px_rgba(121,90,32,0.06)]">
              일과 목록을 불러오는 중입니다.
            </div>
          ) : errorMessage ? (
            <div className="rounded-[28px] border border-[rgba(63,44,28,0.16)] bg-white px-5 py-6 text-center text-[0.95rem] font-bold text-[#d55442] shadow-[0_14px_28px_rgba(121,90,32,0.06)]">
              {errorMessage}
            </div>
          ) : visibleQuests.length > 0 ? (
            visibleQuests.map((item) => (
              <QuestCard
                key={item.id}
                item={item}
                onPrimaryActionClick={
                  item.status === 'before'
                    ? () => {
                        void handleUpdateQuestStatus(item.childQuestId, 'ACTIVE');
                      }
                    : undefined
                }
                onSecondaryActionClick={
                  item.status === 'doing'
                    ? () => {
                        void handleUpdateQuestStatus(item.childQuestId, 'WAIT');
                      }
                    : undefined
                }
                onCompleteClick={item.status === 'doing' ? () => setActiveQuest(item) : undefined}
              />
            ))
          ) : (
            <div className="rounded-[28px] border border-[rgba(63,44,28,0.16)] bg-white px-5 py-6 text-center text-[0.95rem] font-bold text-[var(--yd-text-soft)] shadow-[0_14px_28px_rgba(121,90,32,0.06)]">
              표시할 일과가 없어요.
            </div>
          )}
        </section>
      </main>

      <BottomTabBar items={tabItems} />

      <QuestReviewModal
        quest={activeQuest}
        images={activeQuestImages}
        open={Boolean(activeQuest)}
        isSubmitting={isReviewSubmitting}
        onClose={() => setActiveQuest(null)}
        onAddImages={handleAddImages}
        onRemoveImage={handleRemoveImage}
        onSubmit={() => {
          void handleSubmitReview();
        }}
      />
    </div>
  );
};

export default ChildQuestPage;
