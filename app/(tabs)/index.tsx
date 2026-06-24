import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MediaPicker } from '@/components/MediaPicker';
import { StepIndicator } from '@/components/StepIndicator';
import { TagInput } from '@/components/TagInput';
import { Brand } from '@/constants/Brand';
import { saveHistory } from '@/src/db/history';
import { buildXiaohongshuPackage } from '@/src/platforms/xiaohongshu';
import { standardizeContent } from '@/src/services/content';
import type { MediaSelection } from '@/src/types/content';

const STEPS = ['选择媒体', '编辑内容', '确认发布'];

export default function PublishScreen() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [media, setMedia] = useState<MediaSelection | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const goNext = () => {
    if (step === 1 && !media) {
      Alert.alert('请选择媒体', '需要选择一张图片或一个视频');
      return;
    }
    setStep((s) => Math.min(s + 1, 3) as 1 | 2 | 3);
  };

  const goBack = () => setStep((s) => Math.max(s - 1, 1) as 1 | 2 | 3);

  const handleGenerate = async () => {
    setSubmitting(true);
    try {
      const content = standardizeContent({ title, description, tags, media });
      const pkg = buildXiaohongshuPackage(content);
      const id = `xhs_${Date.now()}`;
      const record = {
        id,
        title: content.title,
        description: content.description,
        tags: content.tags,
        mediaUri: content.mediaUri,
        mediaType: content.mediaType,
        package: pkg,
        createdAt: new Date().toISOString(),
      };
      await saveHistory(record);
      router.push(`/package/${id}`);
    } catch {
      Alert.alert('生成失败', '请稍后重试');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled">
        <Text style={styles.heading}>发布中心</Text>
        <Text style={styles.subheading}>生成小红书发布包，一键复制发布</Text>

        <StepIndicator steps={STEPS} current={step} />

        {step === 1 && <MediaPicker value={media} onChange={setMedia} />}

        {step === 2 && (
          <View style={styles.form}>
            <Field label="标题">
              <TextInput
                style={styles.input}
                value={title}
                onChangeText={setTitle}
                placeholder="输入标题（可选，默认从文件名生成）"
                placeholderTextColor={Brand.textSecondary}
                maxLength={120}
              />
            </Field>
            <Field label="正文描述">
              <TextInput
                style={[styles.input, styles.textarea]}
                value={description}
                onChangeText={setDescription}
                placeholder="输入正文（可选）"
                placeholderTextColor={Brand.textSecondary}
                multiline
                maxLength={2000}
                textAlignVertical="top"
              />
            </Field>
            <Field label="话题标签">
              <TagInput tags={tags} onChange={setTags} />
            </Field>
          </View>
        )}

        {step === 3 && (
          <View style={styles.summary}>
            <SummaryRow label="媒体" value={media?.type === 'video' ? '视频' : '图片'} />
            <SummaryRow label="标题" value={title || '（自动生成）'} />
            <SummaryRow
              label="标签"
              value={tags.length > 0 ? tags.map((t) => `#${t}`).join(' ') : '（默认标签）'}
            />
            <View style={styles.platformNote}>
              <Text style={styles.platformNoteTitle}>📕 小红书</Text>
              <Text style={styles.platformNoteText}>
                将生成本地发布包，复制内容后在小红书 App 中手动发布。无需服务器。
              </Text>
            </View>
            <View style={styles.comingSoon}>
              <Text style={styles.comingSoonTitle}>即将支持</Text>
              <Text style={styles.comingSoonText}>抖音 · 快手 · B 站（直连官方 API）</Text>
            </View>
          </View>
        )}

        <View style={styles.nav}>
          {step > 1 && (
            <Pressable style={styles.backBtn} onPress={goBack}>
              <Text style={styles.backBtnText}>上一步</Text>
            </Pressable>
          )}
          {step < 3 ? (
            <Pressable style={[styles.nextBtn, step === 1 && styles.nextBtnFull]} onPress={goNext}>
              <Text style={styles.nextBtnText}>下一步</Text>
            </Pressable>
          ) : (
            <Pressable
              style={[styles.nextBtn, submitting && styles.nextBtnDisabled]}
              onPress={() => void handleGenerate()}
              disabled={submitting}>
              <Text style={styles.nextBtnText}>
                {submitting ? '生成中…' : '生成发布包'}
              </Text>
            </Pressable>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      {children}
    </View>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.summaryRow}>
      <Text style={styles.summaryLabel}>{label}</Text>
      <Text style={styles.summaryValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: Brand.background },
  container: { flex: 1, backgroundColor: Brand.background },
  content: { padding: 20, paddingBottom: 40 },
  heading: { fontSize: 26, fontWeight: '800', color: Brand.text },
  subheading: { fontSize: 14, color: Brand.textSecondary, marginTop: 4, marginBottom: 20 },
  form: { gap: 16 },
  field: { marginBottom: 4 },
  fieldLabel: { fontSize: 14, fontWeight: '600', color: Brand.text, marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: Brand.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: Brand.text,
    backgroundColor: Brand.card,
  },
  textarea: { minHeight: 100, paddingTop: 12 },
  summary: {
    backgroundColor: Brand.card,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: Brand.border,
  },
  summaryRow: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Brand.border,
  },
  summaryLabel: { width: 56, fontSize: 14, color: Brand.textSecondary },
  summaryValue: { flex: 1, fontSize: 14, color: Brand.text },
  platformNote: {
    marginTop: 16,
    backgroundColor: '#FFF0F3',
    borderRadius: 12,
    padding: 14,
  },
  platformNoteTitle: { fontSize: 15, fontWeight: '700', color: Brand.primary, marginBottom: 6 },
  platformNoteText: { fontSize: 13, color: Brand.textSecondary, lineHeight: 20 },
  comingSoon: {
    marginTop: 12,
    backgroundColor: Brand.background,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: Brand.border,
  },
  comingSoonTitle: { fontSize: 12, color: Brand.textSecondary, marginBottom: 4 },
  comingSoonText: { fontSize: 13, color: Brand.text, fontWeight: '500' },
  nav: { flexDirection: 'row', gap: 12, marginTop: 24 },
  backBtn: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Brand.border,
    backgroundColor: Brand.card,
  },
  backBtnText: { fontSize: 16, fontWeight: '600', color: Brand.text },
  nextBtn: {
    flex: 2,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    backgroundColor: Brand.primary,
  },
  nextBtnFull: { flex: 1 },
  nextBtnDisabled: { opacity: 0.6 },
  nextBtnText: { fontSize: 16, fontWeight: '700', color: '#FFF' },
});
