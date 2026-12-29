import { Pressable, StyleSheet, Text, View } from 'react-native';
import { FONT, useTheme } from '../theme';

// options: [{ key, label }]
export default function FilterTabs({ options, value, onChange }) {
  const theme = useTheme();
  return (
    <View style={[styles.tabs, { backgroundColor: theme.surface }]}>
      {options.map((item) => {
        const selected = item.key === value.key;
        return (
          <Pressable
            key={item.key}
            onPress={() => onChange(item)}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            style={[styles.tab, selected && { backgroundColor: theme.text }]}
          >
            <Text style={[styles.text, { color: selected ? theme.page : theme.text }]}>{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  tabs: { flexDirection: 'row', padding: 5, borderRadius: 26 },
  tab: { flex: 1, height: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 22 },
  text: { fontFamily: FONT.bold, fontSize: 15 },
});
