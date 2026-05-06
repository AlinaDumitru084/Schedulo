export type Priority = 'High' | 'Medium' | 'Low' | null;

const HIGH_PRIORITY_KEYWORDS = ['urgent', 'asap', 'important', 'exam', 'deadline', 'report'];
const LOW_PRIORITY_KEYWORDS = ['sometime', 'maybe', 'idea', 'later'];

export function suggestPriority(title: string, dueDate?: Date): Priority {
    const lowerCaseTitle = title.toLowerCase();

    // Check for high-priority keywords
    if (HIGH_PRIORITY_KEYWORDS.some(keyword => lowerCaseTitle.includes(keyword))) {
        return 'High';
    }

    // Check for due date proximity (today or tomorrow)
    if (dueDate) {
        const today = new Date();
        today.setHours(0, 0, 0, 0); // Normalize to start of day

        const tomorrow = new Date(today);
        tomorrow.setDate(today.getDate() + 1);

        const normalizedDueDate = new Date(dueDate);
        normalizedDueDate.setHours(0, 0, 0, 0);

        if (normalizedDueDate.getTime() === today.getTime() || normalizedDueDate.getTime() === tomorrow.getTime()) {
            return 'High';
        }
    }

    // Check for low-priority keywords
    if (LOW_PRIORITY_KEYWORDS.some(keyword => lowerCaseTitle.includes(keyword))) {
        return 'Low';
    }

    // Default to Medium if no specific keywords or urgent due date
    return 'Medium';
}