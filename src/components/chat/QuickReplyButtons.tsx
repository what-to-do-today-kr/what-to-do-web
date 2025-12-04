import { cn } from '@/lib/utils';
import { QuickReplyOption } from '@/types/chat';
import { Battery, BatteryLow, BatteryMedium, BatteryFull, Zap } from 'lucide-react';

interface QuickReplyButtonsProps {
  options: QuickReplyOption[];
  onSelect: (option: QuickReplyOption) => void;
  type?: 'default' | 'energy' | 'mood' | 'goal';
  multiSelect?: boolean;
  selectedValues?: (string | number)[];
}

const energyIcons = [BatteryLow, BatteryLow, BatteryMedium, BatteryFull, Zap];

const moodEmojis: Record<string, string> = {
  bored: '😐',
  anxious: '😰',
  calm: '😌',
  happy: '😊',
  tired: '😴',
};

const goalEmojis: Record<string, string> = {
  achievement: '🏆',
  rest: '🛋️',
  fun: '🎉',
};

export function QuickReplyButtons({
  options,
  onSelect,
  type = 'default',
  multiSelect = false,
  selectedValues = [],
}: QuickReplyButtonsProps) {
  const getButtonStyle = (option: QuickReplyOption) => {
    const isSelected = selectedValues.includes(option.value);
    
    if (type === 'energy') {
      const level = option.value as number;
      return cn(
        'flex items-center gap-2 px-4 py-3 rounded-2xl border-2 transition-all duration-200',
        isSelected
          ? `bg-energy-${level} border-energy-${level} shadow-button scale-[1.02]`
          : 'bg-card border-border hover:border-primary/30 hover:shadow-soft'
      );
    }

    if (type === 'mood') {
      const mood = option.value as string;
      return cn(
        'flex items-center gap-2 px-4 py-3 rounded-2xl border-2 transition-all duration-200',
        isSelected
          ? `bg-chip-${mood} border-chip-${mood} shadow-button scale-[1.02]`
          : 'bg-card border-border hover:border-primary/30 hover:shadow-soft'
      );
    }

    if (type === 'goal') {
      const goal = option.value as string;
      return cn(
        'flex items-center gap-2 px-4 py-3 rounded-2xl border-2 transition-all duration-200',
        isSelected
          ? `bg-goal-${goal} border-goal-${goal} shadow-button scale-[1.02]`
          : 'bg-card border-border hover:border-primary/30 hover:shadow-soft'
      );
    }

    return cn(
      'px-4 py-3 rounded-2xl border-2 transition-all duration-200',
      isSelected
        ? 'bg-primary border-primary text-primary-foreground shadow-button scale-[1.02]'
        : 'bg-card border-border hover:border-primary/30 hover:shadow-soft'
    );
  };

  return (
    <div className="flex flex-wrap gap-2 animate-slide-up">
      {options.map((option, index) => {
        const EnergyIcon = type === 'energy' ? energyIcons[index] : null;
        
        return (
          <button
            key={option.id}
            onClick={() => onSelect(option)}
            className={getButtonStyle(option)}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            {type === 'energy' && EnergyIcon && (
              <EnergyIcon className="w-5 h-5" />
            )}
            {type === 'mood' && (
              <span className="text-lg">{moodEmojis[option.value as string]}</span>
            )}
            {type === 'goal' && (
              <span className="text-lg">{goalEmojis[option.value as string]}</span>
            )}
            <span className="font-medium">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
