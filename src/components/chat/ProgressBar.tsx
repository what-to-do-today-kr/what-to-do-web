import { cn } from '@/lib/utils';
import { ConversationStep } from '@/types/chat';
import { Check } from 'lucide-react';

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
    <div className="px-4 py-3 animate-fade-in bg-gradient-to-b from-background to-transparent">
      <div className="flex items-center justify-between mb-3">
        {steps.map((step, index) => {
          const isActive = index === currentIndex;
          const isPast = index < currentIndex || isComplete;
          
          return (
            <div key={step} className="flex flex-col items-center flex-1 relative">
              {/* Connecting line */}
              {index < steps.length - 1 && (
                <div 
                  className={cn(
                    'absolute top-4 left-1/2 w-full h-0.5 transition-all duration-500',
                    isPast ? 'bg-primary' : 'bg-muted'
                  )}
                />
              )}
              
              {/* Step circle */}
              <div
                className={cn(
                  'relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300',
                  isPast && !isActive && 'bg-primary text-primary-foreground animate-checkmark',
                  isActive && 'bg-primary text-primary-foreground scale-110 shadow-button ring-4 ring-primary/20',
                  !isPast && !isActive && 'bg-muted text-muted-foreground'
                )}
              >
                {isPast && !isActive ? (
                  <Check className="w-4 h-4 animate-scale-in" strokeWidth={3} />
                ) : (
                  index + 1
                )}
              </div>
              
              <span
                className={cn(
                  'text-xs mt-1.5 transition-all duration-300 font-medium',
                  isActive ? 'text-primary' : isPast ? 'text-foreground/70' : 'text-muted-foreground'
                )}
              >
                {stepLabels[index]}
              </span>
            </div>
          );
        })}
      </div>
      
      {/* Progress bar */}
      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary to-primary/80 transition-all duration-500 ease-out rounded-full"
          style={{
            width: isComplete ? '100%' : `${((currentIndex + 1) / steps.length) * 100}%`,
          }}
        />
      </div>
      
      {/* Step counter text */}
      <p className="text-xs text-muted-foreground text-center mt-2">
        {isComplete ? '모든 질문 완료!' : `${currentIndex + 1} / ${steps.length} 단계`}
      </p>
    </div>
  );
}
