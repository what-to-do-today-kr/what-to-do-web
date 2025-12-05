import { useState } from 'react';
import { Send } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HelperChip {
  label: string;
  value: string;
}

interface TextInputProps {
  placeholder?: string;
  onSubmit: (value: string) => void;
  disabled?: boolean;
  helperChips?: HelperChip[];
}

export function TextInput({ 
  placeholder = '메시지를 입력하세요...', 
  onSubmit, 
  disabled,
  helperChips = []
}: TextInputProps) {
  const [value, setValue] = useState('');

  const handleSubmit = () => {
    if (value.trim() && !disabled) {
      onSubmit(value.trim());
      setValue('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleChipClick = (chipValue: string) => {
    if (value.trim()) {
      setValue(prev => `${prev}, ${chipValue}`);
    } else {
      setValue(chipValue);
    }
  };

  return (
    <div className="space-y-2 animate-slide-up">
      {/* Helper chips */}
      {helperChips.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {helperChips.map((chip, index) => (
            <button
              key={chip.value}
              onClick={() => handleChipClick(chip.value)}
              className={cn(
                'px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200',
                'bg-secondary/50 text-secondary-foreground border border-border/50',
                'hover:bg-secondary hover:border-primary/30 hover:scale-105',
                'active:scale-95'
              )}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {chip.label}
            </button>
          ))}
        </div>
      )}
      
      {/* Input field */}
      <div className="flex items-center gap-2 p-2 bg-card rounded-2xl border border-border shadow-soft">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          className={cn(
            'flex-1 px-4 py-3 bg-transparent outline-none text-foreground placeholder:text-muted-foreground',
            disabled && 'opacity-50 cursor-not-allowed'
          )}
        />
        <button
          onClick={handleSubmit}
          disabled={!value.trim() || disabled}
          className={cn(
            'p-3 rounded-xl transition-all duration-200',
            value.trim() && !disabled
              ? 'bg-primary text-primary-foreground shadow-button hover:scale-105 active:scale-95'
              : 'bg-muted text-muted-foreground cursor-not-allowed'
          )}
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
