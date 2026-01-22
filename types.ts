export enum AppPhase {
  NORMAL = 'NORMAL',
  INTRO = 'INTRO',
  SCRATCH = 'SCRATCH',
  FORM = 'FORM'
}

export interface GameState {
  subject: string;
  senderName: string;
  senderEmail: string;
  preheader: string;
  campaignName: string;
  language: string;
}

export const OMNI_TEAL = '#02564E';
export const OMNI_LIME = '#C4FC88';
export const OMNI_BG = '#EDF9EC';

export enum GauntletStage {
  IDLE = -1,
  MATH = 0,
  DOUBT_1 = 1,
  TETRIS = 2,
  CONNECTIONS = 3,
  VICTORY = 4
}