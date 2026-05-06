export type Task = {
  id: string;
  user_id: string;
  title: string;
  due_date: string | null;
  is_completed: boolean;
  is_priority: boolean;
  priority: 'High' | 'Medium' | 'Low' | null;
  created_at: string;
};

export type CalendarEvent = {
  id: string;
  title: string;
  start_time: string;
  end_time: string;
  description: string | null;
  location: string | null;
  // Add other relevant fields from Google Calendar API if needed
};

export type CombinedScheduleItem = (Task & { type: 'task' }) | (CalendarEvent & { type: 'event' });