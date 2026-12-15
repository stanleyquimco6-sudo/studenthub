/**
 * Notes Screen
 * API-integrated note management with CRUD operations
 */

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  useColorScheme,
  Modal,
  ActivityIndicator,
  RefreshControl,
  Alert,
} from "react-native";
import { useState, useEffect, useCallback } from "react";
import { useFocusEffect } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import noteService, { Note } from "../../services/noteService";
import { Colors, Spacing, FontSize, Shadows, BorderRadius } from "../../constants";

export default function NotesScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);

  useEffect(() => {
    fetchNotes();
  }, []);

  // Auto-refresh when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      fetchNotes();
    }, [])
  );

  const fetchNotes = async () => {
    try {
      const data = await noteService.getNotes();
      console.log("Notes loaded:", data.length);
      setNotes(data);
    } catch (err: any) {
      console.error("Error fetching notes:", err);
      Alert.alert("Error", err.message || "Failed to load notes");
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchNotes();
    setRefreshing(false);
  };

  const addNote = async () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    try {
      const note = await noteService.createNote({ title, content });
      setNotes([...notes, note]);
      setTitle("");
      setContent("");
    } catch (err: any) {
      Alert.alert("Error", err.message || "Failed to create note");
    }
  };

  const updateNote = async (noteId: number) => {
    if (!title.trim() || !content.trim()) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    try {
      const updated = await noteService.updateNote(noteId, { title, content });
      setNotes(notes.map((n) => (n.id === noteId ? updated : n)));
      setModalVisible(false);
      setTitle("");
      setContent("");
      setSelectedNote(null);
    } catch (err: any) {
      Alert.alert("Error", err.message || "Failed to update note");
    }
  };

  const deleteNote = async (noteId: number) => {
    try {
      await noteService.deleteNote(noteId);
      setNotes(notes.filter((n) => n.id !== noteId));
    } catch (err: any) {
      Alert.alert("Error", err.message || "Failed to delete note");
    }
  };

  const confirmDelete = (noteId: number) => {
    Alert.alert("Delete Note", "Are you sure you want to delete this note?", [
      { text: "Cancel", onPress: () => {} },
      { text: "Delete", onPress: () => deleteNote(noteId), style: "destructive" },
    ]);
  };

  const openEditModal = (note: Note) => {
    setSelectedNote(note);
    setTitle(note.title);
    setContent(note.content);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedNote(null);
    setTitle("");
    setContent("");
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
    card: {
      backgroundColor: isDark ? Colors.dark.surface : Colors.surface,
      borderRadius: BorderRadius.lg,
      padding: Spacing.lg,
      marginBottom: Spacing.lg,
      ...Shadows.md,
    },
    inputGroup: {
      marginBottom: Spacing.md,
    },
    label: {
      fontSize: FontSize.sm,
      fontWeight: "600",
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      marginBottom: Spacing.sm,
      textTransform: "uppercase",
      letterSpacing: 0.5,
    },
    input: {
      backgroundColor: isDark ? Colors.dark.background : Colors.background,
      borderRadius: BorderRadius.md,
      paddingHorizontal: Spacing.md,
      paddingVertical: Spacing.md,
      color: isDark ? Colors.dark.text : Colors.text,
      borderWidth: 1,
      borderColor: isDark ? Colors.dark.border : Colors.border,
      marginBottom: Spacing.md,
      fontSize: FontSize.base,
    },
    textArea: {
      minHeight: 100,
      textAlignVertical: "top",
    },
    addButton: {
      backgroundColor: Colors.primary,
      borderRadius: BorderRadius.md,
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.lg,
      justifyContent: "center",
      alignItems: "center",
      marginTop: Spacing.md,
      ...Shadows.sm,
    },
    addButtonText: {
      color: Colors.white,
      fontWeight: "600",
      fontSize: FontSize.base,
    },
    noteCard: {
      backgroundColor: isDark ? Colors.dark.surface : Colors.surface,
      borderRadius: BorderRadius.md,
      padding: Spacing.md,
      marginBottom: Spacing.md,
      borderLeftWidth: 4,
      borderLeftColor: Colors.primary,
      ...Shadows.sm,
    },
    noteHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: Spacing.md,
    },
    noteTitle: {
      fontSize: FontSize.base,
      fontWeight: "700",
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.sm,
      flex: 1,
    },
    noteContent: {
      fontSize: FontSize.sm,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      lineHeight: 20,
    },
    noteDate: {
      fontSize: FontSize.xs,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      marginTop: Spacing.sm,
    },
    actionButtons: {
      flexDirection: "row",
      gap: Spacing.md,
      marginTop: Spacing.md,
    },
    editButton: {
      padding: Spacing.sm,
    },
    deleteButton: {
      padding: Spacing.sm,
    },
    emptyText: {
      textAlign: "center",
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      marginTop: Spacing.xxl,
      fontSize: FontSize.base,
    },
    noteCount: {
      fontSize: FontSize.sm,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      marginBottom: Spacing.md,
      fontWeight: "600",
    },
    modalContent: {
      backgroundColor: isDark ? Colors.dark.surface : Colors.surface,
      padding: Spacing.lg,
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
    <>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Add Note Form */}
        <View style={styles.card}>
          <Text
            style={{
              fontSize: FontSize.lg,
              fontWeight: "700",
              marginBottom: Spacing.md,
              color: isDark ? Colors.dark.text : Colors.text,
            }}
          >
            Create a New Note
          </Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Title</Text>
            <TextInput
              style={styles.input}
              placeholder="Note title"
              placeholderTextColor={isDark ? Colors.dark.textSecondary : Colors.textSecondary}
              value={title}
              onChangeText={setTitle}
            />

            <Text style={styles.label}>Content</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Write your notes here..."
              placeholderTextColor={isDark ? Colors.dark.textSecondary : Colors.textSecondary}
              value={content}
              onChangeText={setContent}
              multiline
            />

            <TouchableOpacity style={styles.addButton} onPress={addNote}>
              <Text style={styles.addButtonText}>+ Save Note</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Notes List */}
        {notes.length === 0 ? (
          <Text style={styles.emptyText}>
            No notes yet. Create one to get started!
          </Text>
        ) : (
          <FlatList
            data={notes}
            scrollEnabled={false}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.noteCard}>
                <View style={styles.noteHeader}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.noteTitle}>{item.title}</Text>
                  </View>
                </View>
                <Text style={styles.noteContent}>{item.content}</Text>
                <Text style={styles.noteDate}>
                  {new Date(item.created_at).toLocaleDateString()}
                </Text>
                <View style={styles.actionButtons}>
                  <TouchableOpacity
                    style={styles.editButton}
                    onPress={() => openEditModal(item)}
                  >
                    <MaterialIcons name="edit" size={18} color="#007AFF" />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => confirmDelete(item.id)}
                  >
                    <MaterialIcons name="delete" size={18} color="#FF6B6B" />
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />
        )}
      </ScrollView>

      {/* Edit Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        onRequestClose={closeModal}
      >
        <View style={styles.container}>
          <ScrollView
            style={styles.content}
            contentContainerStyle={{ paddingBottom: 20 }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: Spacing.lg,
              }}
            >
              <Text style={{ fontSize: FontSize.lg, fontWeight: "700", color: isDark ? Colors.dark.text : Colors.text }}>
                Edit Note
              </Text>
              <TouchableOpacity onPress={closeModal}>
                <MaterialIcons
                  name="close"
                  size={24}
                  color={isDark ? Colors.dark.text : Colors.text}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Title</Text>
              <TextInput
                style={styles.input}
                placeholder="Note title"
                placeholderTextColor={isDark ? Colors.dark.textSecondary : Colors.textSecondary}
                value={title}
                onChangeText={setTitle}
              />

              <Text style={styles.label}>Content</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Write your notes here..."
                placeholderTextColor={isDark ? Colors.dark.textSecondary : Colors.textSecondary}
                value={content}
                onChangeText={setContent}
                multiline
              />

              <TouchableOpacity
                style={styles.addButton}
                onPress={() => selectedNote && updateNote(selectedNote.id)}
              >
                <Text style={styles.addButtonText}>Save Changes</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </Modal>
    </>
  );
}
