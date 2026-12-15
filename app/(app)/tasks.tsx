/**
 * Tasks Screen
 * API-integrated task management with CRUD operations
 */

import { MaterialIcons } from "@expo/vector-icons";
import { useState, useEffect, useCallback } from "react";
import { useFocusEffect } from "expo-router";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View,
  ActivityIndicator,
  RefreshControl,
  Alert,
} from "react-native";
import taskService, { Task } from "../../services/taskService";
import { Colors, Spacing, FontSize, Shadows, BorderRadius } from "../../constants";

export default function TasksScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  // Auto-refresh when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      fetchTasks();
    }, [])
  );

  const fetchTasks = async () => {
    try {
      const data = await taskService.getTasks();
      setTasks(data);
    } catch (err: any) {
      Alert.alert("Error", err.message || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchTasks();
    setRefreshing(false);
  };

  const addTask = async () => {
    if (!newTask.trim()) {
      Alert.alert("Error", "Please enter a task title");
      return;
    }

    try {
      const task = await taskService.createTask({
        title: newTask,
        status: "pending",
        priority: "medium",
      });
      setTasks([...tasks, task]);
      setNewTask("");
    } catch (err: any) {
      Alert.alert("Error", err.message || "Failed to create task");
    }
  };

  const toggleTask = async (taskId: number, currentStatus: string) => {
    const newStatus =
      currentStatus === "completed" ? "pending" : "completed";
    try {
      const updated = await taskService.updateTask(taskId, {
        status: newStatus as any,
      });
      console.log("Task updated:", { taskId, oldStatus: currentStatus, newStatus });
      setTasks(tasks.map((t) => (t.id === taskId ? updated : t)));
    } catch (err: any) {
      Alert.alert("Error", err.message || "Failed to update task");
    }
  };

  const deleteTask = async (taskId: number) => {
    try {
      await taskService.deleteTask(taskId);
      setTasks(tasks.filter((t) => t.id !== taskId));
    } catch (err: any) {
      Alert.alert("Error", err.message || "Failed to delete task");
    }
  };

  const confirmDelete = (taskId: number) => {
    Alert.alert("Delete Task", "Are you sure you want to delete this task?", [
      { text: "Cancel", onPress: () => {} },
      { text: "Delete", onPress: () => deleteTask(taskId), style: "destructive" },
    ]);
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? Colors.dark.background : Colors.background,
    },
    content: {
      paddingHorizontal: Spacing.screenPaddingHorizontal,
      paddingVertical: Spacing.screenPaddingVertical,
    },
    inputContainer: {
      flexDirection: "row",
      marginBottom: Spacing.lg,
      gap: Spacing.md,
    },
    input: {
      flex: 1,
      backgroundColor: isDark ? Colors.dark.surface : Colors.surface,
      borderRadius: BorderRadius.md,
      paddingHorizontal: Spacing.md,
      paddingVertical: Spacing.md,
      color: isDark ? Colors.dark.text : Colors.text,
      borderWidth: 1,
      borderColor: isDark ? Colors.dark.border : Colors.border,
      fontSize: FontSize.base,
    },
    addButton: {
      backgroundColor: Colors.primary,
      borderRadius: BorderRadius.md,
      padding: Spacing.md,
      justifyContent: "center",
      alignItems: "center",
      minWidth: 50,
      ...Shadows.sm,
    },
    taskCard: {
      backgroundColor: isDark ? Colors.dark.surface : Colors.surface,
      borderRadius: BorderRadius.md,
      padding: Spacing.md,
      marginBottom: Spacing.md,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      borderLeftWidth: 4,
      borderLeftColor: Colors.primary,
      ...Shadows.sm,
    },
    taskContent: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.md,
    },
    taskTextContainer: {
      flex: 1,
    },
    taskText: {
      flex: 1,
      fontSize: FontSize.base,
      fontWeight: "600",
      color: isDark ? Colors.dark.text : Colors.text,
    },
    taskTextCompleted: {
      textDecorationLine: "line-through",
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
    },
    taskMeta: {
      fontSize: FontSize.xs,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      marginTop: Spacing.xs,
    },
    deleteButton: {
      padding: Spacing.sm,
    },
    emptyText: {
      textAlign: "center",
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      marginTop: Spacing.xxxl,
      fontSize: FontSize.base,
    },
  });

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={tasks}
        scrollEnabled={true}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Add a new task..."
                placeholderTextColor={isDark ? "#666" : "#999"}
                value={newTask}
                onChangeText={setNewTask}
              />
              <TouchableOpacity style={styles.addButton} onPress={addTask}>
                <MaterialIcons name="add" size={24} color="#fff" />
              </TouchableOpacity>
            </View>
          </>
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No tasks yet. Create one to get started!
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.taskCard}>
            <View style={styles.taskContent}>
              <TouchableOpacity
                onPress={() => toggleTask(item.id, item.status)}
              >
                <MaterialIcons
                  name={
                    item.status === "completed"
                      ? "check-circle"
                      : "radio-button-unchecked"
                  }
                  size={24}
                  color={
                    item.status === "completed" ? "#4ECDC4" : "#999"
                  }
                />
              </TouchableOpacity>
              <View style={styles.taskTextContainer}>
                <Text
                  style={[
                    styles.taskText,
                    item.status === "completed" &&
                      styles.taskTextCompleted,
                  ]}
                >
                  {item.title}
                </Text>
                {item.due_date && (
                  <Text style={styles.taskMeta}>
                    Due: {item.due_date} • Priority: {item.priority}
                  </Text>
                )}
              </View>
            </View>
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => confirmDelete(item.id)}
            >
              <MaterialIcons name="delete" size={20} color="#FF6B6B" />
            </TouchableOpacity>
          </View>
        )}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </View>
  );
}
