import { cn } from '@/lib/utils';
import { QuickReplyOption } from '@/types/chat';
import { Moon, CloudMoon, Sun, Sunrise, Zap } from 'lucide-react';

interface QuickReplyButtonsProps {
  options: QuickReplyOption[];
  onSelect: (option: QuickReplyOption) => void;
  type?: 'default' | 'energy' | 'mood' | 'goal';
  multiSelect?: boolean;
  selectedValues?: (string | number)[];
}

// Energy icons from low to high
const energyIcons = [Moon, CloudMoon, Sun, Sunrise, Zap];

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
  const getButtonStyle = (option: QuickReplyOption, index: number) => {
    const isSelected = selectedValues.includes(option.value);
    const baseClasses = 'flex items-center gap-2 px-4 py-3 rounded-2xl border-2 chip-interactive';
    
    if (type === 'energy') {
      const level = option.value as number;
      // Energy colors: cold (blue) → neutral (mint) → warm (orange)
      const energyColors = [
        'bg-energy-1 border-energy-1',
        'bg-energy-2 border-energy-2', 
        'bg-energy-3 border-energy-3',
        'bg-energy-4 border-energy-4',
        'bg-energy-5 border-energy-5',
      ];
      
      return cn(
        baseClasses,
        isSelected
          ? `${energyColors[level - 1]} text-foreground shadow-button scale-[1.02]`
          : 'bg-card border-border hover:border-primary/40 hover:shadow-soft'
      );
    }

    if (type === 'mood') {
      const mood = option.value as string;
      const moodColors: Record<string, string> = {
        bored: 'bg-chip-bored border-chip-bored',
        anxious: 'bg-chip-anxious border-chip-anxious',
        calm: 'bg-chip-calm border-chip-calm',
        happy: 'bg-chip-happy border-chip-happy',
        tired: 'bg-chip-tired border-chip-tired',
      };
      
      return cn(
        baseClasses,
        isSelected
          ? `${moodColors[mood]} text-foreground shadow-button scale-[1.02]`
          : 'bg-card border-border hover:border-primary/40 hover:shadow-soft'
      );
    }

    if (type === 'goal') {
      const goal = option.value as string;
      const goalColors: Record<string, string> = {
        achievement: 'bg-goal-achievement border-goal-achievement',
        rest: 'bg-goal-rest border-goal-rest',
        fun: 'bg-goal-fun border-goal-fun',
      };
      
      return cn(
        baseClasses,
        isSelected
          ? `${goalColors[goal]} text-foreground shadow-button scale-[1.02]`
          : 'bg-card border-border hover:border-primary/40 hover:shadow-soft'
      );
    }

    return cn(
      baseClasses,
      isSelected
        ? 'bg-primary border-primary text-primary-foreground shadow-button scale-[1.02]'
        : 'bg-card border-border hover:border-primary/40 hover:shadow-soft'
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
            className={getButtonStyle(option, index)}
            style={{ animationDelay: `${index * 60}ms` }}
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
            <span className="font-medium text-sm">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
