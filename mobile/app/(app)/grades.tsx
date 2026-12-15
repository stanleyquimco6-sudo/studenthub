/**
 * Study Planner Screen
 * Displays study plans and grade records from API
 * Features native date/time pickers for study plan creation
 */

import {
  View,
  Text,
  StyleSheet,
  useColorScheme,
  FlatList,
  TextInput,
  TouchableOpacity,
  RefreshControl,
  Alert,
  Modal,
  ScrollView,
} from "react-native";
import { useState, useEffect, useCallback } from "react";
import { useFocusEffect } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { DateTimePicker } from "../../components/DateTimePicker";
import { LoadingIndicator } from "../../components/LoadingIndicator";
import { StudyTimer } from "../../components/StudyTimer";
import { StudyStatsCard } from "../../components/StudyStatsCard";
import { Colors, Spacing, FontSize, Shadows, BorderRadius } from "../../constants";
import gradeService, { Grade } from "../../services/gradeService";
import studyPlanService, { StudyPlan } from "../../services/studyPlanService";

export default function GradesScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  // State for study plans
  const [studyPlans, setStudyPlans] = useState<StudyPlan[]>([]);
  const [grades, setGrades] = useState<Grade[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState<"study" | "grades">("study");

  // Modal state for new study plan
  const [studyModalVisible, setStudyModalVisible] = useState(false);
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [studyDate, setStudyDate] = useState<Date | null>(null);
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [endTime, setEndTime] = useState<Date | null>(null);

  // Modal state for new grade
  const [gradeModalVisible, setGradeModalVisible] = useState(false);
  const [gradeSubject, setGradeSubject] = useState("");
  const [gradeValue, setGradeValue] = useState("");
  const [remarks, setRemarks] = useState("");

  // Timer state
  const [timerVisible, setTimerVisible] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<StudyPlan | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  // Auto-refresh when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      fetchData();
    }, [])
  );

  const fetchData = async () => {
    try {
      setLoading(true);
      const [plansData, gradesData] = await Promise.all([
        studyPlanService.getStudyPlans(),
        gradeService.getGrades(),
      ]);
      
      console.log("Study Plans loaded:", plansData.length);
      console.log("Grades loaded:", gradesData.length);
      
      setStudyPlans(plansData);
      setGrades(gradesData);
    } catch (err: any) {
      console.error("Error fetching data:", err);
      Alert.alert("Error", err.message || "Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  };

  const formatTimeForAPI = (date: Date | null): string => {
    if (!date) return "";
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${hours}:${minutes}`;
  };

  const formatDateForAPI = (date: Date | null): string => {
    if (!date) return "";
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const addStudyPlan = async () => {
    if (!subject.trim() || !studyDate || !startTime || !endTime) {
      Alert.alert("Error", "Please fill in all required fields");
      return;
    }

    // Validate that end time is after start time
    if (endTime <= startTime) {
      Alert.alert("Error", "End time must be after start time");
      return;
    }

    try {
      const plan = await studyPlanService.createStudyPlan({
        subject,
        description,
        study_date: formatDateForAPI(studyDate),
        start_time: formatTimeForAPI(startTime),
        end_time: formatTimeForAPI(endTime),
      });
      setStudyPlans([...studyPlans, plan]);
      resetStudyForm();
      setStudyModalVisible(false);
      Alert.alert("Success", "Study plan created successfully");
    } catch (err: any) {
      Alert.alert("Error", err.message || "Failed to create study plan");
    }
  };

  const deleteStudyPlan = async (planId: number) => {
    try {
      await studyPlanService.deleteStudyPlan(planId);
      setStudyPlans(studyPlans.filter((p) => p.id !== planId));
      Alert.alert("Success", "Study plan deleted");
    } catch (err: any) {
      Alert.alert("Error", err.message || "Failed to delete study plan");
    }
  };

  const addGrade = async () => {
    if (!gradeSubject.trim() || !gradeValue.trim()) {
      Alert.alert("Error", "Please fill in all required fields");
      return;
    }

    try {
      const newGrade = await gradeService.createGrade({
        subject: gradeSubject,
        grade: gradeValue,
        remarks,
      });
      setGrades([...grades, newGrade]);
      resetGradeForm();
      setGradeModalVisible(false);
      Alert.alert("Success", "Grade added successfully");
    } catch (err: any) {
      Alert.alert("Error", err.message || "Failed to create grade");
    }
  };

  const deleteGrade = async (gradeId: number) => {
    try {
      await gradeService.deleteGrade(gradeId);
      setGrades(grades.filter((g) => g.id !== gradeId));
      Alert.alert("Success", "Grade deleted");
    } catch (err: any) {
      Alert.alert("Error", err.message || "Failed to delete grade");
    }
  };

  const resetStudyForm = () => {
    setSubject("");
    setDescription("");
    setStudyDate(null);
    setStartTime(null);
    setEndTime(null);
  };

  const resetGradeForm = () => {
    setGradeSubject("");
    setGradeValue("");
    setRemarks("");
  };

  const confirmDelete = (name: string, onDelete: () => void) => {
    Alert.alert("Delete", `Are you sure you want to delete ${name}?`, [
      { text: "Cancel" },
      { text: "Delete", onPress: onDelete, style: "destructive" },
    ]);
  };

  const handleStartTimer = (plan: StudyPlan) => {
    setSelectedPlan(plan);
    setTimerVisible(true);
  };

  const handleSessionComplete = (durationMinutes: number) => {
    // Refresh data after session is logged
    fetchData();
    Alert.alert(
      "Great Work! 🎉",
      `You studied for ${durationMinutes} minutes. Keep up the excellent progress!`
    );
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? Colors.dark.background : Colors.background,
    },
    tabContainer: {
      flexDirection: "row",
      backgroundColor: isDark ? Colors.dark.surface : Colors.white,
      borderBottomWidth: 1,
      borderBottomColor: isDark ? Colors.dark.border : Colors.border,
      paddingHorizontal: Spacing.md,
    },
    tab: {
      flex: 1,
      paddingVertical: Spacing.md,
      alignItems: "center",
      borderBottomWidth: 3,
      borderBottomColor: "transparent",
    },
    activeTab: {
      borderBottomColor: Colors.primary,
    },
    tabText: {
      fontSize: FontSize.base,
      fontWeight: "600",
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
    },
    activeTabText: {
      color: Colors.primary,
    },
    content: {
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.md,
    },
    addButton: {
      backgroundColor: Colors.primary,
      borderRadius: BorderRadius.lg,
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.lg,
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      gap: Spacing.md,
      marginBottom: Spacing.lg,
      ...Shadows.md,
    },
    addButtonText: {
      color: Colors.white,
      fontWeight: "bold",
      fontSize: FontSize.base,
    },
    card: {
      backgroundColor: isDark ? Colors.dark.surface : Colors.white,
      borderRadius: BorderRadius.lg,
      padding: Spacing.lg,
      marginBottom: Spacing.md,
      borderLeftWidth: 4,
      borderLeftColor: Colors.primary,
      ...Shadows.md,
    },
    cardHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: Spacing.md,
      gap: Spacing.md,
    },
    cardTitle: {
      fontSize: FontSize.lg,
      fontWeight: "700",
      color: isDark ? Colors.dark.text : Colors.text,
      flex: 1,
    },
    cardBadge: {
      backgroundColor: `${Colors.primary}20`,
      paddingVertical: Spacing.xs,
      paddingHorizontal: Spacing.sm,
      borderRadius: BorderRadius.sm,
      marginBottom: Spacing.sm,
    },
    badgeText: {
      fontSize: FontSize.xs,
      fontWeight: "600",
      color: Colors.primary,
      textTransform: "uppercase",
      letterSpacing: 0.5,
    },
    timeContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.md,
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.md,
      backgroundColor: `${Colors.primary}10`,
      borderRadius: BorderRadius.md,
      marginVertical: Spacing.md,
    },
    timeIcon: {
      color: Colors.primary,
    },
    timeText: {
      fontSize: FontSize.base,
      fontWeight: "600",
      color: isDark ? Colors.dark.text : Colors.text,
      flex: 1,
    },
    descriptionText: {
      fontSize: FontSize.base,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      lineHeight: 20,
      marginBottom: Spacing.md,
    },
    cardFooter: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingTop: Spacing.md,
      borderTopWidth: 1,
      borderTopColor: isDark ? Colors.dark.border : Colors.border,
      marginTop: Spacing.md,
    },
    cardDate: {
      fontSize: FontSize.sm,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
    },
    deleteButton: {
      padding: Spacing.sm,
      borderRadius: BorderRadius.md,
      backgroundColor: `${Colors.danger}10`,
    },
    gradeCard: {
      backgroundColor: isDark ? Colors.dark.surface : Colors.white,
      borderRadius: BorderRadius.lg,
      padding: Spacing.lg,
      marginBottom: Spacing.md,
      borderLeftWidth: 4,
      borderLeftColor: Colors.success,
      ...Shadows.md,
    },
    gradeHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: Spacing.md,
    },
    gradeTitle: {
      fontSize: FontSize.lg,
      fontWeight: "700",
      color: isDark ? Colors.dark.text : Colors.text,
      flex: 1,
    },
    gradeValue: {
      fontSize: FontSize['2xl'],
      fontWeight: "700",
      color: Colors.success,
      marginBottom: Spacing.sm,
    },
    gradeRemark: {
      fontSize: FontSize.base,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      lineHeight: 20,
    },
    emptyText: {
      textAlign: "center",
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      marginTop: Spacing.xxxl,
      fontSize: FontSize.base,
    },
    inputGroup: {
      marginBottom: Spacing.lg,
    },
    label: {
      fontSize: FontSize.base,
      fontWeight: "600",
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.sm,
    },
    input: {
      backgroundColor: isDark ? Colors.dark.background : Colors.background,
      borderRadius: BorderRadius.md,
      paddingHorizontal: Spacing.md,
      paddingVertical: Spacing.md,
      color: isDark ? Colors.dark.text : Colors.text,
      borderWidth: 1,
      borderColor: isDark ? Colors.dark.border : Colors.border,
    },
    textArea: {
      minHeight: 80,
      textAlignVertical: "top",
    },
    modalContent: {
      flex: 1,
      backgroundColor: isDark ? Colors.dark.background : Colors.background,
    },
    modalHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.lg,
      borderBottomWidth: 1,
      borderBottomColor: isDark ? Colors.dark.border : Colors.border,
    },
    modalTitle: {
      fontSize: FontSize.xl,
      fontWeight: "700",
      color: isDark ? Colors.dark.text : Colors.text,
    },
    scrollContent: {
      padding: Spacing.lg,
    },
    saveButton: {
      backgroundColor: Colors.primary,
      borderRadius: BorderRadius.lg,
      paddingVertical: Spacing.md,
      alignItems: "center",
      flexDirection: "row",
      justifyContent: "center",
      gap: Spacing.md,
      marginTop: Spacing.lg,
      ...Shadows.md,
    },
    saveButtonText: {
      color: Colors.white,
      fontWeight: "bold",
      fontSize: FontSize.base,
    },
  });

  if (loading) {
    return (
      <View style={styles.container}>
        <LoadingIndicator fullScreen label="Loading study planner..." />
      </View>
    );
  }

  return (
    <>
      <View style={styles.container}>
        {/* Tab Navigation */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === "study" && styles.activeTab]}
            onPress={() => setActiveTab("study")}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "study" && styles.activeTabText,
              ]}
            >
              📅 Study Plans
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === "grades" && styles.activeTab]}
            onPress={() => setActiveTab("grades")}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "grades" && styles.activeTabText,
              ]}
            >
              📊 Grades
            </Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        <FlatList
          contentContainerStyle={styles.content}
          data={activeTab === "study" ? (studyPlans as any) : (grades as any)}
          scrollEnabled={true}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          ListHeaderComponent={
            <>
              {activeTab === "study" && (
                <StudyStatsCard compact={true} />
              )}
              <TouchableOpacity
                style={styles.addButton}
                onPress={() =>
                  activeTab === "study"
                    ? setStudyModalVisible(true)
                    : setGradeModalVisible(true)
                }
              >
                <MaterialIcons name="add" size={20} color={Colors.white} />
                <Text style={styles.addButtonText}>
                  {activeTab === "study" ? "New Study Plan" : "New Grade"}
                </Text>
              </TouchableOpacity>
            </>
          }
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              {activeTab === "study"
                ? "No study plans yet. Create one to get started! 📚"
                : "No grades yet. Add one to track your progress! 🎯"}
            </Text>
          }
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) =>
            activeTab === "study" && "study_date" in item ? (
              <View style={styles.card}>
                <View style={styles.cardHeader}>
                  <View style={{ flex: 1 }}>
                    <View style={styles.cardBadge}>
                      <Text style={styles.badgeText}>Study Plan</Text>
                    </View>
                    <Text style={styles.cardTitle}>{item.subject}</Text>
                  </View>
                </View>

                {item.description && (
                  <Text style={styles.descriptionText}>{item.description}</Text>
                )}

                <View style={styles.timeContainer}>
                  <MaterialIcons
                    name="schedule"
                    size={20}
                    color={Colors.primary}
                    style={styles.timeIcon}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.timeText}>
                      {new Date(item.study_date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </Text>
                    <Text style={[styles.timeText, { fontSize: FontSize.base, fontWeight: "500" }]}>
                      {item.start_time} - {item.end_time}
                    </Text>
                  </View>
                </View>

                <View style={styles.cardFooter}>
                  <Text style={styles.cardDate}>
                    ⏱️ {(() => {
                      try {
                        const [startHour, startMin] = item.start_time.split(':').map(Number);
                        const [endHour, endMin] = item.end_time.split(':').map(Number);
                        const startTotalMins = startHour * 60 + startMin;
                        const endTotalMins = endHour * 60 + endMin;
                        const durationMins = endTotalMins - startTotalMins;
                        const hours = Math.floor(durationMins / 60);
                        const mins = durationMins % 60;
                        
                        if (hours > 0 && mins > 0) {
                          return `${hours}h ${mins}m`;
                        } else if (hours > 0) {
                          return `${hours}h`;
                        } else {
                          return `${mins}m`;
                        }
                      } catch {
                        return 'N/A';
                      }
                    })()}
                  </Text>
                  <View style={{ flexDirection: 'row', gap: Spacing.md }}>
                    <TouchableOpacity
                      style={{
                        paddingVertical: Spacing.xs,
                        paddingHorizontal: Spacing.md,
                        backgroundColor: Colors.primary,
                        borderRadius: BorderRadius.md,
                      }}
                      onPress={() => handleStartTimer(item)}
                    >
                      <Text style={{ color: Colors.white, fontWeight: '600', fontSize: FontSize.sm }}>
                        ▶️ Start
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={{ padding: Spacing.sm, borderRadius: BorderRadius.md, backgroundColor: `${Colors.danger}10` }}
                      onPress={() =>
                        confirmDelete(item.subject, () =>
                          deleteStudyPlan(item.id)
                        )
                      }
                    >
                      <MaterialIcons name="delete" size={20} color={Colors.danger} />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ) : activeTab === "grades" && "grade" in item ? (
              <View style={styles.gradeCard}>
                <View style={styles.gradeHeader}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.gradeTitle}>{item.subject}</Text>
                    <Text style={styles.gradeValue}>{item.grade}</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() =>
                      confirmDelete(item.subject, () =>
                        deleteGrade(item.id)
                      )
                    }
                  >
                    <MaterialIcons name="delete" size={20} color={Colors.danger} />
                  </TouchableOpacity>
                </View>
                {item.remarks && (
                  <Text style={styles.gradeRemark}>{item.remarks}</Text>
                )}
              </View>
            ) : null
          }
        />
      </View>

      {/* Study Plan Modal */}
      <Modal
        visible={studyModalVisible}
        animationType="slide"
        onRequestClose={() => setStudyModalVisible(false)}
      >
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>📚 New Study Plan</Text>
            <TouchableOpacity onPress={() => setStudyModalVisible(false)}>
              <MaterialIcons
                name="close"
                size={24}
                color={isDark ? Colors.dark.text : Colors.text}
              />
            </TouchableOpacity>
          </View>

          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Subject *</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter subject name"
                placeholderTextColor={isDark ? Colors.dark.textSecondary : Colors.textSecondary}
                value={subject}
                onChangeText={setSubject}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Description</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="What will you study? (e.g., Chapter 5, Practice Problems)"
                placeholderTextColor={isDark ? Colors.dark.textSecondary : Colors.textSecondary}
                value={description}
                onChangeText={setDescription}
                multiline
              />
            </View>

            {/* Date Picker */}
            <DateTimePicker
              label="Study Date"
              value={studyDate}
              onChange={setStudyDate}
              mode="date"
              required
              placeholder="Select study date"
            />

            {/* Start Time Picker */}
            <DateTimePicker
              label="Start Time"
              value={startTime}
              onChange={setStartTime}
              mode="time"
              required
              placeholder="Select start time"
            />

            {/* End Time Picker */}
            <DateTimePicker
              label="End Time"
              value={endTime}
              onChange={setEndTime}
              mode="time"
              required
              placeholder="Select end time"
            />

            <TouchableOpacity
              style={styles.saveButton}
              onPress={addStudyPlan}
            >
              <MaterialIcons name="check-circle" size={20} color={Colors.white} />
              <Text style={styles.saveButtonText}>Save Study Plan</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </Modal>

      {/* Grade Modal */}
      <Modal
        visible={gradeModalVisible}
        animationType="slide"
        onRequestClose={() => setGradeModalVisible(false)}
      >
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>📊 New Grade</Text>
            <TouchableOpacity onPress={() => setGradeModalVisible(false)}>
              <MaterialIcons
                name="close"
                size={24}
                color={isDark ? Colors.dark.text : Colors.text}
              />
            </TouchableOpacity>
          </View>

          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Subject *</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter subject name"
                placeholderTextColor={isDark ? Colors.dark.textSecondary : Colors.textSecondary}
                value={gradeSubject}
                onChangeText={setGradeSubject}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Grade *</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., A, B+, 95, 4.0"
                placeholderTextColor={isDark ? Colors.dark.textSecondary : Colors.textSecondary}
                value={gradeValue}
                onChangeText={setGradeValue}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Remarks</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Comments, notes, or feedback"
                placeholderTextColor={isDark ? Colors.dark.textSecondary : Colors.textSecondary}
                value={remarks}
                onChangeText={setRemarks}
                multiline
              />
            </View>

            <TouchableOpacity
              style={styles.saveButton}
              onPress={addGrade}
            >
              <MaterialIcons name="check-circle" size={20} color={Colors.white} />
              <Text style={styles.saveButtonText}>Save Grade</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </Modal>

      {/* Study Timer Modal */}
      {selectedPlan && (
        <StudyTimer
          visible={timerVisible}
          subject={selectedPlan.subject}
          plannedDurationMinutes={(() => {
            try {
              const [startHour, startMin] = selectedPlan.start_time.split(':').map(Number);
              const [endHour, endMin] = selectedPlan.end_time.split(':').map(Number);
              const startTotalMins = startHour * 60 + startMin;
              const endTotalMins = endHour * 60 + endMin;
              return endTotalMins - startTotalMins;
            } catch {
              return 60;
            }
          })()}
          studyPlanId={selectedPlan.id}
          onClose={() => {
            setTimerVisible(false);
            setSelectedPlan(null);
          }}
          onSessionComplete={handleSessionComplete}
        />
      )}
    </>
  );
}
