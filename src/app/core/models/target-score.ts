export interface TargetScore {
  value: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
  label: 'M' | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 'X';
  color: 'white' | 'black' | 'blue' | 'red' | 'yellow';
}

export const TargetScoreList: TargetScore[] = [
  { value: 0, label: 'M', color: 'white' },
  { value: 1, label: 1, color: 'white' },
  { value: 2, label: 2, color: 'white' },
  { value: 3, label: 3, color: 'black' },
  { value: 4, label: 4, color: 'black' },
  { value: 5, label: 5, color: 'blue' },
  { value: 6, label: 6, color: 'blue' },
  { value: 7, label: 7, color: 'red' },
  { value: 8, label: 8, color: 'red' },
  { value: 9, label: 9, color: 'yellow' },
  { value: 10, label: 10, color: 'yellow' },
  { value: 10, label: 'X', color: 'yellow' },
];
