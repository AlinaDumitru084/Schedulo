import { supabase } from './supabase';
import { Task, CalendarEvent, CombinedScheduleItem } from '../types';

export async function fetchTasks(): Promise<Task[]> {
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .order('due_date', { ascending: true });

  if (error) {
    console.error('Error fetching tasks:', error);
    return [];
  }
  return data as Task[];
}

export async function createTask(task: Omit<Task, 'id' | 'user_id' | 'created_at'>): Promise<Task | null> {
  const { data, error } = await supabase
    .from('tasks')
    .insert([task])
    .select()
    .single();

  if (error) {
    console.error('Error creating task:', error);
    return null;
  }
  return data as Task;
}

export async function updateTaskCompletionStatus(taskId: string, isCompleted: boolean): Promise<Task | null> {
  const { data, error } = await supabase
    .from('tasks')
    .update({ is_completed: isCompleted })
    .eq('id', taskId)
    .select()
    .single();

  if (error) {
    console.error('Error updating task completion status:', error);
    return null;
  }
  return data as Task;
}

export async function fetchCalendarEvents(): Promise<CalendarEvent[]> {
  // TODO: Implement fetching calendar events from a Supabase Edge Function
  // For now, return mock data or an empty array
  console.warn('Fetching calendar events is not yet implemented.');
  return [];
}

export async function getTodaySchedule(): Promise<CombinedScheduleItem[]> {
  const [tasks, events] = await Promise.all([
    fetchTasks(),
    fetchCalendarEvents(),
  ]);

  const combined: CombinedScheduleItem[] = [
    ...tasks.map(task => ({ ...task, type: 'task' as const })),
    ...events.map(event => ({ ...event, type: 'event' as const })),
  ];

  // Sort items chronologically. For tasks without a due_date, place them at the end.
  combined.sort((a, b) => {
    const aTime = a.type === 'task' ? (a.due_date ? new Date(a.due_date).getTime() : Infinity) : new Date(a.start_time).getTime();
    const bTime = b.type === 'task' ? (b.due_date ? new Date(b.due_date).getTime() : Infinity) : new Date(b.start_time).getTime();
    return aTime - bTime;
  });

  return combined;
}