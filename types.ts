
export interface SubjectGrade {
  name: string;
  ca1: number;
  ca2: number;
  exam: number;
  score: number;
  grade: string;
  maxScore: number;
  remarks: string; // e.g., "Distinction", "Credit", "Pass"
}

export interface StudentResult {
  id: string;
  term: string; // e.g., "1st Term", "3rd Term"
  academicYear: string; // e.g., "2023/2024 Session"
  gpa: number; // Often referred to as Average in Nigeria
  rank: string; // e.g., "1st out of 45"
  attendance: string;
  totalScore: number;
  obtainableScore: number;
  decision?: string; // e.g., "Promoted to SSS 2", "Passed"
  grades: SubjectGrade[];
}

export interface StudentProfile {
  studentId: string;
  fullName: string;
  class: string; // e.g., "SSS 1 Science", "JSS 3 Gold"
  arm: string; // e.g., "Blue Arm"
  results: StudentResult[];
}

export enum AppState {
  SPLASH = 'SPLASH',
  LOGIN = 'LOGIN',
  RESULT = 'RESULT'
}
