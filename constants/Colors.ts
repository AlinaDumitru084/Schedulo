/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
    error: '#FF3B30', // Red for errors/high priority
    warning: '#FFCC00', // Yellow for warnings/medium priority
    success: '#34C759', // Green for success/low priority
    secondaryText: '#8E8E93', // A muted color for secondary text
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
    error: '#FF453A', // Darker red for errors/high priority
    warning: '#FFD60A', // Darker yellow for warnings/medium priority
    success: '#30D158', // Darker green for success/low priority
    secondaryText: '#8E8E93', // A muted color for secondary text
  },
};
