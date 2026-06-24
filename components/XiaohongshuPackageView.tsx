import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { CopyButton } from '@/components/CopyButton';
import { Brand } from '@/constants/Brand';
import type { PublishingPackage } from '@/src/types/content';

interface XiaohongshuPackageViewProps {
  pkg: PublishingPackage;
  showOpenHint?: boolean;
}

export function XiaohongshuPackageView({ pkg, showOpenHint }: XiaohongshuPackageViewProps) {
  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>小红书发布包</Text>
      </View>

      {showOpenHint && (
        <View style={styles.hintBox}>
          <Text style={styles.hintText}>
            小红书没有开放投稿 API。请复制下方内容，打开小红书 App 手动发布。
          </Text>
        </View>
      )}

      <Section title="标题备选（任选一个）">
        {pkg.titleOptions.map((title, i) => (
          <View key={title} style={styles.row}>
            <Text style={styles.rowIndex}>{i + 1}</Text>
            <Text style={styles.rowText} selectable>
              {title}
            </Text>
            <CopyButton label="复制" text={title} variant="secondary" />
          </View>
        ))}
      </Section>

      <Section title="正文 + 标签">
        <Text style={styles.caption} selectable>
          {pkg.caption}
        </Text>
        <View style={styles.copyRow}>
          <CopyButton label="复制正文" text={pkg.caption} />
        </View>
      </Section>

      <Section title="话题标签">
        <Text style={styles.hashtags} selectable>
          {pkg.hashtags.join(' ')}
        </Text>
        <View style={styles.copyRow}>
          <CopyButton label="复制标签" text={pkg.hashtags.join(' ')} variant="secondary" />
        </View>
      </Section>

      <Section title="封面建议">
        {pkg.coverSuggestions.map((tip) => (
          <Text key={tip} style={styles.tipItem}>
            • {tip}
          </Text>
        ))}
      </Section>

      <Section title="发布技巧">
        {pkg.postingTips.map((tip) => (
          <Text key={tip} style={styles.tipItem}>
            • {tip}
          </Text>
        ))}
      </Section>
    </ScrollView>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: Brand.primary,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 16,
  },
  badgeText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 13,
  },
  hintBox: {
    backgroundColor: '#FFF8E6',
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#FFE4A0',
  },
  hintText: {
    color: '#92400E',
    fontSize: 13,
    lineHeight: 20,
  },
  section: {
    backgroundColor: Brand.card,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Brand.border,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Brand.text,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  rowIndex: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#FFF0F3',
    color: Brand.primary,
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 22,
    overflow: 'hidden',
  },
  rowText: {
    flex: 1,
    fontSize: 14,
    color: Brand.text,
    lineHeight: 20,
  },
  caption: {
    fontSize: 14,
    color: Brand.text,
    lineHeight: 22,
    marginBottom: 12,
  },
  hashtags: {
    fontSize: 14,
    color: Brand.primary,
    lineHeight: 22,
    marginBottom: 12,
  },
  copyRow: {
    alignItems: 'flex-start',
  },
  tipItem: {
    fontSize: 13,
    color: Brand.textSecondary,
    lineHeight: 22,
    marginBottom: 4,
  },
});
