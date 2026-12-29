import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { FONT, INK, LIME, useTheme } from '../theme';

const formatDate = (iso) => {
  const d = new Date(iso);
  if (d.toDateString() === new Date().toDateString()) return 'Tạo hôm nay';
  return `Tạo ngày ${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
};

export default function TaskRow({ task, onToggle, onEdit, onDelete }) {
  const theme = useTheme();
  const done = task.completed === 1;
  return (
    <View style={[styles.row, { backgroundColor: theme.surface }]}>
      <Pressable
        onPress={onToggle}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: done }}
        accessibilityLabel={task.title}
        style={({ pressed }) => [styles.main, pressed && styles.pressed]}
      >
        <View style={[styles.check, { borderColor: theme.soft }, done && styles.checkDone]}>
          {done && <Ionicons name="checkmark" size={21} color={INK} />}
        </View>
        <View style={styles.text}>
          <Text style={[styles.title, { color: theme.text }, done && [styles.titleDone, { color: theme.soft }]]}>{task.title}</Text>
          <Text style={[styles.date, { color: theme.soft }]}>{formatDate(task.created_at)}</Text>
        </View>
      </Pressable>
      <Pressable onPress={onEdit} accessibilityRole="button" accessibilityLabel={`Sửa ${task.title}`} style={styles.icon}>
        <Ionicons name="pencil" size={19} color={theme.text} />
      </Pressable>
      <Pressable onPress={onDelete} accessibilityRole="button" accessibilityLabel={`Xóa ${task.title}`} style={styles.icon}>
        <Ionicons name="trash-outline" size={20} color={theme.danger} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingRight: 8, borderRadius: 26 },
  main: { flex: 1, minWidth: 0, flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 16, paddingLeft: 16 },
  pressed: { opacity: 0.6 },
  check: { width: 34, height: 34, borderRadius: 17, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  checkDone: { borderColor: LIME, backgroundColor: LIME },
  text: { flex: 1, minWidth: 0 },
  title: { fontFamily: FONT.bold, fontSize: 16.5, lineHeight: 24 },
  titleDone: { textDecorationLine: 'line-through' },
  date: { marginTop: 2, fontFamily: FONT.body, fontSize: 13, lineHeight: 20 },
  icon: { width: 44, height: 48, alignItems: 'center', justifyContent: 'center' },
});
