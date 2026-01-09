
import { StudentProfile } from './types';

export const MOCK_STUDENTS: Record<string, StudentProfile> = {
  "STU/2024/001": {
    studentId: "STU/2024/001",
    fullName: "Chidi Adebayo Okoro",
    class: "SSS 2",
    arm: "Science",
    results: [
      {
        id: "r1",
        term: "1st Term",
        academicYear: "2023/2024 Session",
        gpa: 82.4,
        rank: "2nd / 45",
        attendance: "98/105 Days",
        totalScore: 742,
        obtainableScore: 900,
        decision: "Excellent Performance",
        grades: [
          { name: "Mathematics", ca1: 15, ca2: 14, exam: 58, score: 87, grade: "A1", maxScore: 100, remarks: "Distinction" },
          { name: "English Language", ca1: 12, ca2: 13, exam: 50, score: 75, grade: "B2", maxScore: 100, remarks: "Very Good" },
          { name: "Physics", ca1: 14, ca2: 15, exam: 52, score: 81, grade: "B3", maxScore: 100, remarks: "Good" },
          { name: "Chemistry", ca1: 13, ca2: 13, exam: 48, score: 74, grade: "B2", maxScore: 100, remarks: "Very Good" },
          { name: "Biology", ca1: 14, ca2: 14, exam: 54, score: 82, grade: "A1", maxScore: 100, remarks: "Distinction" }
        ]
      },
      {
        id: "r2",
        term: "3rd Term",
        academicYear: "2022/2023 Session",
        gpa: 78.2,
        rank: "5th / 42",
        attendance: "102/110 Days",
        totalScore: 704,
        obtainableScore: 900,
        decision: "Promoted to SSS 2",
        grades: [
          { name: "Mathematics", ca1: 14, ca2: 13, exam: 50, score: 77, grade: "B2", maxScore: 100, remarks: "Very Good" }
        ]
      },
      // Adding historical placeholders for testing UI scroll
      { id: "h1", term: "1st Term", academicYear: "2021/2022 Session", gpa: 75.0, rank: "8th / 40", attendance: "90/100", totalScore: 650, obtainableScore: 900, decision: "Passed", grades: [] },
      { id: "h2", term: "2nd Term", academicYear: "2021/2022 Session", gpa: 72.0, rank: "10th / 40", attendance: "88/100", totalScore: 630, obtainableScore: 900, decision: "Passed", grades: [] },
      { id: "h3", term: "3rd Term", academicYear: "2021/2022 Session", gpa: 77.5, rank: "6th / 40", attendance: "95/100", totalScore: 680, obtainableScore: 900, decision: "Promoted", grades: [] },
      { id: "h4", term: "1st Term", academicYear: "2020/2021 Session", gpa: 70.2, rank: "12th / 38", attendance: "85/100", totalScore: 610, obtainableScore: 900, decision: "Passed", grades: [] },
      { id: "h5", term: "2nd Term", academicYear: "2020/2021 Session", gpa: 68.5, rank: "15th / 38", attendance: "82/100", totalScore: 590, obtainableScore: 900, decision: "Passed", grades: [] },
      { id: "h6", term: "3rd Term", academicYear: "2020/2021 Session", gpa: 71.8, rank: "11th / 38", attendance: "89/100", totalScore: 620, obtainableScore: 900, decision: "Promoted", grades: [] },
      { id: "h7", term: "3rd Term", academicYear: "2019/2020 Session", gpa: 65.4, rank: "20th / 35", attendance: "80/100", totalScore: 570, obtainableScore: 900, decision: "Promoted", grades: [] }
    ]
  },
  "STU/2024/002": {
    studentId: "STU/2024/002",
    fullName: "Amina Yusuf",
    class: "JSS 3",
    arm: "Gold",
    results: [
      {
        id: "r3",
        term: "1st Term",
        academicYear: "2023/2024 Session",
        gpa: 91.2,
        rank: "1st / 50",
        attendance: "104/105 Days",
        totalScore: 821,
        obtainableScore: 900,
        decision: "Outstanding Result",
        grades: [
          { name: "Basic Science", ca1: 15, ca2: 15, exam: 60, score: 90, grade: "A1", maxScore: 100, remarks: "Distinction" },
          { name: "Basic Tech", ca1: 15, ca2: 15, exam: 58, score: 88, grade: "A1", maxScore: 100, remarks: "Distinction" }
        ]
      }
    ]
  }
};
