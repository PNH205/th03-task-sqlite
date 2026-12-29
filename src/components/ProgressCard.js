import { StyleSheet, Text, View } from 'react-native';
import { FONT, INK, LIME } from '../theme';

const MAX_SEGMENTS = 14;

// Thẻ tiến độ: mỗi việc là một đoạn, việc xong được tô đậm.
// Nhiều việc quá thì đổi sang một thanh liền
export default function ProgressCard({ done, total }) {
  const left = total - done;
  let heading = `Còn ${left} việc`;
  if (total === 0) heading = 'Bắt đầu nào';
  else if (left === 0) heading = 'Xong hết rồi!';

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>{heading}</Text>
      <Text style={styles.text}>{total === 0 ? 'Chưa có công việc nào' : `Đã xong ${done} trên ${total} việc`}</Text>
      <View style={styles.bar}>
        {total > MAX_SEGMENTS ? (
          <View style={styles.track}>
            <View style={[styles.fill, { width: `${(done / total) * 100}%` }]} />
          </View>
        ) : (
          Array.from({ length: Math.max(total, 1) }, (_, i) => (
            <View key={i} style={[styles.segment, i < done && styles.segmentDone]} />
          ))
        )}
      </View>
    </View>
  );
}

const REST = 'rgba(16, 48, 43, 0.18)';
const styles = StyleSheet.create({
  card: { padding: 24, borderRadius: 34, backgroundColor: LIME },
  heading: { fontFamily: FONT.heading, fontSize: 46, lineHeight: 56, letterSpacing: -1, color: INK },
  text: { fontFamily: FONT.body, fontSize: 16, lineHeight: 25, color: INK },
  bar: { flexDirection: 'row', gap: 5, marginTop: 20 },
  segment: { flex: 1, height: 14, borderRadius: 7, backgroundColor: REST },
  segmentDone: { backgroundColor: INK },
  track: { flex: 1, height: 14, borderRadius: 7, overflow: 'hidden', backgroundColor: REST },
  fill: { height: '100%', borderRadius: 7, backgroundColor: INK },
});
