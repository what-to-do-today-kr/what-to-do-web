import { useState } from 'react';
import { cn } from '@/lib/utils';
import { QuickReplyOption } from '@/types/chat';

interface DualSelectInputProps {
  categoryA: {
    title: string;
    options: QuickReplyOption[];
  };
  categoryB: {
    title: string;
    options: QuickReplyOption[];
  };
  onSubmit: (valueA: string, valueB: string) => void;
}

export function DualSelectInput({ categoryA, categoryB, onSubmit }: DualSelectInputProps) {
  const [selectedA, setSelectedA] = useState<string | null>(null);
  const [selectedB, setSelectedB] = useState<string | null>(null);

  const canSubmit = selectedA !== null && selectedB !== null;

  const handleSubmit = () => {
    if (canSubmit) {
      onSubmit(selectedA!, selectedB!);
    }
  };

  return (
    <div className="space-y-4 animate-slide-up">
      {/* Category A */}
      <div className="space-y-2">
        <p className="text-sm font-medium text-muted-foreground">{categoryA.title}</p>
        <div className="flex flex-wrap gap-2">
          {categoryA.options.map((option, index) => (
            <button
              key={option.id}
              onClick={() => setSelectedA(option.value as string)}
              className={cn(
                'px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                'border-2',
                selectedA === option.value
                  ? 'bg-primary border-primary text-primary-foreground shadow-button scale-[1.02]'
                  : 'bg-card border-border hover:border-primary/30 hover:shadow-soft'
              )}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category B */}
      <div className="space-y-2">
        <p className="text-sm font-medium text-muted-foreground">{categoryB.title}</p>
        <div className="flex flex-wrap gap-2">
          {categoryB.options.map((option, index) => (
            <button
              key={option.id}
              onClick={() => setSelectedB(option.value as string)}
              className={cn(
                'px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                'border-2',
                selectedB === option.value
                  ? 'bg-accent border-accent text-accent-foreground shadow-button scale-[1.02]'
                  : 'bg-card border-border hover:border-accent/30 hover:shadow-soft'
              )}
              style={{ animationDelay: `${(categoryA.options.length + index) * 50}ms` }}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Submit button */}
      <button
        onClick={handleSubmit}
        disabled={!canSubmit}
        className={cn(
          'w-full py-3 px-4 rounded-xl font-semibold transition-all duration-200',
          canSubmit
            ? 'bg-primary text-primary-foreground shadow-button hover:scale-[1.02] active:scale-[0.98]'
            : 'bg-muted text-muted-foreground cursor-not-allowed'
        )}
      >
        {canSubmit ? '선택 완료' : '각 항목에서 1개씩 선택해주세요'}
      </button>
    </div>
  );
}
