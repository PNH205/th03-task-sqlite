import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { INK, INK_SOFT, TEAL } from '../theme';

// Ô tìm kiếm, viền đậm khi đang nhập
export default function SearchBox({ value, onChangeText, placeholder }) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={[styles.box, focused && styles.focused]}>
      <Ionicons name="search" size={20} color={INK_SOFT} />
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder}
        placeholderTextColor={INK_SOFT}
        accessibilityLabel={placeholder}
        autoCorrect={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    borderWidth: 2,
    borderColor: 'transparent',
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
  },
  focused: { borderColor: TEAL },
  // Khung ngoài đã có viền nên bỏ viền mặc định của trình duyệt
  input: { flex: 1, minWidth: 0, paddingVertical: 12, fontSize: 16, color: INK, outlineWidth: 0, outlineStyle: 'solid' },
});
