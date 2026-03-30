import { useEffect, useState } from 'react';
import {
  createParentQuestFromTemplate,
  getParentQuestTemplates,
  type ParentQuestTemplateItem,
} from '@/api/quest.ts';
import backIcon from '@/assets/icons/back.svg';
import TopBar from '@/components/common/TopBar.tsx';
import ParentQuestTemplateCreateModal from '@/components/quest/ParentQuestTemplateCreateModal.tsx';
import {
  parentQuestCategories,
  parseParentQuestCategory,
  toParentQuestTemplateCategoryQuery,
  type ParentQuestCategory,
  type ParentQuestTemplate,
} from '@/constants/parentQuest.ts';

interface ParentQuestTemplatePageProps {
  childId: number;
  onBack?: () => void;
  onUseTemplate?: (template: ParentQuestTemplate) => void;
}

const formatReward = (value: number) => `${value.toLocaleString('ko-KR')}원`;

const mapQuestTemplate = (template: ParentQuestTemplateItem): ParentQuestTemplate => ({
  id: template.questId,
  title: template.name,
  category: parseParentQuestCategory(template.category),
  description: '',
  reward: template.reward,
});

const ParentQuestTemplatePage = ({ childId, onBack, onUseTemplate }: ParentQuestTemplatePageProps) => {
  const [selectedCategory, setSelectedCategory] = useState<ParentQuestCategory>('housework');
  const [templates, setTemplates] = useState<ParentQuestTemplate[]>([]);
  const [activeTemplate, setActiveTemplate] = useState<ParentQuestTemplate | null>(null);
  const [draftContent, setDraftContent] = useState('');
  const [draftReward, setDraftReward] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let isMounted = true;

    const fetchTemplates = async () => {
      try {
        setIsLoading(true);
        setErrorMessage('');

        const response = await getParentQuestTemplates(
          toParentQuestTemplateCategoryQuery(selectedCategory)
        );

        if (!isMounted) {
          return;
        }

        setTemplates(response.data.questTemplates.map(mapQuestTemplate));
      } catch {
        if (!isMounted) {
          return;
        }

        setTemplates([]);
        setErrorMessage('일과 템플릿을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void fetchTemplates();

    return () => {
      isMounted = false;
    };
  }, [selectedCategory]);

  const handleOpenCreateModal = (template: ParentQuestTemplate) => {
    setActiveTemplate(template);
    setDraftContent('');
    setDraftReward(String(template.reward));
    setErrorMessage('');
  };

  const handleCloseCreateModal = () => {
    setActiveTemplate(null);
    setDraftContent('');
    setDraftReward('');
    setErrorMessage('');
  };

  const handleSubmitCreateModal = async () => {
    if (!activeTemplate) {
      return;
    }

    const trimmedContent = draftContent.trim();
    const parsedReward = Number(draftReward);

    if (!trimmedContent || !Number.isFinite(parsedReward) || parsedReward <= 0) {
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMessage('');

      const response = await createParentQuestFromTemplate(childId, activeTemplate.id, {
        content: trimmedContent,
        reward: parsedReward,
      });

      onUseTemplate?.({
        id: response.data.parentQuestId,
        title: response.data.name,
        category: parseParentQuestCategory(response.data.category),
        description: response.data.content,
        reward: response.data.reward,
      });

      handleCloseCreateModal();
    } catch {
      setErrorMessage('템플릿으로 일과를 생성하지 못했어요. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f6f2]">
      <TopBar
        title="일과 템플릿"
        compact
        leftSlot={
          <button
            type="button"
            onClick={onBack}
            aria-label="뒤로가기"
            className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5"
          >
            <img src={backIcon} alt="" className="h-6 w-6 object-contain" />
          </button>
        }
      />

      <main className="mx-auto max-w-[430px] px-4 pb-8 pt-2">
        <div className="flex flex-wrap gap-2">
          {parentQuestCategories.map((category) => {
            const isActive = category.key === selectedCategory;

            return (
              <button
                key={category.key}
                type="button"
                onClick={() => setSelectedCategory(category.key)}
                className={`rounded-full border px-4 py-2 text-[0.83rem] font-bold transition ${
                  isActive
                    ? 'border-[#ffe46d] bg-[#ffe46d] text-[#5a4220]'
                    : 'border-[rgba(63,44,28,0.16)] bg-white text-[var(--yd-text-soft)]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <section className="mt-10 space-y-5">
          {isLoading ? (
            <div className="rounded-[20px] border border-[rgba(63,44,28,0.16)] bg-white px-4 py-6 text-center text-[0.92rem] font-bold text-[var(--yd-text-soft)] shadow-[0_10px_20px_rgba(121,90,32,0.05)]">
              템플릿을 불러오는 중이에요.
            </div>
          ) : templates.length > 0 ? (
            templates.map((template) => (
              <article
                key={template.id}
                className="rounded-[20px] border border-[rgba(63,44,28,0.16)] bg-white px-4 py-4 shadow-[0_10px_20px_rgba(121,90,32,0.05)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="text-[1rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
                      {template.title}
                    </h2>
                    <p className="mt-1 text-[0.72rem] font-semibold text-[var(--yd-text-soft)]">
                      기본 보상 - {formatReward(template.reward)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenCreateModal(template)}
                    className="shrink-0 rounded-[8px] bg-[#ffe13a] px-3 py-2 text-[0.76rem] font-black text-[var(--yd-text)]"
                  >
                    사용하기
                  </button>
                </div>
              </article>
            ))
          ) : (
            <div className="rounded-[20px] border border-[rgba(63,44,28,0.16)] bg-white px-4 py-6 text-center text-[0.92rem] font-bold text-[var(--yd-text-soft)] shadow-[0_10px_20px_rgba(121,90,32,0.05)]">
              아직 등록된 템플릿이 없어요.
            </div>
          )}
        </section>
      </main>

      <ParentQuestTemplateCreateModal
        open={Boolean(activeTemplate)}
        content={draftContent}
        reward={draftReward}
        isSubmitting={isSubmitting}
        onContentChange={setDraftContent}
        onRewardChange={setDraftReward}
        onClose={handleCloseCreateModal}
        onSubmit={() => {
          void handleSubmitCreateModal();
        }}
      />

      {errorMessage ? (
        <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-4">
          <p className="rounded-full bg-[rgba(31,26,20,0.88)] px-4 py-2 text-sm font-semibold text-white">
            {errorMessage}
          </p>
        </div>
      ) : null}
    </div>
  );
};

export default ParentQuestTemplatePage;
