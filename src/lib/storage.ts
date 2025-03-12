// タスクの型定義
export interface Task {
  id: string;
  title: string;
  description?: string;
  isCompleted: boolean;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
}

// ストレージのキー
const TASKS_STORAGE_KEY = 'solo_tasks';

// タスクの取得
export function getTasks(): Task[] {
  if (typeof window === 'undefined') return [];
  
  const tasksJson = localStorage.getItem(TASKS_STORAGE_KEY);
  return tasksJson ? JSON.parse(tasksJson) : [];
}

// タスクの保存
export function saveTasks(tasks: Task[]): void {
  if (typeof window === 'undefined') return;
  
  localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
}

// タスクの追加
export function addTask(task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Task {
  const tasks = getTasks();
  const newTask: Task = {
    ...task,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  tasks.push(newTask);
  saveTasks(tasks);
  return newTask;
}

// タスクの更新
export function updateTask(taskId: string, updates: Partial<Task>): Task | null {
  const tasks = getTasks();
  const taskIndex = tasks.findIndex(t => t.id === taskId);
  
  if (taskIndex === -1) return null;
  
  const updatedTask = {
    ...tasks[taskIndex],
    ...updates,
    updatedAt: new Date().toISOString()
  };
  
  tasks[taskIndex] = updatedTask;
  saveTasks(tasks);
  return updatedTask;
}

// タスクの完了
export function completeTask(taskId: string): Task | null {
  return updateTask(taskId, {
    isCompleted: true,
    completedAt: new Date().toISOString()
  });
}

// タスクの並び順更新
export function updateTasksOrder(taskIds: string[]): Task[] {
  const tasks = getTasks();
  const orderedTasks = taskIds.map((id, index) => {
    const task = tasks.find(t => t.id === id);
    if (!task) throw new Error(`Task not found: ${id}`);
    return {
      ...task,
      displayOrder: index,
      updatedAt: new Date().toISOString()
    };
  });
  
  saveTasks(orderedTasks);
  return orderedTasks;
} 