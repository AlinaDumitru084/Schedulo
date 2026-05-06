import { suggestPriority } from '../priority-suggester';

describe('suggestPriority', () => {
  it('should suggest "High" for high-priority keywords in title', () => {
    expect(suggestPriority('Urgent report')).toBe('High');
    expect(suggestPriority('Finish exam prep ASAP')).toBe('High');
    expect(suggestPriority('Important meeting notes')).toBe('High');
    expect(suggestPriority('Deadline for project')).toBe('High');
  });

  it('should suggest "High" for tasks due today or tomorrow', () => {
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);

    expect(suggestPriority('Task due today', today)).toBe('High');
    expect(suggestPriority('Task due tomorrow', tomorrow)).toBe('High');
  });

  it('should prioritize keyword over due date if both suggest high', () => {
    const today = new Date();
    expect(suggestPriority('Urgent task', today)).toBe('High');
  });

  it('should suggest "Low" for low-priority keywords in title', () => {
    expect(suggestPriority('Sometime later')).toBe('Low');
    expect(suggestPriority('Just an idea')).toBe('Low');
    expect(suggestPriority('Maybe tomorrow')).toBe('Low');
  });

  it('should suggest "Medium" if no specific keywords or urgent due date', () => {
    expect(suggestPriority('Regular task')).toBe('Medium');
    expect(suggestPriority('Another task', new Date(2026, 0, 1))).toBe('Medium'); // Far future date
    expect(suggestPriority('A task with no date')).toBe('Medium');
  });

  it('should handle empty title gracefully', () => {
    expect(suggestPriority('')).toBe('Medium');
    expect(suggestPriority('', new Date())).toBe('High'); // Due date still triggers high
  });

  it('should be case-insensitive for keywords', () => {
    expect(suggestPriority('urgent task')).toBe('High');
    expect(suggestPriority('URGENT TASK')).toBe('High');
    expect(suggestPriority('UrGeNt TaSk')).toBe('High');
  });
});