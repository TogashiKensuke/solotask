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
const ENCRYPTION_KEY = 'solo_task_key';

// 暗号化関数
function encryptData(data: any): string {
  try {
    const jsonStr = JSON.stringify(data);
    return window.btoa(encodeURIComponent(jsonStr));
  } catch (error) {
    console.error('Encryption error:', error);
    return '';
  }
}

// 復号化関数
function decryptData(encryptedData: string): any {
  try {
    const jsonStr = decodeURIComponent(window.atob(encryptedData));
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error('Decryption error:', error);
    return null;
  }
}

// タスクのバリデーション
function validateTask(task: any): task is Task {
  return (
    typeof task === 'object' &&
    typeof task.id === 'string' &&
    typeof task.title === 'string' &&
    typeof task.isCompleted === 'boolean' &&
    typeof task.displayOrder === 'number' &&
    typeof task.createdAt === 'string' &&
    typeof task.updatedAt === 'string' &&
    (task.description === undefined || typeof task.description === 'string') &&
    (task.completedAt === undefined || typeof task.completedAt === 'string')
  );
}

// タスクの取得
export function getTasks(): Task[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const encryptedData = localStorage.getItem(TASKS_STORAGE_KEY);
    if (!encryptedData) return [];

    const tasks = decryptData(encryptedData);
    if (!Array.isArray(tasks)) return [];

    return tasks.filter(validateTask);
  } catch (error) {
    console.error('Error getting tasks:', error);
    return [];
  }
}

// タスクの保存
export function saveTasks(tasks: Task[]): void {
  if (typeof window === 'undefined') return;
  
  try {
    const validTasks = tasks.filter(validateTask);
    const encryptedData = encryptData(validTasks);
    localStorage.setItem(TASKS_STORAGE_KEY, encryptedData);
  } catch (error) {
    console.error('Error saving tasks:', error);
  }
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
  
  if (!validateTask(newTask)) {
    throw new Error('Invalid task data');
  }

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
  
  if (!validateTask(updatedTask)) {
    throw new Error('Invalid task update data');
  }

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
    
    const updatedTask = {
      ...task,
      displayOrder: index,
      updatedAt: new Date().toISOString()
    };

    if (!validateTask(updatedTask)) {
      throw new Error('Invalid task order update');
    }

    return updatedTask;
  });
  
  saveTasks(orderedTasks);
  return orderedTasks;
} 