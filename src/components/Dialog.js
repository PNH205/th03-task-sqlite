import { KeyboardAvoidingView, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { DANGER, INK, TEAL } from '../theme';

// Hộp thoại dùng chung cho sửa và xóa, chạy được trên cả điện thoại và trình duyệt
export default function Dialog({ visible, title, confirmText, danger, onCancel, onConfirm, children }) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <KeyboardAvoidingView style={styles.overlay} behavior="padding">
        <View style={styles.box} accessibilityViewIsModal>
          <Text style={styles.title}>{title}</Text>
          {children}
          <View style={styles.actions}>
            <Pressable accessibilityRole="button" style={[styles.button, styles.cancel]} onPress={onCancel}>
              <Text style={[styles.text, { color: INK }]}>Hủy</Text>
            </Pressable>
            <Pressable accessibilityRole="button" style={[styles.button, { backgroundColor: danger ? DANGER : TEAL }]} onPress={onConfirm}>
              <Text style={styles.text}>{confirmText}</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: 'rgba(12, 40, 37, 0.6)' },
  box: { width: '100%', maxWidth: 400, padding: 24, borderRadius: 24, backgroundColor: '#FFFFFF' },
  title: { marginBottom: 12, fontSize: 21, fontWeight: '800', color: INK },
  actions: { flexDirection: 'row', gap: 12, marginTop: 22 },
  button: { flex: 1, padding: 14, borderRadius: 14, alignItems: 'center' },
  cancel: { backgroundColor: '#E3ECEA' },
  text: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
});
