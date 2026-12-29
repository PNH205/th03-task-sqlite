import { useEffect, useRef } from 'react';
import { AccessibilityInfo, Animated, Platform } from 'react-native';

// Nội dung hiện dần và trượt nhẹ lên khi xuất hiện.
// Bỏ hiệu ứng nếu người dùng bật giảm chuyển động trên máy
export default function FadeIn({ delay = 0, style, children }) {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    let active = true;
    AccessibilityInfo.isReduceMotionEnabled().then((reduced) => {
      if (!active) return;
      if (reduced) progress.setValue(1);
      else {
        Animated.timing(progress, {
          toValue: 1,
          duration: 260,
          delay,
          useNativeDriver: Platform.OS !== 'web',
        }).start();
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const translateY = progress.interpolate({ inputRange: [0, 1], outputRange: [14, 0] });
  return <Animated.View style={[style, { opacity: progress, transform: [{ translateY }] }]}>{children}</Animated.View>;
}
