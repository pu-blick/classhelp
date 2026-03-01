
export interface Student {
  id: string;
  name: string;
}

export interface Seat {
  id: number;
  student: Student | null;
  isRevealed: boolean;
  isExcluded: boolean;
  pinnedStudentId: string | null;
}

export interface SeatingConfig {
  rows: number;
  cols: number;
}

export interface RouletteItem {
  id: string;
  text: string;
}
