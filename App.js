// TH03 - Quản lý công việc với SQLite
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, KeyboardAvoidingView, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Ionicons from '@expo/vector-icons/Ionicons';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Dialog from './src/components/Dialog';
import SearchBox from './src/components/SearchBox';
import TaskRow from './src/components/TaskRow';
import { addTask, getTasks, removeTask, renameTask, setCompleted } from './src/db/tasksDb';
import { DANGER, INK, INK_SOFT, PAGE, TEAL, TITLE_MAX, YELLOW } from './src/theme';

const FILTERS = [
  { key: 'all', label: 'Tất cả', match: () => true },
  { key: 'todo', label: 'Đang làm', match: (t) => t.completed === 0 },
  { key: 'done', label: 'Đã xong', match: (t) => t.completed === 1 },
];

// Bỏ dấu và chữ hoa để "nop bai" tìm được "Nộp bài"
const normalize = (text) =>
  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();

const EMPTY_ERROR = 'Vui lòng nhập tên công việc';

export default function App() {
  const [tasks, setTasks] = useState(null); // null là đang đọc dữ liệu
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const [keyword, setKeyword] = useState('');
  const [filter, setFilter] = useState(FILTERS[0]);
  const [editing, setEditing] = useState(null); // { id, title, error }
  const [deleting, setDeleting] = useState(null);

  // Chạy một thao tác với SQLite rồi đọc lại danh sách. Trả về true nếu thành công
  const run = useCallback(async (action) => {
    try {
      await action?.();
      setTasks(await getTasks());
      setError('');
      return true;
    } catch (err) {
      console.warn(err);
      setTasks((old) => old ?? []);
      setError('Không truy cập được dữ liệu trên máy. Vui lòng thử lại.');
      return false;
    }
  }, []);

  useEffect(() => {
    run();
  }, [run]);

  const add = async () => {
    const value = title.trim();
    if (!value) return setError(EMPTY_ERROR);
    if (await run(() => addTask(value))) setTitle('');
  };

  const saveEdit = async () => {
    const value = editing.title.trim();
    if (!value) return setEditing({ ...editing, error: EMPTY_ERROR });
    if (await run(() => renameTask(editing.id, value))) setEditing(null);
  };

  const confirmDelete = async () => {
    await run(() => removeTask(deleting.id));
    setDeleting(null);
  };

  const all = tasks ?? [];
  const done = all.filter((t) => t.completed === 1).length;
  const percent = all.length ? Math.round((done / all.length) * 100) : 0;
  const key = normalize(keyword.trim());
  const visible = all.filter((t) => filter.match(t) && normalize(t.title).includes(key));

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <SafeAreaView style={styles.app}>
        <KeyboardAvoidingView style={styles.fill} behavior="padding">
          <View style={styles.header}>
            <View style={styles.frame}>
              <Text style={styles.heading} accessibilityRole="header">Công việc</Text>
              <Text style={styles.summary}>
                {all.length === 0 ? 'Chưa có công việc nào' : `Đã xong ${done} trên ${all.length} việc`}
              </Text>
              <View style={styles.track}>
                <View style={[styles.bar, { width: `${percent}%` }]} />
              </View>
            </View>
          </View>

          <View style={styles.content}>
            <View style={[styles.frame, styles.fill]}>
              <View style={styles.search}>
                <SearchBox value={keyword} onChangeText={setKeyword} placeholder="Tìm công việc" />
              </View>
              <View style={styles.filters}>
                {FILTERS.map((item) => (
                  <Pressable
                    key={item.key}
                    onPress={() => setFilter(item)}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: filter.key === item.key }}
                    style={[styles.filter, filter.key === item.key && styles.filterActive]}
                  >
                    <Text style={[styles.filterText, filter.key === item.key && styles.filterTextActive]}>{item.label}</Text>
                  </Pressable>
                ))}
              </View>

              {tasks === null ? (
                <ActivityIndicator size="large" color={TEAL} style={styles.loading} />
              ) : (
                <FlatList
                  data={visible}
                  keyExtractor={(item) => String(item.id)}
                  contentContainerStyle={styles.list}
                  keyboardShouldPersistTaps="handled"
                  ListEmptyComponent={
                    <Text style={styles.empty}>
                      {all.length ? 'Không có công việc phù hợp.' : 'Nhập việc đầu tiên vào ô bên dưới nhé.'}
                    </Text>
                  }
                  renderItem={({ item }) => (
                    <TaskRow
                      task={item}
                      onToggle={() => run(() => setCompleted(item.id, item.completed === 0))}
                      onEdit={() => setEditing({ id: item.id, title: item.title, error: '' })}
                      onDelete={() => setDeleting(item)}
                    />
                  )}
                />
              )}
            </View>
          </View>

          <View style={styles.composer}>
            <View style={styles.frame}>
              {error !== '' && <Text style={styles.error} accessibilityRole="alert">{error}</Text>}
              <View style={styles.composerRow}>
                <TextInput
                  style={styles.input}
                  value={title}
                  onChangeText={(text) => { setTitle(text); setError(''); }}
                  onSubmitEditing={add}
                  submitBehavior="submit"
                  maxLength={TITLE_MAX}
                  placeholder="Thêm công việc mới"
                  placeholderTextColor={INK_SOFT}
                  accessibilityLabel="Tên công việc mới"
                  returnKeyType="done"
                />
                <Pressable
                  onPress={add}
                  accessibilityRole="button"
                  accessibilityLabel="Thêm công việc"
                  style={({ pressed }) => [styles.add, pressed && styles.pressed]}
                >
                  <Ionicons name="add" size={28} color={INK} />
                </Pressable>
              </View>
            </View>
          </View>
        </KeyboardAvoidingView>

        <Dialog visible={editing !== null} title="Sửa công việc" confirmText="Lưu" onCancel={() => setEditing(null)} onConfirm={saveEdit}>
          <TextInput
            style={styles.editInput}
            value={editing?.title ?? ''}
            onChangeText={(text) => setEditing({ ...editing, title: text, error: '' })}
            maxLength={TITLE_MAX}
            multiline
            accessibilityLabel="Tên công việc"
          />
          {!!editing?.error && <Text style={styles.error} accessibilityRole="alert">{editing.error}</Text>}
        </Dialog>

        <Dialog visible={deleting !== null} title="Xóa công việc?" confirmText="Xóa" danger onCancel={() => setDeleting(null)} onConfirm={confirmDelete}>
          <Text style={styles.dialogText}>"{deleting?.title}" sẽ bị xóa khỏi máy và không khôi phục được.</Text>
        </Dialog>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: TEAL },
  fill: { flex: 1 },
  // Trên máy tính, nội dung nằm giữa và không quá rộng
  frame: { width: '100%', maxWidth: 560, alignSelf: 'center' },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24 },
  heading: { fontSize: 34, fontWeight: '800', letterSpacing: -0.5, color: '#FFFFFF' },
  summary: { marginTop: 4, fontSize: 16, color: '#FFFFFF' },
  track: { height: 10, marginTop: 16, borderRadius: 5, overflow: 'hidden', backgroundColor: '#083F3B' },
  bar: { height: '100%', borderRadius: 5, backgroundColor: YELLOW },
  content: { flex: 1, paddingHorizontal: 16, borderTopLeftRadius: 26, borderTopRightRadius: 26, backgroundColor: PAGE },
  search: { marginTop: 18 },
  filters: { flexDirection: 'row', gap: 8, marginTop: 12 },
  filter: { flex: 1, paddingVertical: 11, borderRadius: 12, alignItems: 'center', backgroundColor: '#DDE9E6' },
  filterActive: { backgroundColor: TEAL },
  filterText: { fontSize: 15, fontWeight: '700', color: INK },
  filterTextActive: { color: '#FFFFFF' },
  loading: { marginTop: 48 },
  list: { gap: 10, paddingTop: 16, paddingBottom: 24 },
  empty: { marginTop: 48, fontSize: 16, lineHeight: 24, textAlign: 'center', color: INK_SOFT },
  composer: { paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#FFFFFF' },
  composerRow: { flexDirection: 'row', gap: 10 },
  input: { flex: 1, minWidth: 0, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 16, fontSize: 16, color: INK, backgroundColor: PAGE },
  add: { width: 54, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: YELLOW },
  pressed: { opacity: 0.7 },
  error: { marginBottom: 8, fontSize: 15, fontWeight: '600', color: DANGER },
  editInput: { marginBottom: 8, padding: 14, borderRadius: 14, fontSize: 17, lineHeight: 24, color: INK, backgroundColor: PAGE },
  dialogText: { fontSize: 16, lineHeight: 23, color: INK_SOFT },
});
