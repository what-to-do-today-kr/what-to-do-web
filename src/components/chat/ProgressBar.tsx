import { cn } from '@/lib/utils';
import { ConversationStep } from '@/types/chat';

interface ProgressBarProps {
  currentStep: ConversationStep;
}

const steps: ConversationStep[] = ['energy', 'time-environment', 'mood', 'goal', 'constraints'];
const stepLabels = ['에너지', '시간/환경', '기분', '목표', '제약'];

export function ProgressBar({ currentStep }: ProgressBarProps) {
  const currentIndex = steps.indexOf(currentStep);
  const isComplete = currentStep === 'confirmation' || currentStep === 'results' || currentStep === 'loading';
  
  if (currentStep === 'greeting') return null;

  return (
    <div className="px-4 py-3 animate-fade-in">
      <div className="flex items-center justify-between mb-2">
        {steps.map((step, index) => {
          const isActive = index === currentIndex;
          const isPast = index < currentIndex || isComplete;
          
          return (
            <div key={step} className="flex flex-col items-center flex-1">
              <div
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300',
                  isPast && 'bg-primary text-primary-foreground',
                  isActive && 'bg-primary text-primary-foreground scale-110 shadow-button',
                  !isPast && !isActive && 'bg-muted text-muted-foreground'
                )}
              >
                {isPast && !isActive ? '✓' : index + 1}
              </div>
              <span
                className={cn(
                  'text-xs mt-1 transition-colors duration-300',
                  isActive ? 'text-primary font-semibold' : 'text-muted-foreground'
                )}
              >
                {stepLabels[index]}
              </span>
            </div>
          );
        })}
      </div>
      <div className="h-1 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-primary transition-all duration-500 ease-out rounded-full"
          style={{
            width: isComplete ? '100%' : `${((currentIndex + 1) / steps.length) * 100}%`,
          }}
        />
      </div>
    </div>
  );
}
