import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  createParentQuest,
  deleteIssuedQuest,
  getParentIssueDetail,
  getParentQuestDetail,
  getParentQuestSummary,
  issueParentQuest,
  submitParentIssueReview,
  updateParentQuest,
  type ParentQuestSummaryItem,
} from '@/api/quest.ts';
import BottomTabBar from '@/components/common/BottomTabBar.tsx';
import TopBar from '@/components/common/TopBar.tsx';
import ParentQuestEditorModal from '@/components/quest/ParentQuestEditorModal.tsx';
import ParentQuestFieldStatus from '@/components/quest/ParentQuestFieldStatus.tsx';
import ParentQuestMissionCard from '@/components/quest/ParentQuestMissionCard.tsx';
import ParentQuestReportCard from '@/components/quest/ParentQuestReportCard.tsx';
import ParentQuestReviewCard from '@/components/quest/ParentQuestReviewCard.tsx';
import ParentQuestReviewModal from '@/components/quest/ParentQuestReviewModal.tsx';
import ParentQuestSection from '@/components/quest/ParentQuestSection.tsx';
import {
  parentQuestCategories,
  parseParentQuestCategory,
  toParentQuestCategoryQuery,
  type ParentQuestCategory,
  type ParentQuestMission,
  type ParentQuestPendingReview,
  type ParentQuestReport,
  type ParentQuestTemplate,
} from '@/constants/parentQuest.ts';
import { createParentHomeTabs } from '@/constants/navigation.ts';

interface ParentQuestPageProps {
  childId: number;
  onBack?: () => void;
  onHomeClick?: () => void;
  onLoanClick?: () => void;
  onStoreClick?: () => void;
  onTemplateCreateClick?: () => void;
}

interface ParentQuestLocationState {
  template?: ParentQuestTemplate;
}

const formatCurrency = (value: number) => `${value.toLocaleString('ko-KR')}원`;

const formatCompactDate = (value: string) => {
  if (!/^\d{8}$/.test(value)) {
    return value;
  }

  return `${value.slice(0, 4)}.${value.slice(4, 6)}.${value.slice(6, 8)}`;
};

const mapMissionItem = (item: ParentQuestSummaryItem, category: ParentQuestCategory): ParentQuestMission => ({
  id: item.parentQuestId ?? 0,
  title: item.name,
  description: item.content,
  reward: item.reward,
  category,
});

const mapReportItem = (
  item: ParentQuestSummaryItem,
  status?: string,
  allowDelete = false
): ParentQuestReport => ({
  id: item.childQuestId ?? 0,
  childQuestId: allowDelete ? item.childQuestId : undefined,
  title: item.name,
  subtitle: item.content,
  status,
  reward: item.reward,
});

const ParentQuestPage = ({
  childId,
  onHomeClick,
  onLoanClick,
  onStoreClick,
  onTemplateCreateClick,
}: ParentQuestPageProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const locationState = (location.state ?? {}) as ParentQuestLocationState;

  const [selectedCategory, setSelectedCategory] = useState<ParentQuestCategory>('housework');
  const [reviewScore, setReviewScore] = useState(0);
  const [pendingReviews, setPendingReviews] = useState<ParentQuestPendingReview[]>([]);
  const [activePendingReview, setActivePendingReview] = useState<ParentQuestPendingReview | null>(null);
  const [missions, setMissions] = useState<ParentQuestMission[]>([]);
  const [reports, setReports] = useState<ParentQuestReport[]>([]);
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editorMode, setEditorMode] = useState<'create' | 'edit'>('create');
  const [editingMissionId, setEditingMissionId] = useState<number | null>(null);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftCategory, setDraftCategory] = useState<ParentQuestCategory>('housework');
  const [draftDescription, setDraftDescription] = useState('');
  const [draftReward, setDraftReward] = useState('');
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [reviewValue, setReviewValue] = useState(0);
  const [isReviewSubmitting, setIsReviewSubmitting] = useState(false);
  const [isReviewLoading, setIsReviewLoading] = useState(false);
  const [isEditorLoading, setIsEditorLoading] = useState(false);
  const [isEditorSubmitting, setIsEditorSubmitting] = useState(false);
  const [issuedQuestTitle, setIssuedQuestTitle] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const fetchParentQuestSummary = async (category: ParentQuestCategory) => {
    const response = await getParentQuestSummary(childId, toParentQuestCategoryQuery(category));
    setReviewScore(response.data.childReviewScore);
    setPendingReviews(
      response.data.childRequestQuest.map((requestQuest) => ({
        childQuestId: requestQuest.childQuestId ?? 0,
        title: requestQuest.name,
        reward: requestQuest.reward,
        completedDate: '',
        images: [],
      }))
    );
    setMissions(response.data.parentMakeQuestTemplate.map((item) => mapMissionItem(item, category)));
    setReports([
      ...response.data.childActiveQuest.map((item) => mapReportItem(item, '진행 중')),
      ...response.data.childUnActiveQuest.map((item) => mapReportItem(item, undefined, true)),
    ]);
  };

  useEffect(() => {
    const template = locationState.template;

    if (!template) {
      return;
    }

    setSelectedCategory(template.category);
    navigate(location.pathname, { replace: true, state: null });
  }, [location.pathname, locationState.template, navigate]);

  useEffect(() => {
    let isMounted = true;

    const loadParentQuestSummary = async () => {
      try {
        setIsPageLoading(true);
        setErrorMessage('');

        await fetchParentQuestSummary(selectedCategory);
      } catch {
        if (!isMounted) {
          return;
        }

        setPendingReviews([]);
        setActivePendingReview(null);
        setMissions([]);
        setReports([]);
        setReviewScore(0);
        setErrorMessage('일과 정보를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
      } finally {
        if (isMounted) {
          setIsPageLoading(false);
        }
      }
    };

    void loadParentQuestSummary();

    return () => {
      isMounted = false;
    };
  }, [childId, selectedCategory]);

  const tabItems = useMemo(
    () =>
      createParentHomeTabs({
        activeKey: 'quest',
        onTabClick: (key) => {
          if (key === 'home') onHomeClick?.();
          if (key === 'loan') onLoanClick?.();
          if (key === 'store') onStoreClick?.();
        },
      }),
    [onHomeClick, onLoanClick, onStoreClick]
  );

  const resetEditor = () => {
    setDraftTitle('');
    setDraftCategory(selectedCategory);
    setDraftDescription('');
    setDraftReward('');
    setEditingMissionId(null);
  };

  const handleOpenCreateModal = () => {
    setErrorMessage('');
    setEditorMode('create');
    resetEditor();
    setDraftCategory(selectedCategory);
    setIsEditorOpen(true);
  };

  const handleOpenEditModal = async (mission: ParentQuestMission) => {
    try {
      setIsEditorLoading(true);
      setErrorMessage('');

      const response = await getParentQuestDetail(mission.id);

      setEditorMode('edit');
      setEditingMissionId(mission.id);
      setDraftTitle(response.data.title);
      setDraftCategory(parseParentQuestCategory(response.data.category));
      setDraftDescription(response.data.content);
      setDraftReward(String(response.data.reward));
      setIsEditorOpen(true);
    } catch {
      setErrorMessage('일과 정보를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsEditorLoading(false);
    }
  };

  const handleCloseEditor = () => {
    if (isEditorSubmitting) {
      return;
    }

    setIsEditorOpen(false);
    setEditingMissionId(null);
  };

  const handleSubmitEditor = async () => {
    const trimmedTitle = draftTitle.trim();
    const trimmedDescription = draftDescription.trim();
    const parsedReward = Number(draftReward);

    if (!trimmedTitle || !trimmedDescription || !Number.isFinite(parsedReward) || parsedReward <= 0) {
      return;
    }

    try {
      setIsEditorSubmitting(true);
      setErrorMessage('');

      if (editorMode === 'edit' && editingMissionId !== null) {
        await updateParentQuest(editingMissionId, {
          title: trimmedTitle,
          category: toParentQuestCategoryQuery(draftCategory),
          content: trimmedDescription,
          reward: parsedReward,
        });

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
        await createParentQuest(childId, {
          title: trimmedTitle,
          category: toParentQuestCategoryQuery(draftCategory),
          content: trimmedDescription,
          reward: parsedReward,
        });

        if (draftCategory !== selectedCategory) {
          setSelectedCategory(draftCategory);
        } else {
          await fetchParentQuestSummary(draftCategory);
        }
      }

      handleCloseEditor();
    } catch {
      setErrorMessage('일과 정보를 저장하지 못했어요. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsEditorSubmitting(false);
    }
  };

  const handleOpenReviewModal = (reviewQuest: ParentQuestPendingReview) => {
    if (!reviewQuest) {
      return;
    }

    const loadReviewDetail = async () => {
      try {
        setIsReviewLoading(true);
        setErrorMessage('');

        const response = await getParentIssueDetail(reviewQuest.childQuestId);

        setActivePendingReview({
          childQuestId: reviewQuest.childQuestId,
          title: response.data.title,
          reward: response.data.reward,
          completedDate: formatCompactDate(response.data.completeDate),
          images: response.data.questImages.map((image) => image.profileImageUrl),
        });
        setReviewValue(0);
        setIsReviewModalOpen(true);
      } catch {
        setErrorMessage('리뷰 정보를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
      } finally {
        setIsReviewLoading(false);
      }
    };

    void loadReviewDetail();
  };

  const handleCloseReviewModal = () => {
    if (isReviewSubmitting) return;
    setIsReviewModalOpen(false);
    setActivePendingReview(null);
    setReviewValue(0);
  };

  const handleSubmitReview = async () => {
    if (!activePendingReview || reviewValue < 1 || isReviewSubmitting) return;

    try {
      setIsReviewSubmitting(true);
      setErrorMessage('');

      await submitParentIssueReview(activePendingReview.childQuestId, {
        review: reviewValue,
      });

      setReviewScore(reviewValue);
      setActivePendingReview(null);
      setIsReviewModalOpen(false);
      setReviewValue(0);
      await fetchParentQuestSummary(selectedCategory);
    } catch {
      setErrorMessage('리뷰를 제출하지 못했어요. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsReviewSubmitting(false);
    }
  };

  const handleDeleteIssuedQuest = async (childQuestId: number) => {
    try {
      setErrorMessage('');
      await deleteIssuedQuest(childQuestId);
      await fetchParentQuestSummary(selectedCategory);
    } catch {
      setErrorMessage('일과를 삭제하지 못했어요. 잠시 후 다시 시도해 주세요.');
    }
  };

  const handleIssueQuest = async (mission: ParentQuestMission) => {
    try {
      setErrorMessage('');
      await issueParentQuest(mission.id);
      setIssuedQuestTitle(mission.title);
      await fetchParentQuestSummary(selectedCategory);
    } catch {
      setErrorMessage('일과를 발행하지 못했어요. 잠시 후 다시 시도해 주세요.');
    }
  };

  return (
    <div className="min-h-screen bg-transparent pb-28">
      <TopBar title="자녀의 일과" compact />

      <main className="mx-auto mt-3 max-w-[496px] space-y-7 px-4">
        <ParentQuestFieldStatus score={reviewScore} />

        <ParentQuestSection title="검토가 필요한 일과">
          {pendingReviews.length > 0 ? (
            <div className="space-y-4">
              {pendingReviews.map((pendingReview) => (
                <ParentQuestReviewCard
                  key={pendingReview.childQuestId}
                  title={pendingReview.title}
                  reward={formatCurrency(pendingReview.reward)}
                  showCompletedDate={false}
                  onReviewClick={() => handleOpenReviewModal(pendingReview)}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-[28px] border border-[rgba(63,44,28,0.16)] bg-white px-5 py-6 text-center text-[0.95rem] font-bold text-[var(--yd-text-soft)] shadow-[0_14px_28px_rgba(121,90,32,0.06)]">
              검토할 일과가 없어요.
            </div>
          )}
        </ParentQuestSection>

        <ParentQuestSection
          title="오늘의 일과 관리"
          footer={
            <button
              type="button"
              onClick={handleOpenCreateModal}
              className="flex w-full items-center justify-center gap-1 rounded-[14px] border border-[rgba(240,207,76,0.3)] bg-[linear-gradient(180deg,#fff3a6_0%,#ffe37a_100%)] px-4 py-3 text-[0.9rem] font-black text-[var(--yd-text)] shadow-[0_10px_20px_rgba(209,165,42,0.18)]"
            >
              <span>새로운 일과 생성하기</span>
              <span className="text-base leading-none">+</span>
            </button>
          }
        >
          <div className="flex gap-2 overflow-x-auto pb-1">
            {parentQuestCategories.map((category) => {
              const isActive = category.key === selectedCategory;

              return (
                <button
                  key={category.key}
                  type="button"
                  onClick={() => setSelectedCategory(category.key)}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm font-black transition ${
                    isActive
                      ? 'border border-[rgba(240,207,76,0.45)] bg-[linear-gradient(180deg,#fff2a2_0%,#ffe06e_100%)] text-[var(--yd-text)] shadow-[0_8px_16px_rgba(209,165,42,0.14)]'
                      : 'border border-[rgba(63,44,28,0.18)] bg-white text-[var(--yd-text-soft)]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={onTemplateCreateClick}
              className="rounded-[12px] border border-[rgba(240,207,76,0.35)] bg-[linear-gradient(180deg,#ffe46d_0%,#f0cf4c_100%)] px-7 py-2.5 text-sm font-black text-[var(--yd-text)] shadow-[0_12px_24px_rgba(209,165,42,0.28)]"
            >
              템플릿 생성하기
            </button>
          </div>

          <div className="space-y-4">
            {isPageLoading ? (
              <div className="rounded-[28px] border border-[rgba(63,44,28,0.16)] bg-white px-5 py-6 text-center text-[0.95rem] font-bold text-[var(--yd-text-soft)] shadow-[0_14px_28px_rgba(121,90,32,0.06)]">
                일과 목록을 불러오는 중이에요.
              </div>
            ) : missions.length > 0 ? (
              missions.map((mission) => (
                <ParentQuestMissionCard
                  key={mission.id}
                  title={mission.title}
                  description={mission.description}
                  reward={formatCurrency(mission.reward)}
                  onPublishClick={() => {
                    void handleIssueQuest(mission);
                  }}
                  onEditClick={() => {
                    void handleOpenEditModal(mission);
                  }}
                />
              ))
            ) : (
              <div className="rounded-[28px] border border-[rgba(63,44,28,0.16)] bg-white px-5 py-6 text-center text-[0.95rem] font-bold text-[var(--yd-text-soft)] shadow-[0_14px_28px_rgba(121,90,32,0.06)]">
                아직 등록된 일과가 없어요.
              </div>
            )}
          </div>
        </ParentQuestSection>

        <ParentQuestSection title="우리 아이 일과 리포트">
          <div className="space-y-4">
            {isPageLoading ? (
              <div className="rounded-[28px] border border-[rgba(63,44,28,0.16)] bg-white px-5 py-6 text-center text-[0.95rem] font-bold text-[var(--yd-text-soft)] shadow-[0_14px_28px_rgba(121,90,32,0.06)]">
                일과 리포트를 불러오는 중이에요.
              </div>
            ) : reports.length > 0 ? (
              reports.map((report) => (
                <ParentQuestReportCard
                  key={report.id}
                  title={report.title}
                  subtitle={report.subtitle}
                  status={report.status}
                  reward={formatCurrency(report.reward)}
                  onDeleteClick={
                    report.childQuestId
                      ? () => {
                          void handleDeleteIssuedQuest(report.childQuestId as number);
                        }
                      : undefined
                  }
                />
              ))
            ) : (
              <div className="rounded-[28px] border border-[rgba(63,44,28,0.16)] bg-white px-5 py-6 text-center text-[0.95rem] font-bold text-[var(--yd-text-soft)] shadow-[0_14px_28px_rgba(121,90,32,0.06)]">
                아직 등록된 리포트가 없어요.
              </div>
            )}
          </div>
        </ParentQuestSection>
      </main>

      <BottomTabBar items={tabItems} />

      {errorMessage ? (
        <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-4">
          <p className="rounded-full bg-[rgba(31,26,20,0.88)] px-4 py-2 text-sm font-semibold text-white">
            {errorMessage}
          </p>
        </div>
      ) : null}

      <ParentQuestEditorModal
        open={isEditorOpen}
        mode={editorMode}
        title={draftTitle}
        category={draftCategory}
        description={draftDescription}
        reward={draftReward}
        categories={parentQuestCategories}
        onTitleChange={setDraftTitle}
        onCategoryChange={setDraftCategory}
        onDescriptionChange={setDraftDescription}
        onRewardChange={setDraftReward}
        onClose={handleCloseEditor}
        onSubmit={() => {
          void handleSubmitEditor();
        }}
      />

      {isEditorLoading ? (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-[rgba(31,26,20,0.2)] px-5">
          <div className="rounded-[18px] bg-white px-5 py-4 text-sm font-bold text-[var(--yd-text)] shadow-[0_20px_40px_rgba(31,26,20,0.12)]">
            일과 정보를 불러오는 중이에요.
          </div>
        </div>
      ) : null}

      {isEditorSubmitting ? (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-[rgba(31,26,20,0.2)] px-5">
          <div className="rounded-[18px] bg-white px-5 py-4 text-sm font-bold text-[var(--yd-text)] shadow-[0_20px_40px_rgba(31,26,20,0.12)]">
            일과를 저장하는 중이에요.
          </div>
        </div>
      ) : null}

      {isReviewLoading ? (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-[rgba(31,26,20,0.2)] px-5">
          <div className="rounded-[18px] bg-white px-5 py-4 text-sm font-bold text-[var(--yd-text)] shadow-[0_20px_40px_rgba(31,26,20,0.12)]">
            리뷰 정보를 불러오는 중이에요.
          </div>
        </div>
      ) : null}

      <ParentQuestReviewModal
        open={isReviewModalOpen && Boolean(activePendingReview)}
        title={activePendingReview?.title ?? ''}
        reward={formatCurrency(activePendingReview?.reward ?? 0)}
        completedDate={activePendingReview?.completedDate ?? '-'}
        images={activePendingReview?.images ?? []}
        review={reviewValue}
        isSubmitting={isReviewSubmitting}
        onReviewChange={setReviewValue}
        onClose={handleCloseReviewModal}
        onSubmit={() => {
          void handleSubmitReview();
        }}
      />

      {issuedQuestTitle ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(31,26,20,0.36)] px-6">
          <button
            type="button"
            aria-label="발행 완료 모달 닫기"
            className="absolute inset-0"
            onClick={() => setIssuedQuestTitle('')}
          />
          <div className="relative z-10 w-full max-w-[360px] rounded-[24px] bg-white px-6 py-7 text-center shadow-[0_24px_48px_rgba(31,26,20,0.18)]">
            <h2 className="text-[1.4rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">
              발행이 완료되었어요
            </h2>
            <p className="mt-3 whitespace-pre-line text-[0.96rem] font-bold leading-7 text-[var(--yd-text-soft)]">
              {`${issuedQuestTitle}\n일과가 아이에게 발행되었어요.`}
            </p>
            <button
              type="button"
              onClick={() => setIssuedQuestTitle('')}
              className="mt-6 w-full rounded-[14px] border border-[rgba(240,207,76,0.35)] bg-[linear-gradient(180deg,#ffe46d_0%,#f0cf4c_100%)] px-4 py-3 text-[0.95rem] font-black text-[var(--yd-text)] shadow-[0_12px_24px_rgba(209,165,42,0.22)]"
            >
              확인
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default ParentQuestPage;
