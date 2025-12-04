import { useState, useCallback, useRef, useEffect } from 'react';
import { Message, ConversationStep, UserInputs, QuickReplyOption, ActivityRecommendation, MoodType, GoalType } from '@/types/chat';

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
  { id: 'g1', label: '성취감/숙달', value: 'achievement' },
  { id: 'g2', label: '단순 휴식/재충전', value: 'rest' },
  { id: 'g3', label: '재미있는 강한 자극', value: 'fun' },
];

const CONFIRMATION_OPTIONS: QuickReplyOption[] = [
  { id: 'c1', label: '네, 맞아요!', value: 'confirm' },
  { id: 'c2', label: '수정할게요', value: 'edit' },
];

const BOT_MESSAGES: Record<ConversationStep, string> = {
  greeting: '안녕하세요! 저는 당신의 여가 시간을 도와드릴 심리 기반 활동 큐레이터예요 🌟\n\n오늘 자유 시간에 뭘 해야 할지 고민되시나요? 몇 가지 질문에 답해주시면, 딱 맞는 활동 3가지를 추천해 드릴게요!',
  energy: '첫 번째 질문이에요 💪\n\n지금 활동에 투자할 수 있는 **신체적/정신적 에너지**는 어느 정도인가요?',
  'time-environment': '좋아요! 두 번째 질문입니다 ⏰\n\n가지고 계신 **자유 시간**과 **현재 계신 곳(환경)**을 알려주세요.\n\n예: "2시간, 집" 또는 "30분, 카페"',
  mood: '알겠어요! 세 번째 질문이에요 🎭\n\n지금의 **지배적인 기분**은 무엇인가요? 가장 가까운 것을 선택해 주세요.',
  goal: '거의 다 왔어요! 네 번째 질문입니다 🎯\n\n오늘 활동을 통해 얻고 싶은 **만족감의 종류**는 무엇인가요? (1~2가지 선택 가능)',
  constraints: '마지막 질문이에요! 🎉\n\n오늘 활동에 소비할 수 있는 **예산**과 **함께 할 사람 유무**를 알려주세요.\n\n예: "1만 원 미만, 혼자" 또는 "3만 원, 친구랑"',
  confirmation: '입력하신 정보를 확인해주세요!',
  loading: '잠시만 기다려주세요... 당신에게 딱 맞는 활동을 찾고 있어요! ✨',
  results: '당신의 상태에 맞춘 활동 3가지를 추천드려요! 🎁',
};

// Mock recommendations for demo
const getMockRecommendations = (inputs: UserInputs): ActivityRecommendation[] => {
  const recommendations: ActivityRecommendation[] = [];
  
  if (inputs.energyLevel && inputs.energyLevel <= 2) {
    recommendations.push({
      id: 1,
      name: '음악과 함께 15분 명상',
      reason: `낮은 에너지(${inputs.energyLevel}점)와 ${inputs.activityGoal.includes('rest') ? '휴식' : '재충전'} 목표에 적합해요. ${inputs.currentMood === 'bored' ? '심심함을 차분함으로 전환하는 데 도움이 돼요.' : '마음을 가라앉히는 데 좋아요.'}`,
      duration: '15분',
      icon: '🧘',
    });
    recommendations.push({
      id: 2,
      name: '따뜻한 차 마시며 창밖 보기',
      reason: `${inputs.timeEnvironment?.includes('집') ? '집에서' : '실내에서'} 에너지를 고갈시키지 않는 최저 노력 활동이에요.`,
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
      reason: `높은 에너지(${inputs.energyLevel}점)를 활용해 ${inputs.activityGoal.includes('achievement') ? '성취감을 느낄 수 있는' : '건강한'} 활동이에요.`,
      duration: '30분',
      icon: '💪',
    });
    recommendations.push({
      id: 2,
      name: '새로운 레시피 요리하기',
      reason: inputs.activityGoal.includes('fun') ? '재미있는 도전으로 맛있는 결과물도 얻을 수 있어요!' : '집중력을 발휘하며 만족스러운 결과를 얻을 수 있어요.',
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
      reason: inputs.activityGoal.includes('achievement') ? '작은 성취감을 느끼면서 환경도 정돈할 수 있어요.' : '가벼운 활동으로 기분 전환이 돼요.',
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

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: generateId(),
      role: 'bot',
      content: BOT_MESSAGES.greeting,
      timestamp: new Date(),
    },
    {
      id: generateId(),
      role: 'bot',
      content: BOT_MESSAGES.energy,
      timestamp: new Date(),
    }
  ]);
  const [currentStep, setCurrentStep] = useState<ConversationStep>('energy');
  const [userInputs, setUserInputs] = useState<UserInputs>({
    energyLevel: null,
    timeEnvironment: null,
    currentMood: null,
    activityGoal: [],
    constraints: null,
  });
  const [isTyping, setIsTyping] = useState(false);
  const [recommendations, setRecommendations] = useState<ActivityRecommendation[]>([]);
  const [selectedGoals, setSelectedGoals] = useState<GoalType[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    setTimeout(() => {
      scrollRef.current?.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }, 100);
  }, []);

  const addBotMessage = useCallback((step: ConversationStep) => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: generateId(),
          role: 'bot',
          content: BOT_MESSAGES[step],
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
    setUserInputs((prev) => ({ ...prev, energyLevel: value }));
    setTimeout(() => addBotMessage('time-environment'), 500);
  }, [addUserMessage, addBotMessage]);

  const handleTimeEnvironmentSubmit = useCallback((value: string) => {
    addUserMessage(value);
    setUserInputs((prev) => ({ ...prev, timeEnvironment: value }));
    setTimeout(() => addBotMessage('mood'), 500);
  }, [addUserMessage, addBotMessage]);

  const handleMoodSelect = useCallback((option: QuickReplyOption) => {
    const value = option.value as MoodType;
    addUserMessage(option.label);
    setUserInputs((prev) => ({ ...prev, currentMood: value }));
    setTimeout(() => addBotMessage('goal'), 500);
  }, [addUserMessage, addBotMessage]);

  const handleGoalSelect = useCallback((option: QuickReplyOption) => {
    const value = option.value as GoalType;
    setSelectedGoals((prev) => {
      if (prev.includes(value)) {
        return prev.filter((g) => g !== value);
      }
      if (prev.length >= 2) {
        return [...prev.slice(1), value];
      }
      return [...prev, value];
    });
  }, []);

  const handleGoalConfirm = useCallback(() => {
    if (selectedGoals.length === 0) return;
    const labels = selectedGoals.map((g) => GOAL_OPTIONS.find((o) => o.value === g)?.label).join(', ');
    addUserMessage(labels);
    setUserInputs((prev) => ({ ...prev, activityGoal: selectedGoals }));
    setTimeout(() => addBotMessage('constraints'), 500);
  }, [selectedGoals, addUserMessage, addBotMessage]);

  const handleConstraintsSubmit = useCallback((value: string) => {
    addUserMessage(value);
    setUserInputs((prev) => ({ ...prev, constraints: value }));
    setTimeout(() => {
      setCurrentStep('confirmation');
      scrollToBottom();
    }, 500);
  }, [addUserMessage, scrollToBottom]);

  const handleConfirm = useCallback(() => {
    addUserMessage('네, 맞아요!');
    setCurrentStep('loading');
    scrollToBottom();
    
    // Simulate AI processing
    setTimeout(() => {
      const recs = getMockRecommendations(userInputs);
      setRecommendations(recs);
      setCurrentStep('results');
      setMessages((prev) => [
        ...prev,
        {
          id: generateId(),
          role: 'bot',
          content: BOT_MESSAGES.results,
          timestamp: new Date(),
        },
      ]);
      scrollToBottom();
    }, 2000);
  }, [userInputs, addUserMessage, scrollToBottom]);

  const handleEdit = useCallback(() => {
    addUserMessage('수정할게요');
    setSelectedGoals([]);
    setUserInputs({
      energyLevel: null,
      timeEnvironment: null,
      currentMood: null,
      activityGoal: [],
      constraints: null,
    });
    setTimeout(() => addBotMessage('energy'), 500);
  }, [addUserMessage, addBotMessage]);

  const resetChat = useCallback(() => {
    setMessages([]);
    setCurrentStep('greeting');
    setUserInputs({
      energyLevel: null,
      timeEnvironment: null,
      currentMood: null,
      activityGoal: [],
      constraints: null,
    });
    setRecommendations([]);
    setSelectedGoals([]);
    
    // Reinitialize the chat
    setIsTyping(true);
    setTimeout(() => {
      setMessages([{
        id: generateId(),
        role: 'bot',
        content: BOT_MESSAGES.greeting,
        timestamp: new Date(),
      }]);
      setIsTyping(false);
      setCurrentStep('greeting');
      
      setTimeout(() => {
        setIsTyping(true);
        setTimeout(() => {
          setMessages(prev => [...prev, {
            id: generateId(),
            role: 'bot',
            content: BOT_MESSAGES.energy,
            timestamp: new Date(),
          }]);
          setIsTyping(false);
          setCurrentStep('energy');
        }, 800);
      }, 1500);
    }, 800);
  }, []);


  return {
    messages,
    currentStep,
    userInputs,
    isTyping,
    recommendations,
    selectedGoals,
    scrollRef,
    energyOptions: ENERGY_OPTIONS,
    moodOptions: MOOD_OPTIONS,
    goalOptions: GOAL_OPTIONS,
    handleEnergySelect,
    handleTimeEnvironmentSubmit,
    handleMoodSelect,
    handleGoalSelect,
    handleGoalConfirm,
    handleConstraintsSubmit,
    handleConfirm,
    handleEdit,
    resetChat,
  };
}
