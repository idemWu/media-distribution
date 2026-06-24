import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useFocusEffect, useLocalSearchParams } from 'expo-router';
import { XiaohongshuPackageView } from '@/components/XiaohongshuPackageView';
import { Brand } from '@/constants/Brand';
import { getHistoryById } from '@/src/db/history';
import { openXiaohongshuApp } from '@/src/utils/openXiaohongshu';
import type { HistoryRecord } from '@/src/types/content';

export default function PackageDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [record, setRecord] = useState<HistoryRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [opening, setOpening] = useState(false);

  useFocusEffect(
    useCallback(() => {
      if (!id) return;
      setLoading(true);
      void getHistoryById(id).then((r) => {
        setRecord(r);
        setLoading(false);
      });
    }, [id]),
  );

  const handleOpenXhs = async () => {
    setOpening(true);
    try {
      const result = await openXiaohongshuApp();
      if (result === 'store') {
        Alert.alert('未安装小红书', '已跳转到下载页面，安装后请手动打开发布');
      }
    } catch {
      Alert.alert('打开失败', '请手动打开小红书 App');
    } finally {
      setOpening(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={Brand.primary} size="large" />
      </View>
    );
  }

  if (!record) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFound}>记录不存在</Text>
      </View>
    );
  }

  return (
      <View style={styles.container}>
        <XiaohongshuPackageView pkg={record.package} showOpenHint />
        <View style={styles.footer}>
          <Pressable
            style={[styles.openBtn, opening && styles.openBtnDisabled]}
            onPress={() => void handleOpenXhs()}
            disabled={opening}>
            <Text style={styles.openBtnText}>
              {opening ? '打开中…' : '复制内容后，打开小红书'}
            </Text>
          </Pressable>
        </View>
      </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Brand.background },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  notFound: { fontSize: 16, color: Brand.textSecondary },
  footer: {
    padding: 16,
    paddingBottom: 28,
    backgroundColor: Brand.card,
    borderTopWidth: 1,
    borderTopColor: Brand.border,
  },
  openBtn: {
    backgroundColor: Brand.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  openBtnDisabled: { opacity: 0.6 },
  openBtnText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
});
