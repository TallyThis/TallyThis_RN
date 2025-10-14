import { StyleSheet } from 'react-native';

// TallyThis Brand Color Palette
export const colors = {
  // Primary brand color - Deep blue
  primary: {
    50: '#f0f4ff',
    100: '#e0e7ff',
    200: '#c7d2fe',
    300: '#a5b4fc',
    400: '#818cf8',
    500: '#2846a0', // Main primary color
    600: '#1e3c96', // Darker variant
    700: '#1a3a8a',
    800: '#1e3c96',
    900: '#1e3c96',
  },
  // Secondary accent color - Soft pinkish purple
  secondary: {
    50: '#fdf2f8',
    100: '#fce7f3',
    200: '#fbcfe8',
    300: '#f9a8d4',
    400: '#f472b6',
    500: '#e6aac8', // Main secondary color
    600: '#d946ef',
    700: '#be185d',
    800: '#9d174d',
    900: '#831843',
  },
  // Background colors
  background: {
    main: '#e6c8fa', // Light lavender purple
    card: '#e6d2fa', // Very light lavender
    highlight: '#e6aabe', // Light pink-lavender
  },
  // Text colors
  text: {
    primary: '#1e3c96', // Dark blue for main text
    secondary: '#2846a0', // Deep blue for secondary text
    muted: '#6b7280',
    light: '#9ca3af',
  },
  // Border colors
  border: {
    primary: '#e6aac8', // Soft pinkish purple
    light: '#e5e7eb',
    dark: '#374151',
  },
  // Status colors (keeping for functionality)
  success: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d',
    800: '#166534',
    900: '#14532d',
  },
  warning: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
    900: '#78350f',
  },
  error: {
    50: '#fef2f2',
    100: '#fee2e2',
    200: '#fecaca',
    300: '#fca5a5',
    400: '#f87171',
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c',
    800: '#991b1b',
    900: '#7f1d1d',
  },
  // Base colors
  white: '#ffffff',
  black: '#000000',
  // Legacy support for existing code
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  },
  // Legacy support
  red: {
    500: '#ef4444',
    600: '#dc2626',
  },
  blue: {
    400: '#60a5fa',
    500: '#2846a0',
    600: '#1e3c96',
  },
  green: {
    500: '#22c55e',
    600: '#16a34a',
  },
  purple: {
    500: '#e6aac8',
    600: '#d946ef',
  },
  yellow: {
    500: '#f59e0b',
    600: '#d97706',
  },
};

// Common styles
export const commonStyles = StyleSheet.create({
  // Flexbox
  flex1: { flex: 1 },
  flexRow: { flexDirection: 'row' },
  flexCol: { flexDirection: 'column' },
  itemsCenter: { alignItems: 'center' },
  itemsStart: { alignItems: 'flex-start' },
  itemsEnd: { alignItems: 'flex-end' },
  justifyCenter: { justifyContent: 'center' },
  justifyStart: { justifyContent: 'flex-start' },
  justifyEnd: { justifyContent: 'flex-end' },
  justifyBetween: { justifyContent: 'space-between' },
  justifyAround: { justifyContent: 'space-around' },
  justifyEvenly: { justifyContent: 'space-evenly' },

  // Spacing
  p2: { padding: 8 },
  p3: { padding: 12 },
  p4: { padding: 16 },
  p6: { padding: 24 },
  p8: { padding: 32 },
  px4: { paddingHorizontal: 16 },
  px6: { paddingHorizontal: 24 },
  py2: { paddingVertical: 8 },
  py3: { paddingVertical: 12 },
  py4: { paddingVertical: 16 },
  py6: { paddingVertical: 24 },
  py8: { paddingVertical: 32 },
  pt12: { paddingTop: 48 },
  pb4: { paddingBottom: 16 },
  pb6: { paddingBottom: 24 },
  pl4: { paddingLeft: 16 },
  pr4: { paddingRight: 16 },
  pr12: { paddingRight: 48 },

  m2: { margin: 8 },
  m4: { margin: 16 },
  m6: { margin: 24 },
  mx4: { marginHorizontal: 16 },
  mx6: { marginHorizontal: 24 },
  my2: { marginVertical: 8 },
  my4: { marginVertical: 16 },
  my6: { marginVertical: 24 },
  mt2: { marginTop: 8 },
  mt4: { marginTop: 16 },
  mt6: { marginTop: 24 },
  mt8: { marginTop: 32 },
  mb2: { marginBottom: 8 },
  mb4: { marginBottom: 16 },
  mb6: { marginBottom: 24 },
  mb8: { marginBottom: 32 },
  mr2: { marginRight: 8 },
  mr3: { marginRight: 12 },
  mr4: { marginRight: 16 },

  // Text
  textCenter: { textAlign: 'center' },
  textLeft: { textAlign: 'left' },
  textRight: { textAlign: 'right' },
  textWhite: { color: colors.white },
  textBlack: { color: colors.black },
  textGray500: { color: colors.gray[500] },
  textGray600: { color: colors.gray[600] },
  textGray700: { color: colors.gray[700] },
  textGray800: { color: colors.gray[800] },
  textBlue600: { color: colors.blue[600] },
  textRed600: { color: colors.red[600] },

  // Font weights
  fontNormal: { fontWeight: '400' as const },
  fontMedium: { fontWeight: '500' as const },
  fontSemibold: { fontWeight: '600' as const },
  fontBold: { fontWeight: '700' as const },

  // Font sizes
  textXs: { fontSize: 12 },
  textSm: { fontSize: 14 },
  textBase: { fontSize: 16 },
  textLg: { fontSize: 18 },
  textXl: { fontSize: 20 },
  text2xl: { fontSize: 24 },
  text4xl: { fontSize: 36 },

  // Background colors
  bgWhite: { backgroundColor: colors.white },
  bgBlack: { backgroundColor: colors.black },
  bgGray50: { backgroundColor: colors.gray[50] },
  bgGray100: { backgroundColor: colors.gray[100] },
  bgGray200: { backgroundColor: colors.gray[200] },
  bgBlue50: { backgroundColor: colors.primary[50] },
  bgBlue600: { backgroundColor: colors.blue[600] },
  bgRed50: { backgroundColor: '#fef2f2' },
  bgRed200: { backgroundColor: '#fecaca' },

  // Borders
  border: { borderWidth: 1 },
  borderGray200: { borderColor: colors.gray[200] },
  borderGray300: { borderColor: colors.gray[300] },
  borderBlue600: { borderColor: colors.blue[600] },
  borderRed200: { borderColor: '#fecaca' },
  rounded: { borderRadius: 8 },
  roundedLg: { borderRadius: 12 },
  roundedXl: { borderRadius: 16 },
  rounded2xl: { borderRadius: 16 },
  roundedFull: { borderRadius: 9999 },

  // Sizing
  w12: { width: 48 },
  w16: { width: 64 },
  w24: { width: 96 },
  wFull: { width: '100%' },
  h12: { height: 48 },
  h16: { height: 64 },
  h24: { height: 96 },
  hFull: { height: '100%' },

  // Positioning
  absolute: { position: 'absolute' as const },
  relative: { position: 'relative' as const },
  top0: { top: 0 },
  right3: { right: 12 },
  bottom0: { bottom: 0 },
  left0: { left: 0 },

  // Shadows
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  shadowLg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },

  // Overflow
  overflowHidden: { overflow: 'hidden' as const },

  // Opacity
  opacity50: { opacity: 0.5 },
  opacity80: { opacity: 0.8 },
});

// Helper function to combine styles
export const combineStyles = (...styles: any[]) => {
  return styles.filter(Boolean);
};
