import { useEffect, useState } from 'react';
import * as Font from 'expo-font';
import Ionicons from '@expo/vector-icons/Ionicons';
import { BeVietnamPro_400Regular } from '@expo-google-fonts/be-vietnam-pro/400Regular';
import { BeVietnamPro_600SemiBold } from '@expo-google-fonts/be-vietnam-pro/600SemiBold';
import { BricolageGrotesque_800ExtraBold } from '@expo-google-fonts/bricolage-grotesque/800ExtraBold';

// Biểu tượng cũng là một phông chữ nên được nạp cùng lúc
const FONTS = {
  ...Ionicons.font,
  BeVietnamPro_400Regular,
  BeVietnamPro_600SemiBold,
  BricolageGrotesque_800ExtraBold,
};
const MAX_TRIES = 5;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Mạng yếu có thể làm trượt một lần tải, nên thử lại vài lần trước khi bỏ qua
const loadFont = async (name) => {
  for (let attempt = 1; attempt <= MAX_TRIES; attempt++) {
    try {
      await Font.loadAsync({ [name]: FONTS[name] });
      return;
    } catch (error) {
      console.warn(`Chưa nạp được phông ${name}, lần ${attempt}: ${error.message}`);
      if (attempt < MAX_TRIES) await wait(attempt * 500);
    }
  }
};

// Trả về true khi đã nạp xong. Phông nào vẫn lỗi thì ứng dụng dùng phông của máy
export default function useAppFonts() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      for (const name of Object.keys(FONTS)) await loadFont(name);
      if (active) setReady(true);
    })();
    return () => {
      active = false;
    };
  }, []);

  return ready;
}
