// TH03 - Quản lý công việc với SQLite
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, KeyboardAvoidingView, Pressable, StyleSheet, Text, TextInput, View, useColorScheme } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { BeVietnamPro_400Regular } from '@expo-google-fonts/be-vietnam-pro/400Regular';
import { BeVietnamPro_600SemiBold } from '@expo-google-fonts/be-vietnam-pro/600SemiBold';
import { BricolageGrotesque_800ExtraBold } from '@expo-google-fonts/bricolage-grotesque/800ExtraBold';
import Ionicons from '@expo/vector-icons/Ionicons';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Dialog from './src/components/Dialog';
import FadeIn from './src/components/FadeIn';
import FilterTabs from './src/components/FilterTabs';
import IconButton from './src/components/IconButton';
import ProgressCard from './src/components/ProgressCard';
import SearchBox from './src/components/SearchBox';
import TaskRow from './src/components/TaskRow';
import { addTask, getTasks, removeTask, renameTask, setCompleted } from './src/db/tasksDb';
import { DARK, FONT, INK, LIGHT, LIME, TITLE_MAX, ThemeProvider } from './src/theme';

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
  const [fontsLoaded, fontError] = useFonts({
    BeVietnamPro_400Regular,
    BeVietnamPro_600SemiBold,
    BricolageGrotesque_800ExtraBold,
  });
  const systemScheme = useColorScheme();
  const [chosenDark, setChosenDark] = useState(null); // null là theo cài đặt của máy
  const theme = (chosenDark ?? systemScheme === 'dark') ? DARK : LIGHT;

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
  const key = normalize(keyword.trim());
  const visible = all.filter((t) => filter.match(t) && normalize(t.title).includes(key));

  // Phông chữ lỗi thì vẫn chạy với phông của máy
  if (!fontsLoaded && !fontError) return null;

  const header = (
    <View style={styles.header}>
      <View style={styles.titleRow}>
        <Text style={[styles.heading, { color: theme.text }]} accessibilityRole="header">Công việc</Text>
        <IconButton
          icon={theme.dark ? 'sunny' : 'moon'}
          label={theme.dark ? 'Chuyển sang nền sáng' : 'Chuyển sang nền tối'}
          color={theme.text}
          background={theme.surface}
          onPress={() => setChosenDark(!theme.dark)}
        />
      </View>
      <ProgressCard done={done} total={all.length} />
      <SearchBox value={keyword} onChangeText={setKeyword} placeholder="Tìm công việc" />
      <FilterTabs options={FILTERS} value={filter} onChange={setFilter} />
    </View>
  );

  return (
    <SafeAreaProvider>
      <ThemeProvider value={theme}>
        <StatusBar style={theme.dark ? 'light' : 'dark'} />
        <SafeAreaView style={[styles.app, { backgroundColor: theme.page }]}>
          <KeyboardAvoidingView style={styles.frame} behavior="padding">
            {tasks === null ? (
              <ActivityIndicator size="large" color={theme.text} style={styles.loading} />
            ) : (
              <FlatList
                style={styles.fill}
                data={visible}
                keyExtractor={(item) => String(item.id)}
                contentContainerStyle={styles.list}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={header}
                ListEmptyComponent={
                  <Text style={[styles.empty, { color: theme.soft }]}>
                    {all.length ? 'Không có công việc phù hợp.' : 'Nhập việc đầu tiên vào ô bên dưới nhé.'}
                  </Text>
                }
                renderItem={({ item }) => (
                  <FadeIn>
                    <TaskRow
                      task={item}
                      onToggle={() => run(() => setCompleted(item.id, item.completed === 0))}
                      onEdit={() => setEditing({ id: item.id, title: item.title, error: '' })}
                      onDelete={() => setDeleting(item)}
                    />
                  </FadeIn>
                )}
              />
            )}

            <View style={styles.composer}>
              {error !== '' && <Text style={[styles.error, { color: theme.danger }]} accessibilityRole="alert">{error}</Text>}
              <View style={[styles.composerRow, { backgroundColor: theme.surface }]}>
                <TextInput
                  style={[styles.input, { color: theme.text }]}
                  value={title}
                  onChangeText={(text) => { setTitle(text); setError(''); }}
                  onSubmitEditing={add}
                  submitBehavior="submit"
                  maxLength={TITLE_MAX}
                  placeholder="Thêm công việc mới"
                  placeholderTextColor={theme.soft}
                  accessibilityLabel="Tên công việc mới"
                  returnKeyType="done"
                />
                <Pressable
                  onPress={add}
                  accessibilityRole="button"
                  accessibilityLabel="Thêm công việc"
                  style={({ pressed }) => [styles.add, pressed && styles.pressed]}
                >
                  <Ionicons name="add" size={30} color={INK} />
                </Pressable>
              </View>
            </View>
          </KeyboardAvoidingView>

          <Dialog visible={editing !== null} title="Sửa công việc" confirmText="Lưu" onCancel={() => setEditing(null)} onConfirm={saveEdit}>
            <TextInput
              style={[styles.editInput, { color: theme.text, backgroundColor: theme.page }]}
              value={editing?.title ?? ''}
              onChangeText={(text) => setEditing({ ...editing, title: text, error: '' })}
              maxLength={TITLE_MAX}
              multiline
              accessibilityLabel="Tên công việc"
            />
            {!!editing?.error && <Text style={[styles.error, { color: theme.danger }]} accessibilityRole="alert">{editing.error}</Text>}
          </Dialog>

          <Dialog visible={deleting !== null} title="Xóa công việc?" confirmText="Xóa" danger onCancel={() => setDeleting(null)} onConfirm={confirmDelete}>
            <Text style={[styles.dialogText, { color: theme.soft }]}>"{deleting?.title}" sẽ bị xóa khỏi máy và không khôi phục được.</Text>
          </Dialog>
        </SafeAreaView>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, alignItems: 'center' },
  fill: { flex: 1 },
  // Trên máy tính, nội dung nằm giữa và không quá rộng
  frame: { flex: 1, width: '100%', maxWidth: 560 },
  loading: { flex: 1 },
  list: { gap: 10, paddingHorizontal: 20, paddingBottom: 20 },
  header: { gap: 12, paddingBottom: 6 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12 },
  heading: { fontFamily: FONT.heading, fontSize: 30, lineHeight: 40 },
  empty: { marginTop: 36, fontFamily: FONT.body, fontSize: 16, lineHeight: 25, textAlign: 'center' },
  composer: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16 },
  composerRow: { flexDirection: 'row', alignItems: 'center', padding: 7, borderRadius: 34 },
  input: { flex: 1, minWidth: 0, height: 54, paddingHorizontal: 18, borderRadius: 27, fontFamily: FONT.body, fontSize: 16 },
  add: { width: 54, height: 54, borderRadius: 27, alignItems: 'center', justifyContent: 'center', backgroundColor: LIME },
  pressed: { transform: [{ scale: 0.94 }] },
  error: { marginBottom: 8, marginLeft: 6, fontFamily: FONT.bold, fontSize: 14.5, lineHeight: 22 },
  editInput: { marginBottom: 8, padding: 16, borderRadius: 20, fontFamily: FONT.body, fontSize: 17, lineHeight: 26 },
  dialogText: { fontFamily: FONT.body, fontSize: 16, lineHeight: 25 },
});
