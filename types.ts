export enum GameState {
  IDLE = 'IDLE',
  READY = 'READY',
  SCREAMING = 'SCREAMING',
  SUCCESS = 'SUCCESS',
  FAILED = 'FAILED',
  PROCESSING_REVIEW = 'PROCESSING_REVIEW',
  REVIEW_RECEIVED = 'REVIEW_RECEIVED'
}

export interface BossReview {
  rating: string;
  comment: string;
  bonus: number;
}

export type Language = 'en' | 'zh';