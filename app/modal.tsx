import { Linking, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Brand } from '@/constants/Brand';

export default function AboutModal() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>一键分发</Text>
      <Text style={styles.version}>v1.0.0 · 纯客户端 · 开源</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>这是什么？</Text>
        <Text style={styles.body}>
          多平台内容分发工具的手机版。无需自建服务器，所有数据保存在本地。
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>当前支持</Text>
        <Text style={styles.body}>
          📕 小红书 — 生成发布包，复制文案后在 App 内手动发布{'\n\n'}
          🚧 抖音 / 快手 / B 站 — 即将支持（直连官方 API）
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>隐私</Text>
        <Text style={styles.body}>
          不上传任何内容到第三方服务器。媒体文件、发布记录均存储在本机。
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>开源</Text>
        <Text style={styles.body}>
          MIT License{'\n'}
          基于 Expo + React Native 构建
        </Text>
        <Text
          style={styles.link}
          onPress={() => void Linking.openURL('https://github.com')}>
          GitHub（部署后替换链接）
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Brand.background },
  content: { padding: 24, paddingBottom: 40 },
  title: { fontSize: 28, fontWeight: '800', color: Brand.text },
  version: { fontSize: 14, color: Brand.textSecondary, marginTop: 4, marginBottom: 24 },
  section: {
    backgroundColor: Brand.card,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Brand.border,
  },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: Brand.text, marginBottom: 8 },
  body: { fontSize: 14, color: Brand.textSecondary, lineHeight: 22 },
  link: { fontSize: 14, color: Brand.primary, marginTop: 8, fontWeight: '600' },
});
