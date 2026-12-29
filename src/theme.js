import { createContext, useContext } from 'react';

// Tên phông chữ, được nạp trong App.js. Mỗi độ đậm là một phông riêng
export const FONT = {
  heading: 'BricolageGrotesque_800ExtraBold',
  body: 'BeVietnamPro_400Regular',
  bold: 'BeVietnamPro_600SemiBold',
};

// Chữ trên nền màu nhấn, giống nhau ở cả hai chế độ
export const INK = '#10302B';
export const LIME = '#C6F065';
export const DANGER = '#B3261E';

export const LIGHT = { dark: false, page: '#EAF1EE', surface: '#FFFFFF', text: INK, soft: '#4D6761', danger: DANGER };
export const DARK = { dark: true, page: '#091B18', surface: '#17322C', text: '#F0F8F5', soft: '#A9C1BB', danger: '#FF9C92' };

const ThemeContext = createContext(LIGHT);
export const ThemeProvider = ThemeContext.Provider;
export const useTheme = () => useContext(ThemeContext);

export const TITLE_MAX = 200;
