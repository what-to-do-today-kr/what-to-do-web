import { useChat } from '@/hooks/useChat';
import { ChatHeader } from '@/components/chat/ChatHeader';
import { ProgressBar } from '@/components/chat/ProgressBar';
import { ChatBubble } from '@/components/chat/ChatBubble';
import { TypingIndicator } from '@/components/chat/TypingIndicator';
import { QuickReplyButtons } from '@/components/chat/QuickReplyButtons';
import { TextInput } from '@/components/chat/TextInput';
import { ConfirmationCard } from '@/components/chat/ConfirmationCard';
import { RecommendationList } from '@/components/chat/RecommendationCard';
import { Loader2 } from 'lucide-react';

const Index = () => {
  const {
    messages,
    currentStep,
    userInputs,
    isTyping,
    recommendations,
    selectedGoals,
    scrollRef,
    energyOptions,
    moodOptions,
    goalOptions,
    handleEnergySelect,
    handleTimeEnvironmentSubmit,
    handleMoodSelect,
    handleGoalSelect,
    handleGoalConfirm,
    handleConstraintsSubmit,
    handleConfirm,
    handleEdit,
    resetChat,
  } = useChat();

  const renderInput = () => {
    if (isTyping || currentStep === 'greeting' || currentStep === 'loading' || currentStep === 'results') {
      return null;
    }

    switch (currentStep) {
      case 'energy':
        return (
          <QuickReplyButtons
            options={energyOptions}
            onSelect={handleEnergySelect}
            type="energy"
          />
        );

      case 'time-environment':
        return (
          <TextInput
            placeholder="시간과 장소를 입력해주세요"
            onSubmit={handleTimeEnvironmentSubmit}
            helperChips={[
              { label: '🏠 집', value: '집' },
              { label: '☕ 카페', value: '카페' },
              { label: '🏢 회사', value: '회사' },
              { label: '🌳 야외', value: '야외' },
              { label: '30분', value: '30분' },
              { label: '1시간', value: '1시간' },
              { label: '2시간', value: '2시간' },
            ]}
          />
        );

      case 'mood':
        return (
          <QuickReplyButtons
            options={moodOptions}
            onSelect={handleMoodSelect}
            type="mood"
          />
        );

      case 'goal':
        return (
          <div className="space-y-3">
            <QuickReplyButtons
              options={goalOptions}
              onSelect={handleGoalSelect}
              type="goal"
              multiSelect
              selectedValues={selectedGoals}
            />
            {selectedGoals.length > 0 && (
              <button
                onClick={handleGoalConfirm}
                className="w-full py-3 px-4 rounded-xl bg-primary text-primary-foreground font-semibold shadow-button hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 animate-fade-in"
              >
                선택 완료 ({selectedGoals.length}개)
              </button>
            )}
          </div>
        );

      case 'constraints':
        return (
          <TextInput
            placeholder="예산과 함께할 사람을 입력해주세요"
            onSubmit={handleConstraintsSubmit}
            helperChips={[
              { label: '👤 혼자', value: '혼자' },
              { label: '👥 친구랑', value: '친구랑' },
              { label: '👨‍👩‍👧 가족과', value: '가족과' },
              { label: '💸 무료', value: '무료' },
              { label: '💰 1만원 미만', value: '1만원 미만' },
              { label: '💳 3만원 이하', value: '3만원 이하' },
            ]}
          />
        );

      case 'confirmation':
        return (
          <ConfirmationCard
            inputs={userInputs}
            onConfirm={handleConfirm}
            onEdit={handleEdit}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background max-w-lg mx-auto">
      <ChatHeader onReset={resetChat} />
      <ProgressBar currentStep={currentStep} />

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 py-4 space-y-4"
      >
        {messages.map((message, index) => (
          <ChatBubble
            key={message.id}
            message={message}
            isLatest={index === messages.length - 1}
          />
        ))}

        {isTyping && <TypingIndicator />}

        {currentStep === 'loading' && (
          <div className="flex justify-center py-8 animate-fade-in">
            <div className="flex items-center gap-3 text-primary">
              <Loader2 className="w-6 h-6 animate-spin" />
              <span className="font-medium">맞춤 활동을 찾는 중...</span>
            </div>
          </div>
        )}

        {currentStep === 'results' && recommendations.length > 0 && (
          <div className="py-2">
            <RecommendationList recommendations={recommendations} />
            <button
              onClick={resetChat}
              className="w-full mt-4 py-3 px-4 rounded-xl border-2 border-primary text-primary font-semibold hover:bg-primary/5 transition-all duration-200 animate-slide-up"
              style={{ animationDelay: '500ms' }}
            >
              다시 시작하기
            </button>
          </div>
        )}
      </div>

      <div className="sticky bottom-0 bg-background/80 backdrop-blur-lg border-t border-border/50 p-4">
        {renderInput()}
      </div>
    </div>
  );
};

export default Index;
