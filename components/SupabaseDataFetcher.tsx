import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { supabase } from '@/lib/supabase';

interface TodoItem {
  id: number;
  task: string;
  // Add other fields as per your table schema
}

export default function SupabaseDataFetcher() {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchTodos() {
      try {
        const { data: fetchedTodos, error } = await supabase
          .from('todos') // Replace 'todos' with your actual table name
          .select('*'); // Select all columns

        if (error) {
          setError(error.message);
        } else {
          setTodos(fetchedTodos || []);
        }
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchTodos();
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Loading data from Supabase...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Error: {error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todos from Supabase:</Text>
      {todos.length > 0 ? (
        todos.map((todo) => (
          <Text key={todo.id} style={styles.todoItem}>
            ID: {todo.id}, Task: {todo.task}
          </Text>
        ))
      ) : (
        <Text>No todos found.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  todoItem: {
    fontSize: 18,
    marginVertical: 5,
  },
  errorText: {
    color: 'red',
  },
});
