import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { FONT, useTheme } from '../theme';

// Ô tìm kiếm, viền đậm khi đang nhập
export default function SearchBox({ value, onChangeText, placeholder }) {
  const theme = useTheme();
  const [focused, setFocused] = useState(false);
  return (
    <View style={[styles.box, { backgroundColor: theme.surface, borderColor: focused ? theme.text : theme.surface }]}>
      <Ionicons name="search" size={20} color={theme.soft} />
      <TextInput
        style={[styles.input, { color: theme.text }]}
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder}
        placeholderTextColor={theme.soft}
        accessibilityLabel={placeholder}
        autoCorrect={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, borderWidth: 2, borderRadius: 20 },
  // Khung ngoài đã có viền nên bỏ viền mặc định của trình duyệt
  input: { flex: 1, minWidth: 0, paddingVertical: 13, fontFamily: FONT.body, fontSize: 16, outlineWidth: 0, outlineStyle: 'solid' },
});
