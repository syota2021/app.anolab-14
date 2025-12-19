export const availableTasks = [
  {
    id: 1,
    title: "コード品質評価",
    category: "プログラミング",
    hourlyRate: 5800,
    estimatedTime: "2-3時間",
    difficulty: "中級",
    description: "Pythonコードの品質を評価し、改善点を指摘してください。",
    tasksAvailable: 24,
  },
  {
    id: 2,
    title: "数学問題の検証",
    category: "STEM",
    hourlyRate: 6500,
    estimatedTime: "1-2時間",
    difficulty: "上級",
    description: "AIが生成した数学の解答の正確性を検証してください。",
    tasksAvailable: 12,
  },
  {
    id: 3,
    title: "日本語文章校正",
    category: "言語",
    hourlyRate: 2800,
    estimatedTime: "30分-1時間",
    difficulty: "初級",
    description: "AIが生成した日本語テキストの自然さを評価してください。",
    tasksAvailable: 48,
  },
]

export const qualificationTests = [
  {
    id: 1,
    title: "プログラミング基礎テスト",
    category: "プログラミング",
    duration: "45分",
    questions: 20,
    status: "completed",
    score: 92,
    unlocksRate: 5800,
  },
  {
    id: 2,
    title: "STEM専門テスト",
    category: "STEM",
    duration: "60分",
    questions: 25,
    status: "available",
    score: null,
    unlocksRate: 6500,
  },
  {
    id: 3,
    title: "日本語ライティングテスト",
    category: "言語",
    duration: "30分",
    questions: 15,
    status: "locked",
    score: null,
    unlocksRate: 2800,
    requirement: "基礎テスト合格後に受験可能",
  },
]

export const recentActivity = [
  { id: 1, type: "task", title: "コード評価タスク完了", amount: 4350, date: "今日" },
  { id: 2, type: "task", title: "文章校正タスク完了", amount: 2100, date: "昨日" },
  { id: 3, type: "test", title: "プログラミングテスト合格", amount: 0, date: "3日前" },
  { id: 4, type: "task", title: "数学検証タスク完了", amount: 6500, date: "5日前" },
]

export const stats = {
  totalEarnings: 127400,
  thisMonth: 45600,
  tasksCompleted: 23,
  averageRating: 4.8,
  hoursWorked: 32,
  streak: 7,
}
