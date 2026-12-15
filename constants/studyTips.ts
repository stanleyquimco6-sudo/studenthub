/**
 * Curated Study Tips
 * Collection of study advice to help students learn effectively
 */

export const STUDY_TIPS = [
  "Break your study sessions into 25-minute focused intervals (Pomodoro Technique)",
  "Review your notes within 24 hours to improve long-term retention",
  "Create a consistent study schedule and stick to it",
  "Active recall: test yourself instead of just re-reading",
  "Study in a quiet environment free from distractions",
  "Take handwritten notes — they help you retain information better",
  "Use the Feynman Technique: explain concepts in simple terms",
  "Get enough sleep — it's crucial for memory consolidation",
  "Mix up your study subjects to improve learning flexibility",
  "Teach what you've learned to someone else to deepen understanding",
  "Use visual aids like mind maps and diagrams for complex topics",
  "Take regular breaks to prevent burnout and improve focus",
  "Remove your phone while studying to minimize distractions",
  "Start with the hardest material when your mind is fresh",
  "Connect new information to things you already know",
  "Practice problems similar to what will appear on tests",
  "Join study groups to discuss and clarify difficult concepts",
  "Use active reading: highlight, annotate, and summarize",
  "Space out your studying instead of cramming at the last minute",
  "Reward yourself after completing study sessions",
];

/**
 * Get a random study tip
 */
export function getRandomStudyTip(): string {
  return STUDY_TIPS[Math.floor(Math.random() * STUDY_TIPS.length)];
}
