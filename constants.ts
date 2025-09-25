
import type { Question } from './types';

const LIKERT_5_OPTIONS = [
  { value: 1, label: "Strongly Disagree" },
  { value: 2, label: "Disagree" },
  { value: 3, label: "Neutral" },
  { value: 4, label: "Agree" },
  { value: 5, label: "Strongly Agree" },
];

export const QUESTIONS: Question[] = [
  {
    id: "q1",
    text: "I enjoy solving complex logical puzzles and problems.",
    dimension: "cognitive",
    options: LIKERT_5_OPTIONS,
  },
  {
    id: "q2",
    text: "I am fascinated by data and finding patterns within it.",
    dimension: "interests",
    options: LIKERT_5_OPTIONS,
  },
  {
    id: "q3",
    text: "Building visually appealing and user-friendly interfaces excites me.",
    dimension: "interests",
    options: LIKERT_5_OPTIONS,
  },
  {
    id: "q4",
    text: "I prefer working in a structured, methodical way.",
    dimension: "work_style",
    options: LIKERT_5_OPTIONS,
  },
  {
    id: "q5",
    text: "I am highly concerned with system security and protecting data.",
    dimension: "values",
    options: LIKERT_5_OPTIONS,
  },
  {
    id: "q6",
    text: "Automating repetitive tasks to improve efficiency is something I find satisfying.",
    dimension: "interests",
    options: LIKERT_5_OPTIONS,
  },
  {
    id: "q7",
    text: "I enjoy collaborating with a team to build a product.",
    dimension: "work_style",
    options: LIKERT_5_OPTIONS,
  },
  {
    id: "q8",
    text: "Understanding business needs and translating them into technical requirements is one of my strengths.",
    dimension: "skills",
    options: LIKERT_5_OPTIONS,
  },
  {
    id: "q9",
    text: "I'm comfortable with abstract concepts and theoretical models.",
    dimension: "cognitive",
    options: LIKERT_5_OPTIONS,
  },
  {
    id: "q10",
    text: "I am passionate about creating and training artificial intelligence models.",
    dimension: "interests",
    options: LIKERT_5_OPTIONS,
  },
   {
    id: "q11",
    text: "I prefer roles that have a direct, tangible impact on the end-user's experience.",
    dimension: "values",
    options: LIKERT_5_OPTIONS,
  },
  {
    id: "q12",
    text: "Managing and optimizing large-scale infrastructure (like cloud services) sounds interesting.",
    dimension: "interests",
    options: LIKERT_5_OPTIONS,
  }
];
