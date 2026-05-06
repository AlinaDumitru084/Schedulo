import React, { useState, useEffect } from 'react';
import { StyleSheet, TextInput, Platform, Alert, TouchableOpacity, ScrollView, View } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { suggestPriority, Priority } from '@/lib/priority-suggester';
import { createTask } from '@/lib/data-fetcher';
import { supabase } from '@/lib/supabase';
import { Colors } from '@/constants/Colors';
import { useLocalSearchParams } from 'expo-router';

export default function AddTaskScreen() {
  const params = useLocalSearchParams();
  const { sharedText } = params;

  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState<Date | undefined>(undefined);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [suggestedPriority, setSuggestedPriority] = useState<Priority>(null);
  const [selectedPriority, setSelectedPriority] = useState<Priority>('Medium');

  useEffect(() => {
    if (sharedText) {
      setTitle(sharedText as string);
    }
  }, [sharedText]);

  useEffect(() => {
    const newSuggestedPriority = suggestPriority(title, dueDate);
    setSuggestedPriority(newSuggestedPriority);
    if (!selectedPriority || selectedPriority === 'Medium') {
        setSelectedPriority(newSuggestedPriority);
    }
  }, [title, dueDate, selectedPriority]);

  const handleSaveTask = async () => {
    const user = await supabase.auth.getUser();
    if (!user.data.user) {
      Alert.alert('Error', 'You must be logged in to create a task.');
      return;
    }

    if (!title.trim()) {
      Alert.alert('Error', 'Task title cannot be empty.');
      return;
    }

    const newTask = {
      title,
      due_date: dueDate ? dueDate.toISOString() : null,
      is_completed: false,
      is_priority: selectedPriority === 'High',
      priority: selectedPriority,
    };

    const createdTask = await createTask(newTask);

    if (createdTask) {
      Alert.alert('Success', 'Task saved successfully!');
      setTitle('');
      setDueDate(undefined);
      setSelectedPriority('Medium');
    } else {
      Alert.alert('Error', 'Failed to save task. Please try again.');
    }
  };

  const onDateChange = (event: any, selectedDate?: Date) => {
    const currentDate = selectedDate || dueDate;
    setShowDatePicker(Platform.OS === 'ios');
    setDueDate(currentDate);
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ThemedText type="title" style={styles.title}>Add New Task</ThemedText>

        <ThemedText type="subtitle" style={styles.sectionTitle}>Task Details</ThemedText>
        <TextInput
          style={styles.input}
          placeholder="Task Title"
          placeholderTextColor={Colors.light.secondaryText}
          value={title}
          onChangeText={setTitle}
        />

        <ThemedText style={styles.label}>Due Date:</ThemedText>
        <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.datePickerButton}>
          <ThemedText style={styles.datePickerButtonText}>
            {dueDate ? dueDate.toDateString() : 'Select Due Date'}
          </ThemedText>
        </TouchableOpacity>
        {dueDate && (
          <TouchableOpacity onPress={() => setDueDate(undefined)} style={styles.clearDateButton}>
            <ThemedText style={styles.clearDateButtonText}>Clear Due Date</ThemedText>
          </TouchableOpacity>
        )}

        {showDatePicker && (
          <DateTimePicker
            testID="dateTimePicker"
            value={dueDate || new Date()}
            mode="date"
            display="default"
            onChange={onDateChange}
          />
        )}

        <ThemedText style={styles.label}>Suggested Priority: <ThemedText type="defaultSemiBold">{suggestedPriority || 'N/A'}</ThemedText></ThemedText>
        <ThemedText style={styles.label}>Select Priority:</ThemedText>
        <View style={styles.priorityButtons}>
          {['High', 'Medium', 'Low'].map((priorityOption) => (
            <TouchableOpacity
              key={priorityOption}
              style={[
                styles.priorityButton,
                selectedPriority === priorityOption && { backgroundColor: Colors.light.tint },
              ]}
              onPress={() => setSelectedPriority(priorityOption as Priority)}
            >
              <ThemedText
                style={[
                  styles.priorityButtonText,
                  selectedPriority === priorityOption && { color: Colors.light.background },
                ]}
              >
                {priorityOption}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={[styles.saveButton, { backgroundColor: Colors.light.tint }]} onPress={handleSaveTask}>
          <ThemedText style={[styles.saveButtonText, { color: Colors.light.background }]}>Save Task</ThemedText>
        </TouchableOpacity>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  title: {
    marginBottom: 20,
    textAlign: 'center',
  },
  sectionTitle: {
    marginBottom: 10,
  },
  input: {
    height: 50,
    borderColor: Colors.light.tint,
    borderWidth: 1,
    paddingHorizontal: 15,
    borderRadius: 10,
    marginBottom: 15,
    color: Colors.light.text,
    backgroundColor: Colors.light.background,
    fontSize: 16,
  },
  label: {
    marginTop: 10,
    marginBottom: 5,
    fontSize: 16,
  },
  datePickerButton: {
    backgroundColor: Colors.light.background,
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.light.tint,
    alignItems: 'center',
    marginBottom: 10,
  },
  datePickerButtonText: {
    fontSize: 16,
    color: Colors.light.text,
  },
  clearDateButton: {
    backgroundColor: Colors.light.secondaryBackground,
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  clearDateButtonText: {
    fontSize: 14,
    color: Colors.light.secondaryText,
  },
  priorityButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  priorityButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.light.tint,
    backgroundColor: Colors.light.background,
  },
  priorityButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.light.tint,
  },
  saveButton: {
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  saveButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});