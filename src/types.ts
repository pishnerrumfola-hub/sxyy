export type GameState = 'START' | 'PLAYING' | 'RESULT';
export type QuestionType = 'SUM_DIFF' | 'SUM_MULT' | 'DIFF_MULT';

export interface Question {
  id: string;
  type: QuestionType;
  text: string;
  answer: number;
  options: number[];
  hint: string;
}

export interface PlayerStats {
  score: number;
  hearts: number;
  level: number;
  coins: number;
  correctCount: number;
  accuracy: number;
}

export interface LevelTheme {
  name: string;
  color: string;
  bgGradient: string;
  icon: string;
}
