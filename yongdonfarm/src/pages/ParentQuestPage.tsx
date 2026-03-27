import { useMemo, useState } from 'react';
import BottomTabBar from '@/components/common/BottomTabBar';
import TopBar from '@/components/common/TopBar';
import ParentQuestEditorModal from '@/components/quest/ParentQuestEditorModal';
import ParentQuestFieldStatus from '@/components/quest/ParentQuestFieldStatus';
import ParentQuestMissionCard from '@/components/quest/ParentQuestMissionCard';
import ParentQuestReportCard from '@/components/quest/ParentQuestReportCard';
import ParentQuestReviewCard from '@/components/quest/ParentQuestReviewCard';
import ParentQuestSection from '@/components/quest/ParentQuestSection';
import {
  parentQuestMockData,
  type ParentQuestCategory,
  type ParentQuestMission,
} from '@/constants/parentQuest';
import { createParentHomeTabs } from '@/constants/navigation';

interface ParentQuestPageProps {
  childId: number;
  onBack?: () => void;
  onHomeClick?: () => void;
  onLoanClick?: () => void;
  onStoreClick?: () => void;
}

const formatCurrency = (value: number) => `${value.toLocaleString('ko-KR')}원`;

const ParentQuestPage = ({
  childId,
  onBack,
  onHomeClick,
  onLoanClick,
  onStoreClick,
}: ParentQuestPageProps) => {
  void childId;

  const [selectedCategory, setSelectedCategory] = useState<ParentQuestCategory>('housework');
  const [missions, setMissions] = useState<ParentQuestMission[]>(parentQuestMockData.todaysMissions);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editorMode, setEditorMode] = useState<'create' | 'edit'>('create');
  const [editingMissionId, setEditingMissionId] = useState<number | null>(null);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftCategory, setDraftCategory] = useState<ParentQuestCategory>('housework');
  const [draftDescription, setDraftDescription] = useState('');
  const [draftReward, setDraftReward] = useState('');

  const tabItems = useMemo(
    () =>
      createParentHomeTabs({
        activeKey: 'quest',
        onTabClick: (key) => {
          if (key === 'home') {
            onHomeClick?.();
          }

          if (key === 'loan') {
            onLoanClick?.();
          }

          if (key === 'store') {
            onStoreClick?.();
          }
        },
      }),
    [onHomeClick, onLoanClick, onStoreClick]
  );

  const visibleMissions = missions.filter((mission) => mission.category === selectedCategory);

  const resetEditor = () => {
    setDraftTitle('');
    setDraftCategory(selectedCategory);
    setDraftDescription('');
    setDraftReward('');
    setEditingMissionId(null);
  };

  const handleOpenCreateModal = () => {
    setEditorMode('create');
    resetEditor();
    setDraftCategory(selectedCategory);
    setIsEditorOpen(true);
  };

  const handleOpenEditModal = (mission: ParentQuestMission) => {
    setEditorMode('edit');
    setEditingMissionId(mission.id);
    setDraftTitle(mission.title);
    setDraftCategory(mission.category);
    setDraftDescription(mission.description);
    setDraftReward(String(mission.reward));
    setIsEditorOpen(true);
  };

  const handleCloseEditor = () => {
    setIsEditorOpen(false);
    setEditingMissionId(null);
  };

  const handleSubmitEditor = () => {
    const trimmedTitle = draftTitle.trim();
    const trimmedDescription = draftDescription.trim();
    const parsedReward = Number(draftReward);

    if (!trimmedTitle || !trimmedDescription || !Number.isFinite(parsedReward) || parsedReward <= 0) {
      return;
    }

    if (editorMode === 'edit' && editingMissionId !== null) {
      setMissions((currentMissions) =>
        currentMissions.map((mission) =>
          mission.id === editingMissionId
            ? {
                ...mission,
                title: trimmedTitle,
                category: draftCategory,
                description: trimmedDescription,
                reward: parsedReward,
              }
            : mission
        )
      );
    } else {
      setMissions((currentMissions) => [
        {
          id: Math.max(0, ...currentMissions.map((mission) => mission.id)) + 1,
          title: trimmedTitle,
          category: draftCategory,
          description: trimmedDescription,
          reward: parsedReward,
        },
        ...currentMissions,
      ]);
    }

    setSelectedCategory(draftCategory);
    handleCloseEditor();
  };

  return (
    <div className="min-h-screen bg-transparent pb-28">
      <TopBar
        title="우리 자녀 심부름"
        leftSlot={
          <button
            type="button"
            onClick={onBack}
            aria-label="뒤로 가기"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[1.5rem] font-bold text-[var(--yd-text)]"
          >
            {'<'}
          </button>
        }
      />

      <main className="mx-auto mt-4 max-w-[520px] space-y-8 px-4">
        <ParentQuestFieldStatus score={parentQuestMockData.reviewScore} />

        <ParentQuestSection title="리뷰 대기 중인 일과">
          {parentQuestMockData.pendingReview ? (
            <ParentQuestReviewCard
              title={parentQuestMockData.pendingReview.title}
              reward={formatCurrency(parentQuestMockData.pendingReview.reward)}
              completedDate={parentQuestMockData.pendingReview.completedDate}
            />
          ) : null}
        </ParentQuestSection>

        <ParentQuestSection
          title="오늘의 일과 생성"
          footer={
            <button
              type="button"
              onClick={handleOpenCreateModal}
              className="flex w-full items-center justify-center gap-1 rounded-[14px] bg-[#f6f5f7] px-4 py-3 text-[0.9rem] font-black text-[var(--yd-text-soft)]"
            >
              <span>새로운 일과 생성하기</span>
              <span className="text-base leading-none">+</span>
            </button>
          }
        >
          <div className="flex gap-2 overflow-x-auto pb-1">
            {parentQuestMockData.categories.map((category) => {
              const isActive = category.key === selectedCategory;

              return (
                <button
                  key={category.key}
                  type="button"
                  onClick={() => setSelectedCategory(category.key)}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm font-black transition ${
                    isActive
                      ? 'bg-[#ffe580] text-[var(--yd-text)]'
                      : 'border border-[rgba(63,44,28,0.18)] bg-white text-[var(--yd-text-soft)]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <div className="flex justify-center">
            <button
              type="button"
              className="rounded-[12px] bg-[var(--yd-accent)] px-7 py-2.5 text-sm font-black text-[var(--yd-text)] shadow-[0_10px_18px_rgba(239,194,70,0.28)]"
            >
              모든 일과 발행하기
            </button>
          </div>

          <div className="space-y-4">
            {visibleMissions.map((mission) => (
              <ParentQuestMissionCard
                key={mission.id}
                title={mission.title}
                description={mission.description}
                reward={formatCurrency(mission.reward)}
                onEditClick={() => handleOpenEditModal(mission)}
              />
            ))}
          </div>
        </ParentQuestSection>

        <ParentQuestSection title="우리 자녀 일과 현황">
          <div className="space-y-4">
            {parentQuestMockData.reports.map((report) => (
              <ParentQuestReportCard
                key={report.id}
                title={report.title}
                semester={report.semester}
                reward={formatCurrency(report.reward)}
              />
            ))}
          </div>
        </ParentQuestSection>
      </main>

      <BottomTabBar items={tabItems} />

      <ParentQuestEditorModal
        open={isEditorOpen}
        mode={editorMode}
        title={draftTitle}
        category={draftCategory}
        description={draftDescription}
        reward={draftReward}
        categories={parentQuestMockData.categories}
        onTitleChange={setDraftTitle}
        onCategoryChange={setDraftCategory}
        onDescriptionChange={setDraftDescription}
        onRewardChange={setDraftReward}
        onClose={handleCloseEditor}
        onSubmit={handleSubmitEditor}
      />
    </div>
  );
};

export default ParentQuestPage;
