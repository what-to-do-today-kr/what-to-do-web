import { useState, useCallback, useRef } from 'react';
import { 
  Message, ConversationStep, UserInputs, QuickReplyOption, 
  ActivityRecommendation, MoodType, GoalType, 
  TimeType, EnvironmentType, BudgetType, CompanionType 
} from '@/types/chat';

const generateId = () => Math.random().toString(36).substring(2, 9);

const ENERGY_OPTIONS: QuickReplyOption[] = [
  { id: 'e1', label: '1점 - 매우 지침', value: 1 },
  { id: 'e2', label: '2점 - 조금 지침', value: 2 },
  { id: 'e3', label: '3점 - 보통', value: 3 },
  { id: 'e4', label: '4점 - 활발', value: 4 },
  { id: 'e5', label: '5점 - 매우 활발', value: 5 },
];

const MOOD_OPTIONS: QuickReplyOption[] = [
  { id: 'm1', label: '심심함/지루함', value: 'bored' },
  { id: 'm2', label: '불안함/초조함', value: 'anxious' },
  { id: 'm3', label: '편안함/차분함', value: 'calm' },
  { id: 'm4', label: '행복함/기쁨', value: 'happy' },
  { id: 'm5', label: '피곤함/무기력', value: 'tired' },
];

const GOAL_OPTIONS: QuickReplyOption[] = [
  { id: 'g1', label: '🏆 성취감/숙달', value: 'achievement' },
  { id: 'g2', label: '🛋️ 단순 휴식/재충전', value: 'rest' },
  { id: 'g3', label: '🎉 재미/강한 자극', value: 'fun' },
  { id: 'g4', label: '👥 사회적 연결', value: 'social' },
  { id: 'g5', label: '📚 새로운 배움', value: 'learning' },
];

const TIME_OPTIONS: QuickReplyOption[] = [
  { id: 't1', label: '⏱️ 30분', value: '30min' },
  { id: 't2', label: '🕐 1시간', value: '1hour' },
  { id: 't3', label: '🕑 2시간', value: '2hours' },
  { id: 't4', label: '🕒 3시간 이상', value: '3hours-plus' },
];

const ENVIRONMENT_OPTIONS: QuickReplyOption[] = [
  { id: 'env1', label: '🏠 집', value: 'home' },
  { id: 'env2', label: '☕ 카페', value: 'cafe' },
  { id: 'env3', label: '🏢 회사/사무실', value: 'office' },
  { id: 'env4', label: '🌳 야외', value: 'outdoor' },
];

const BUDGET_OPTIONS: QuickReplyOption[] = [
  { id: 'b1', label: '💸 무료', value: 'free' },
  { id: 'b2', label: '💰 1만원 미만', value: 'under-10k' },
  { id: 'b3', label: '💳 3만원 이하', value: 'under-30k' },
  { id: 'b4', label: '💎 3만원 이상', value: 'over-30k' },
];

const COMPANION_OPTIONS: QuickReplyOption[] = [
  { id: 'c1', label: '👤 혼자', value: 'alone' },
  { id: 'c2', label: '👥 친구와', value: 'friend' },
  { id: 'c3', label: '👨‍👩‍👧 가족과', value: 'family' },
  { id: 'c4', label: '💑 연인과', value: 'partner' },
];

const energyLabels: Record<number, string> = {
  1: '매우 지침',
  2: '조금 지침',
  3: '보통',
  4: '활발',
  5: '매우 활발',
};

const moodLabels: Record<string, string> = {
  bored: '심심하고 지루한',
  anxious: '불안하고 초조한',
  calm: '편안하고 차분한',
  happy: '행복하고 기쁜',
  tired: '피곤하고 무기력한',
};

const goalLabels: Record<string, string> = {
  achievement: '성취감/숙달',
  rest: '단순 휴식/재충전',
  fun: '재미/강한 자극',
  social: '사회적 연결',
  learning: '새로운 배움',
};

const timeLabels: Record<string, string> = {
  '30min': '30분',
  '1hour': '1시간',
  '2hours': '2시간',
  '3hours-plus': '3시간 이상',
};

const environmentLabels: Record<string, string> = {
  home: '집',
  cafe: '카페',
  office: '회사/사무실',
  outdoor: '야외',
};

const budgetLabels: Record<string, string> = {
  free: '무료',
  'under-10k': '1만원 미만',
  'under-30k': '3만원 이하',
  'over-30k': '3만원 이상',
};

const companionLabels: Record<string, string> = {
  alone: '혼자',
  friend: '친구와',
  family: '가족과',
  partner: '연인과',
};

// Dynamic messages based on user inputs - Context awareness
const getBotMessage = (step: ConversationStep, inputs: UserInputs): string => {
  switch (step) {
    case 'greeting':
      return '안녕하세요! 저는 당신의 여가 시간을 도와드릴 심리 기반 활동 큐레이터예요 🌟\n\n오늘 자유 시간에 뭘 해야 할지 고민되시나요?\n\n**딱 5가지 질문**에만 답해주시면, 꼭 맞는 **활동 3가지**를 추천해드릴게요!';
    
    case 'energy':
      return '첫 번째 질문이에요 💪\n\n지금 활동에 투자할 수 있는 **신체적/정신적 에너지**는 어느 정도인가요?';
    
    case 'time-environment':
      const energyLevel = inputs.energyLevel || 3;
      const energyText = energyLabels[energyLevel];
      const energyComment = energyLevel <= 2 
        ? '정신적 자원을 아껴야겠네요.' 
        : energyLevel >= 4 
          ? '에너지가 충분하시네요!' 
          : '적당한 에너지 수준이네요.';
      return `에너지 **${energyLevel}점(${energyText})**이시군요. ${energyComment}\n\n두 번째 질문입니다 ⏰\n활동에 투자할 수 있는 **시간**과 **현재 환경**을 각각 선택해주세요.`;
    
    case 'mood':
      const timeText = inputs.timeEnvironment ? timeLabels[inputs.timeEnvironment.time] : '';
      const envText = inputs.timeEnvironment ? environmentLabels[inputs.timeEnvironment.environment] : '';
      return `**${timeText}**, **${envText}**에서 활동하시는군요!\n\n세 번째 질문이에요 🎭\n지금의 **지배적인 기분**은 무엇인가요?`;
    
    case 'goal':
      const moodText = inputs.currentMood ? moodLabels[inputs.currentMood] : '';
      return `${moodText} 기분이시군요.\n\n거의 다 왔어요! 네 번째 질문입니다 🎯\n오늘 활동을 통해 얻고 싶은 **만족감의 종류**를 하나 선택해주세요.`;
    
    case 'constraints':
      const goalText = inputs.activityGoal ? goalLabels[inputs.activityGoal] : '';
      return `**${goalText}**을(를) 원하시는군요!\n\n마지막 질문이에요! 🎉\n오늘 활동의 **예산**과 **함께할 사람**을 각각 선택해주세요.`;
    
    case 'confirmation':
      return '입력하신 정보를 확인해주세요!';
    
    case 'loading':
      return '잠시만 기다려주세요... 당신에게 딱 맞는 활동을 찾고 있어요! ✨';
    
    case 'results':
      return '당신의 상태에 맞춘 활동 3가지를 추천드려요! 🎁';
    
    default:
      return '';
  }
};

// Mock recommendations for demo
const getMockRecommendations = (inputs: UserInputs): ActivityRecommendation[] => {
  const recommendations: ActivityRecommendation[] = [];
  
  if (inputs.energyLevel && inputs.energyLevel <= 2) {
    recommendations.push({
      id: 1,
      name: '음악과 함께 15분 명상',
      reason: `낮은 에너지(${inputs.energyLevel}점)와 ${inputs.activityGoal === 'rest' ? '휴식' : '재충전'} 목표에 적합해요. ${inputs.currentMood === 'bored' ? '심심함을 차분함으로 전환하는 데 도움이 돼요.' : '마음을 가라앉히는 데 좋아요.'}`,
      duration: '15분',
      icon: '🧘',
    });
    recommendations.push({
      id: 2,
      name: '따뜻한 차 마시며 창밖 보기',
      reason: `${inputs.timeEnvironment?.environment === 'home' ? '집에서' : '실내에서'} 에너지를 고갈시키지 않는 최저 노력 활동이에요.`,
      duration: '20분',
      icon: '🍵',
    });
    recommendations.push({
      id: 3,
      name: '좋아하는 유튜브 채널 탐색',
      reason: '가볍게 즐기면서 새로운 관심사를 발견할 수 있어요.',
      duration: '30분',
      icon: '📺',
    });
  } else if (inputs.energyLevel && inputs.energyLevel >= 4) {
    recommendations.push({
      id: 1,
      name: '30분 홈트레이닝',
      reason: `높은 에너지(${inputs.energyLevel}점)를 활용해 ${inputs.activityGoal === 'achievement' ? '성취감을 느낄 수 있는' : '건강한'} 활동이에요.`,
      duration: '30분',
      icon: '💪',
    });
    recommendations.push({
      id: 2,
      name: '새로운 레시피 요리하기',
      reason: inputs.activityGoal === 'fun' ? '재미있는 도전으로 맛있는 결과물도 얻을 수 있어요!' : '집중력을 발휘하며 만족스러운 결과를 얻을 수 있어요.',
      duration: '1시간',
      icon: '👨‍🍳',
    });
    recommendations.push({
      id: 3,
      name: '온라인 강의 한 챕터 듣기',
      reason: '자기계발을 통해 성취감을 느낄 수 있는 시간이에요.',
      duration: '45분',
      icon: '📚',
    });
  } else {
    recommendations.push({
      id: 1,
      name: '동네 산책 15분',
      reason: `적당한 에너지 수준에서 ${inputs.currentMood === 'anxious' ? '마음을 진정시키고' : '기분 전환을 하기에'} 좋은 활동이에요.`,
      duration: '15분',
      icon: '🚶',
    });
    recommendations.push({
      id: 2,
      name: '좋아하는 음악 들으며 정리하기',
      reason: inputs.activityGoal === 'achievement' ? '작은 성취감을 느끼면서 환경도 정돈할 수 있어요.' : '가벼운 활동으로 기분 전환이 돼요.',
      duration: '30분',
      icon: '🎵',
    });
    recommendations.push({
      id: 3,
      name: '친구에게 안부 메시지 보내기',
      reason: '짧은 시간에 사회적 연결감을 느낄 수 있는 따뜻한 활동이에요.',
      duration: '5분',
      icon: '💬',
    });
  }

  return recommendations;
};

const initialInputs: UserInputs = {
  energyLevel: null,
  timeEnvironment: null,
  currentMood: null,
  activityGoal: null,
  constraints: null,
};

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: generateId(),
      role: 'bot',
      content: getBotMessage('greeting', initialInputs),
      timestamp: new Date(),
    },
    {
      id: generateId(),
      role: 'bot',
      content: getBotMessage('energy', initialInputs),
      timestamp: new Date(),
    }
  ]);
  const [currentStep, setCurrentStep] = useState<ConversationStep>('energy');
  const [userInputs, setUserInputs] = useState<UserInputs>(initialInputs);
  const [isTyping, setIsTyping] = useState(false);
  const [recommendations, setRecommendations] = useState<ActivityRecommendation[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    setTimeout(() => {
      scrollRef.current?.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }, 100);
  }, []);

  const addBotMessage = useCallback((step: ConversationStep, inputs: UserInputs) => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: generateId(),
          role: 'bot',
          content: getBotMessage(step, inputs),
          timestamp: new Date(),
        },
      ]);
      setIsTyping(false);
      setCurrentStep(step);
      scrollToBottom();
    }, 800);
  }, [scrollToBottom]);

  const addUserMessage = useCallback((content: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: generateId(),
        role: 'user',
        content,
        timestamp: new Date(),
      },
    ]);
    scrollToBottom();
  }, [scrollToBottom]);

  const handleEnergySelect = useCallback((option: QuickReplyOption) => {
    const value = option.value as number;
    addUserMessage(option.label);
    const newInputs = { ...userInputs, energyLevel: value };
    setUserInputs(newInputs);
    setTimeout(() => addBotMessage('time-environment', newInputs), 500);
  }, [addUserMessage, addBotMessage, userInputs]);

  const handleTimeEnvironmentSubmit = useCallback((time: string, environment: string) => {
    const timeText = timeLabels[time];
    const envText = environmentLabels[environment];
    addUserMessage(`${timeText}, ${envText}`);
    const newInputs = { 
      ...userInputs, 
      timeEnvironment: { 
        time: time as TimeType, 
        environment: environment as EnvironmentType 
      } 
    };
    setUserInputs(newInputs);
    setTimeout(() => addBotMessage('mood', newInputs), 500);
  }, [addUserMessage, addBotMessage, userInputs]);

  const handleMoodSelect = useCallback((option: QuickReplyOption) => {
    const value = option.value as MoodType;
    addUserMessage(option.label);
    const newInputs = { ...userInputs, currentMood: value };
    setUserInputs(newInputs);
    setTimeout(() => addBotMessage('goal', newInputs), 500);
  }, [addUserMessage, addBotMessage, userInputs]);

  const handleGoalSelect = useCallback((option: QuickReplyOption) => {
    const value = option.value as GoalType;
    const label = GOAL_OPTIONS.find((o) => o.value === value)?.label || '';
    addUserMessage(label);
    const newInputs = { ...userInputs, activityGoal: value };
    setUserInputs(newInputs);
    setTimeout(() => addBotMessage('constraints', newInputs), 500);
  }, [addUserMessage, addBotMessage, userInputs]);

  const handleConstraintsSubmit = useCallback((budget: string, companion: string) => {
    const budgetText = budgetLabels[budget];
    const companionText = companionLabels[companion];
    addUserMessage(`${budgetText}, ${companionText}`);
    const newInputs = { 
      ...userInputs, 
      constraints: { 
        budget: budget as BudgetType, 
        companion: companion as CompanionType 
      } 
    };
    setUserInputs(newInputs);
    setTimeout(() => {
      setCurrentStep('confirmation');
      scrollToBottom();
    }, 500);
  }, [addUserMessage, scrollToBottom, userInputs]);

  const handleConfirm = useCallback(() => {
    addUserMessage('네, 맞아요!');
    setCurrentStep('loading');
    scrollToBottom();
    
    setTimeout(() => {
      const recs = getMockRecommendations(userInputs);
      setRecommendations(recs);
      setCurrentStep('results');
      setMessages((prev) => [
        ...prev,
        {
          id: generateId(),
          role: 'bot',
          content: getBotMessage('results', userInputs),
          timestamp: new Date(),
        },
      ]);
      scrollToBottom();
    }, 2000);
  }, [userInputs, addUserMessage, scrollToBottom]);

  const handleEdit = useCallback(() => {
    addUserMessage('수정할게요');
    const emptyInputs = { ...initialInputs };
    setUserInputs(emptyInputs);
    setTimeout(() => addBotMessage('energy', emptyInputs), 500);
  }, [addUserMessage, addBotMessage]);

  const resetChat = useCallback(() => {
    const emptyInputs = { ...initialInputs };
    setMessages([
      {
        id: generateId(),
        role: 'bot',
        content: getBotMessage('greeting', emptyInputs),
        timestamp: new Date(),
      },
      {
        id: generateId(),
        role: 'bot',
        content: getBotMessage('energy', emptyInputs),
        timestamp: new Date(),
      }
    ]);
    setCurrentStep('energy');
    setUserInputs(emptyInputs);
    setRecommendations([]);
  }, []);

  return {
    messages,
    currentStep,
    userInputs,
    isTyping,
    recommendations,
    scrollRef,
    energyOptions: ENERGY_OPTIONS,
    moodOptions: MOOD_OPTIONS,
    goalOptions: GOAL_OPTIONS,
    timeOptions: TIME_OPTIONS,
    environmentOptions: ENVIRONMENT_OPTIONS,
    budgetOptions: BUDGET_OPTIONS,
    companionOptions: COMPANION_OPTIONS,
    handleEnergySelect,
    handleTimeEnvironmentSubmit,
    handleMoodSelect,
    handleGoalSelect,
    handleConstraintsSubmit,
    handleConfirm,
    handleEdit,
    resetChat,
  };
}
