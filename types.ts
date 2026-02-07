export interface ReasonData {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  nextTitle: string;
  layoutStyle?: 'standard' | 'immersive' | 'call-ui' | 'scrapbook';
}

export interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  icon: string;
}

export enum AppView {
  WELCOME = 'WELCOME',
  TIMELINE = 'TIMELINE',
  GIFT_GRID = 'GIFT_GRID',
  REASON_DETAIL = 'REASON_DETAIL',
  VOICE_NOTE = 'VOICE_NOTE',
  FINAL_MESSAGE = 'FINAL_MESSAGE',
  FINISH = 'FINISH'
}