export const colors = {
  electricBlue: "#007AFF",
  electricGreen: "#00C853",
  bgLight: "#ffffff",
  bgDark: "#0b0b0f",
  textLight: "#0b0b0f",
  textDark: "#f5f7fb",
};

export const lightTheme = {
  colors: {
    background: colors.bgLight,
    text: colors.textLight,
    primary: colors.electricBlue,
    success: colors.electricGreen,
    card: "#f2f2f7",
  },
};

export const darkTheme = {
  colors: {
    background: colors.bgDark,
    text: colors.textDark,
    primary: colors.electricBlue,
    success: colors.electricGreen,
    card: "#18181f",
  },
};

export type AppTheme = typeof lightTheme;



