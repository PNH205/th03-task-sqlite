import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { DANGER, INK, INK_SOFT, TEAL } from '../theme';

const formatDate = (iso) => {
  const d = new Date(iso);
  return `Tạo ngày ${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
};

export default function TaskRow({ task, onToggle, onEdit, onDelete }) {
  const done = task.completed === 1;
  return (
    <View style={styles.row}>
      <Pressable
        onPress={onToggle}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: done }}
        accessibilityLabel={task.title}
        style={styles.main}
      >
        <View style={[styles.check, done && styles.checkDone]}>
          {done && <Ionicons name="checkmark" size={18} color="#FFFFFF" />}
        </View>
        <View style={styles.text}>
          <Text style={[styles.title, done && styles.titleDone]}>{task.title}</Text>
          <Text style={styles.date}>{formatDate(task.created_at)}</Text>
        </View>
      </Pressable>
      <Pressable onPress={onEdit} accessibilityRole="button" accessibilityLabel={`Sửa ${task.title}`} style={styles.icon}>
        <Ionicons name="pencil" size={19} color={TEAL} />
      </Pressable>
      <Pressable onPress={onDelete} accessibilityRole="button" accessibilityLabel={`Xóa ${task.title}`} style={styles.icon}>
        <Ionicons name="trash-outline" size={20} color={DANGER} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingRight: 6, borderRadius: 18, backgroundColor: '#FFFFFF' },
  main: { flex: 1, minWidth: 0, flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 14, paddingLeft: 16 },
  check: { width: 28, height: 28, borderRadius: 14, borderWidth: 2.5, borderColor: TEAL, alignItems: 'center', justifyContent: 'center' },
  checkDone: { backgroundColor: TEAL },
  text: { flex: 1, minWidth: 0 },
  title: { fontSize: 17, lineHeight: 23, fontWeight: '600', color: INK },
  titleDone: { textDecorationLine: 'line-through', color: INK_SOFT },
  date: { marginTop: 3, fontSize: 13, color: INK_SOFT },
  icon: { width: 44, height: 48, alignItems: 'center', justifyContent: 'center' },
});
