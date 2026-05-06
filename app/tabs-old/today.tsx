import React, { useEffect, useState } from 'react';
import { StyleSheet, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import Checkbox from 'expo-checkbox';
import { getTodaySchedule, updateTaskCompletionStatus } from '@/lib/data-fetcher';
import { CombinedScheduleItem, Task, CalendarEvent } from '@/types';
import { Colors } from '@/constants/Colors';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function TodayScreen() {
  const colorScheme = useColorScheme();
  const [schedule, setSchedule] = useState<CombinedScheduleItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadSchedule = async () => {
      try {
        setLoading(true);
        const items = await getTodaySchedule();
        setSchedule(items);
      } catch (err) {
        console.error('Failed to load schedule:', err);
        setError('Failed to load schedule. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    loadSchedule();
  }, []);

  const handleToggleTaskCompletion = async (taskId: string, isCompleted: boolean) => {
    setLoading(true);
    try {
      await updateTaskCompletionStatus(taskId, isCompleted);
      // Refresh the schedule after updating a task
      const items = await getTodaySchedule();
      setSchedule(items);
    } catch (err) {
      console.error('Failed to update task completion status:', err);
      setError('Failed to update task status. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getPriorityColor = (priority: 'High' | 'Medium' | 'Low' | null) => {
    switch (priority) {
      case 'High':
        return Colors.light.error; // Using error color for high priority
      case 'Medium':
        return Colors.light.warning; // Using warning color for medium priority
      case 'Low':
        return Colors.light.success; // Using success color for low priority
      default:
        return Colors.light.text;
    }
  };

  const renderItem = ({ item }: { item: CombinedScheduleItem }) => {
    const isTask = item.type === 'task';
    const task = item as Task; // Cast to Task for easier access to task-specific properties
    const taskPriority = isTask ? task.priority : null;
    const itemColor = isTask ? getPriorityColor(taskPriority) : Colors[colorScheme ?? 'light'].tint;
    const isCompleted = isTask ? task.is_completed : false;

    return (
      <ThemedView style={[styles.itemContainer, { borderColor: itemColor }, isCompleted && styles.completedItem]}>
        {isTask && (
          <TouchableOpacity
            style={styles.checkboxContainer}
            onPress={() => handleToggleTaskCompletion(task.id, !isCompleted)}
          >
            <Checkbox
              value={isCompleted}
              onValueChange={(newValue: boolean) => handleToggleTaskCompletion(task.id, newValue)}
              color={isCompleted ? Colors.light.success : Colors.light.text}
            />
          </TouchableOpacity>
        )}
        <ThemedView style={styles.itemContent}>
          <ThemedText type="defaultSemiBold" style={[styles.itemTitle, { color: itemColor }, isCompleted && styles.completedText]}>
            {item.title}
          </ThemedText>
          {isTask && task.due_date && (
            <ThemedText style={[styles.itemDetail, isCompleted && styles.completedText]}>Due: {new Date(task.due_date!).toLocaleDateString()}</ThemedText>
          )}
          {!isTask && (item as CalendarEvent).start_time && (
            <ThemedText style={[styles.itemDetail, isCompleted && styles.completedText]}>
              {new Date((item as CalendarEvent).start_time).toLocaleTimeString()} -{' '}
              {new Date((item as CalendarEvent).end_time).toLocaleTimeString()}
            </ThemedText>
          )}
          {isTask && task.priority && (
            <ThemedText style={[styles.itemPriority, isCompleted && styles.completedText]}>Priority: {task.priority}</ThemedText>
          )}
        </ThemedView>
      </ThemedView>
    );
  };

  if (loading) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors[colorScheme ?? 'light'].tint} />
        <ThemedText style={{ marginTop: 10 }}>Loading schedule...</ThemedText>
      </ThemedView>
    );
  }

  if (error) {
    return (
      <ThemedView style={styles.errorContainer}>
        <ThemedText style={styles.errorText}>{error}</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>Today's Schedule</ThemedText>
      {schedule.length === 0 ? (
        <ThemedText style={{ textAlign: 'center' }}>No tasks or events for today!</ThemedText>
      ) : (
        <FlatList
          data={schedule}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
        />
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
  },
  title: {
    marginBottom: 20,
    textAlign: 'center',
  },
  listContent: {
    paddingBottom: 20,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  itemTitle: {
    fontSize: 18,
    marginBottom: 5,
  },
  itemDetail: {
    fontSize: 14,
  },
  itemPriority: {
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 5,
  },
  checkboxContainer: {
    marginRight: 10,
    padding: 5,
  },
  itemContent: {
    flex: 1,
  },
  completedItem: {
    opacity: 0.6,
  },
  completedText: {
    textDecorationLine: 'line-through',
  },
});