import { KeyboardAvoidingView, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { DANGER, FONT, useTheme } from '../theme';

// Hộp thoại dùng chung cho sửa và xóa, chạy được trên cả điện thoại và trình duyệt
export default function Dialog({ visible, title, confirmText, danger, onCancel, onConfirm, children }) {
  const theme = useTheme();
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <KeyboardAvoidingView style={styles.overlay} behavior="padding">
        <View style={[styles.box, { backgroundColor: theme.surface }]} accessibilityViewIsModal>
          <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
          {children}
          <View style={styles.actions}>
            <Pressable accessibilityRole="button" style={[styles.button, { backgroundColor: theme.page }]} onPress={onCancel}>
              <Text style={[styles.text, { color: theme.text }]}>Hủy</Text>
            </Pressable>
            <Pressable accessibilityRole="button" style={[styles.button, { backgroundColor: danger ? DANGER : theme.text }]} onPress={onConfirm}>
              <Text style={[styles.text, { color: danger ? '#FFFFFF' : theme.page }]}>{confirmText}</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: 'rgba(5, 18, 16, 0.68)' },
  box: { width: '100%', maxWidth: 400, padding: 24, borderRadius: 32 },
  title: { marginBottom: 12, fontFamily: FONT.heading, fontSize: 26, lineHeight: 34 },
  actions: { flexDirection: 'row', gap: 12, marginTop: 22 },
  button: { flex: 1, padding: 15, borderRadius: 20, alignItems: 'center' },
  text: { fontFamily: FONT.bold, fontSize: 16 },
});
