import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import {
  FlatList,
  Modal,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View,
  ActivityIndicator,
  Alert,
} from "react-native";
import {
  BorderRadius,
  Colors,
  FontSize,
  Spacing,
} from "../../constants";
import { noteService } from "../../services";
import { Note } from "../../types";

export default function NotesScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingNoteId, setEditingNoteId] = useState<number | null>(null);
  const [noteTitle, setNoteTitle] = useState("");
  const [noteContent, setNoteContent] = useState("");
  const [modalError, setModalError] = useState("");

  // Load notes from backend
  const loadNotes = useCallback(async () => {
    try {
      setIsLoading(true);
      const fetchedNotes = await noteService.getNotes();
      setNotes(fetchedNotes);
      console.log(`✅ Loaded ${fetchedNotes.length} notes from backend`);
    } catch (error) {
      console.error("❌ Failed to load notes:", error);
      Alert.alert("Error", "Failed to load notes. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Reload notes when screen is focused
  useFocusEffect(
    useCallback(() => {
      loadNotes();
    }, [loadNotes])
  );

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? Colors.dark.background : Colors.background,
    },
    safeArea: {
      flex: 1,
    },
    content: {
      padding: Spacing.lg,
      flex: 1,
    },

    headerImage: {
      width: "100%",
      height: 160,
      borderRadius: 10,
      marginBottom: 10,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 4,
      elevation: 4,
      resizeMode: "cover",

    },
    header: {
      marginBottom: Spacing.lg,
    },
    headerTitle: {
      fontSize: FontSize.h3,
      fontWeight: "700",
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.sm,
    },
    headerSubtitle: {
      fontSize: FontSize.body,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
    },
    addButton: {
      backgroundColor: Colors.primary,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: BorderRadius.lg,
      paddingVertical: Spacing.md,
      marginBottom: Spacing.lg,
      gap: Spacing.sm,
    },
    addButtonText: {
      color: "#fff",
      fontSize: FontSize.body,
      fontWeight: "600",
    },
    notesListContainer: {
      flex: 1,
    },
    noteCard: {
      backgroundColor: isDark ? Colors.dark.card : Colors.card,
      borderRadius: BorderRadius.lg,
      padding: Spacing.md,
      marginBottom: Spacing.md,
      borderLeftWidth: 4,
      borderLeftColor: Colors.primary,
      borderWidth: 1,
      borderColor: isDark ? Colors.dark.border : Colors.border,
    },
    noteCardHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: Spacing.sm,
    },
    noteTitle: {
      fontSize: FontSize.h5,
      fontWeight: "600",
      color: isDark ? Colors.dark.text : Colors.text,
      flex: 1,
      marginRight: Spacing.md,
    },
    noteActions: {
      flexDirection: "row",
      gap: Spacing.sm,
      alignItems: "center",
    },
    actionButton: {
      padding: Spacing.sm,
      borderRadius: BorderRadius.md,
    },
    editButton: {
      backgroundColor: isDark
        ? "rgba(122, 200, 250, 0.1)"
        : "rgba(0, 122, 255, 0.1)",
    },
    deleteButton: {
      backgroundColor: isDark
        ? "rgba(255, 107, 107, 0.1)"
        : "rgba(255, 107, 107, 0.1)",
    },
    noteContent: {
      fontSize: FontSize.body,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      lineHeight: 20,
      marginBottom: Spacing.sm,
    },
    noteDate: {
      fontSize: FontSize.caption,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      fontWeight: "500",
    },
    emptyContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: Spacing.lg,
    },
    emptyIcon: {
      marginBottom: Spacing.lg,
    },
    emptyTitle: {
      fontSize: FontSize.h4,
      fontWeight: "600",
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.md,
      textAlign: "center",
    },
    emptyText: {
      fontSize: FontSize.body,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      textAlign: "center",
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: Spacing.lg,
    },
    modalContent: {
      backgroundColor: isDark ? Colors.dark.card : Colors.card,
      borderRadius: BorderRadius.xl,
      padding: Spacing.lg,
      width: "100%",
      maxWidth: 400,
      borderWidth: 1,
      borderColor: isDark ? Colors.dark.border : Colors.border,
      maxHeight: "85%",
    },
    modalTitle: {
      fontSize: FontSize.h4,
      fontWeight: "700",
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.lg,
    },
    modalInputLabel: {
      fontSize: FontSize.body,
      fontWeight: "600",
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.sm,
    },
    modalInput: {
      backgroundColor: isDark ? Colors.dark.background : Colors.background,
      borderRadius: BorderRadius.md,
      borderWidth: 1,
      borderColor: isDark ? Colors.dark.border : Colors.border,
      paddingHorizontal: Spacing.md,
      paddingVertical: Spacing.md,
      color: isDark ? Colors.dark.text : Colors.text,
      fontSize: FontSize.body,
      marginBottom: Spacing.md,
    },
    modalContentInput: {
      height: 150,
      textAlignVertical: "top",
      paddingTop: Spacing.md,
    },
    errorText: {
      fontSize: FontSize.caption,
      color: Colors.error,
      marginBottom: Spacing.md,
    },
    modalButtonContainer: {
      flexDirection: "row",
      gap: Spacing.md,
      marginTop: Spacing.lg,
    },
    modalButton: {
      flex: 1,
      paddingVertical: Spacing.button,
      borderRadius: BorderRadius.md,
      justifyContent: "center",
      alignItems: "center",
    },
    modalButtonPrimary: {
      backgroundColor: Colors.primary,
    },
    modalButtonSecondary: {
      backgroundColor: isDark ? Colors.dark.border : Colors.border,
    },
    modalButtonText: {
      fontWeight: "600",
      fontSize: FontSize.body,
    },
    modalButtonPrimaryText: {
      color: "#fff",
    },
    modalButtonSecondaryText: {
      color: isDark ? Colors.dark.text : Colors.text,
    },
    flatListContent: {
      paddingBottom: Spacing.lg,
    },
  });

  const formatDateTime = (): string => {
    const now = new Date();
    const options: Intl.DateTimeFormatOptions = {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    };
    return now.toLocaleDateString("en-US", options);
  };

  const formatCreatedAt = (dateString: string): string => {
    try {
      const date = new Date(dateString);
      const options: Intl.DateTimeFormatOptions = {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      };
      return date.toLocaleDateString("en-US", options);
    } catch {
      return dateString;
    }
  };

  const truncateContent = (content: string, maxLength: number = 100): string => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + "...";
  };

  const openAddModal = () => {
    setEditingNoteId(null);
    setNoteTitle("");
    setNoteContent("");
    setModalError("");
    setShowModal(true);
  };

  const openEditModal = (note: Note) => {
    setEditingNoteId(note.id);
    setNoteTitle(note.title);
    setNoteContent(note.content);
    setModalError("");
    setShowModal(true);
  };

  const saveNote = async () => {
    setModalError("");

    if (!noteTitle.trim()) {
      setModalError("Note title is required");
      return;
    }

    if (!noteContent.trim()) {
      setModalError("Note content is required");
      return;
    }

    try {
      setIsSaving(true);

      if (editingNoteId) {
        // Update existing note
        const updatedNote = await noteService.updateNote(editingNoteId, {
          title: noteTitle.trim(),
          content: noteContent.trim(),
        });
        setNotes(
          notes.map((note) =>
            note.id === editingNoteId ? updatedNote : note
          )
        );
        console.log(`✅ Note ${editingNoteId} updated`);
      } else {
        // Create new note
        const newNote = await noteService.createNote({
          title: noteTitle.trim(),
          content: noteContent.trim(),
        });
        setNotes([newNote, ...notes]);
        console.log("✅ New note created");
      }

      closeModal();
      Alert.alert("Success", editingNoteId ? "Note updated!" : "Note created!");
    } catch (error) {
      console.error("❌ Failed to save note:", error);
      setModalError(
        error instanceof Error ? error.message : "Failed to save note"
      );
    } finally {
      setIsSaving(false);
    }
  };

  const deleteNote = async (id: number) => {
    Alert.alert(
      "Delete Note",
      "Are you sure you want to delete this note?",
      [
        { text: "Cancel", onPress: () => {} },
        {
          text: "Delete",
          onPress: async () => {
            try {
              await noteService.deleteNote(id);
              setNotes(notes.filter((note) => note.id !== id));
              console.log(`✅ Note ${id} deleted`);
            } catch (error) {
              console.error("❌ Failed to delete note:", error);
              Alert.alert("Error", "Failed to delete note");
            }
          },
        },
      ]
    );
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingNoteId(null);
    setNoteTitle("");
    setNoteContent("");
    setModalError("");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Notes</Text>
          <Text style={styles.headerSubtitle}>
            {notes.length} {notes.length === 1 ? "note" : "notes"}
          </Text>
        </View>

        {isLoading ? (
          <View style={styles.emptyContainer}>
            <ActivityIndicator size="large" color={Colors.primary} />
          </View>
        ) : (
          <>
            <TouchableOpacity
              style={styles.addButton}
              onPress={openAddModal}
              disabled={isSaving}
            >
              <MaterialCommunityIcons name="plus" size={24} color="#fff" />
              <Text style={styles.addButtonText}>New Note</Text>
            </TouchableOpacity>

            <View style={styles.notesListContainer}>
              {notes.length === 0 ? (
                <View style={styles.emptyContainer}>
                  <View style={styles.emptyIcon}>
                    <MaterialCommunityIcons
                      name="file-document-outline"
                      size={56}
                      color={
                        isDark
                          ? Colors.dark.textSecondary
                          : Colors.textSecondary
                      }
                    />
                  </View>
                  <Text style={styles.emptyTitle}>No notes yet</Text>
                  <Text style={styles.emptyText}>
                    Create a note to keep track of your lessons and important
                    information.
                  </Text>
                </View>
              ) : (
                <FlatList
                  data={notes}
                  keyExtractor={(item) => item.id.toString()}
                  renderItem={({ item }) => (
                    <View style={styles.noteCard}>
                      <View style={styles.noteCardHeader}>
                        <Text style={styles.noteTitle} numberOfLines={2}>
                          {item.title}
                        </Text>
                        <View style={styles.noteActions}>
                          <TouchableOpacity
                            style={[styles.actionButton, styles.editButton]}
                            onPress={() => openEditModal(item)}
                            disabled={isSaving}
                          >
                            <MaterialCommunityIcons
                              name="pencil"
                              size={20}
                              color={Colors.primary}
                            />
                          </TouchableOpacity>
                          <TouchableOpacity
                            style={[styles.actionButton, styles.deleteButton]}
                            onPress={() => deleteNote(item.id)}
                            disabled={isSaving}
                          >
                            <MaterialCommunityIcons
                              name="delete-outline"
                              size={20}
                              color={Colors.error}
                            />
                          </TouchableOpacity>
                        </View>
                      </View>

                      <Text style={styles.noteContent}>
                        {truncateContent(item.content)}
                      </Text>

                      <Text style={styles.noteDate}>
                        {formatCreatedAt(item.created_at)}
                      </Text>
                    </View>
                  )}
                  contentContainerStyle={styles.flatListContent}
                  scrollEnabled={true}
                />
              )}
            </View>
          </>
        )}
      </View>

      <Modal
        visible={showModal}
        animationType="fade"
        transparent={true}
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {editingNoteId ? "Edit Note" : "Add New Note"}
            </Text>

            <Text style={styles.modalInputLabel}>Note Title</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Enter note title"
              placeholderTextColor={
                isDark
                  ? Colors.dark.textSecondary
                  : Colors.textSecondary
              }
              value={noteTitle}
              onChangeText={setNoteTitle}
            />

            <Text style={styles.modalInputLabel}>Note Content</Text>
            <TextInput
              style={[styles.modalInput, styles.modalContentInput]}
              placeholder="Enter note content"
              placeholderTextColor={
                isDark
                  ? Colors.dark.textSecondary
                  : Colors.textSecondary
              }
              value={noteContent}
              onChangeText={setNoteContent}
              multiline
            />

            {modalError ? (
              <Text style={styles.errorText}>{modalError}</Text>
            ) : null}

            <View style={styles.modalButtonContainer}>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalButtonSecondary]}
                onPress={closeModal}
                disabled={isSaving}
              >
                <Text style={styles.modalButtonSecondaryText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalButtonPrimary]}
                onPress={saveNote}
                disabled={isSaving}
              >
                {isSaving ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <Text
                    style={[
                      styles.modalButtonText,
                      styles.modalButtonPrimaryText,
                    ]}
                  >
                    {editingNoteId ? "Update Note" : "Save Note"}
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

