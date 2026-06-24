import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { Brand } from '@/constants/Brand';
import { deleteHistory, getHistoryList } from '@/src/db/history';
import type { HistoryRecord } from '@/src/types/content';

export default function HistoryScreen() {
  const router = useRouter();
  const [records, setRecords] = useState<HistoryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    const list = await getHistoryList();
    setRecords(list);
  }, []);

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      void load().finally(() => setLoading(false));
    }, [load]),
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  };

  const handleDelete = (id: string) => {
    Alert.alert('删除记录', '确定删除这条发布记录吗？', [
      { text: '取消', style: 'cancel' },
      {
        text: '删除',
        style: 'destructive',
        onPress: () => {
          void deleteHistory(id).then(load);
        },
      },
    ]);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={Brand.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>发布历史</Text>
      <Text style={styles.subheading}>本地保存，无需联网</Text>

      {records.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>📋</Text>
          <Text style={styles.emptyText}>还没有发布记录</Text>
          <Text style={styles.emptyHint}>在「发布」页生成第一个发布包</Text>
        </View>
      ) : (
        <FlatList
          data={records}
          keyExtractor={(item) => item.id}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={() => void onRefresh()} />
          }
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <Pressable
              style={styles.card}
              onPress={() => router.push(`/package/${item.id}`)}
              onLongPress={() => handleDelete(item.id)}>
              <View style={styles.cardHeader}>
                <View style={styles.platformBadge}>
                  <Text style={styles.platformBadgeText}>小红书</Text>
                </View>
                <Text style={styles.date}>{formatDate(item.createdAt)}</Text>
              </View>
              <Text style={styles.cardTitle} numberOfLines={2}>
                {item.title}
              </Text>
              <Text style={styles.cardTags} numberOfLines={1}>
                {item.tags.map((t) => `#${t}`).join(' ')}
              </Text>
            </Pressable>
          )}
        />
      )}
    </View>
  );
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Brand.background, padding: 20 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  heading: { fontSize: 26, fontWeight: '800', color: Brand.text },
  subheading: { fontSize: 14, color: Brand.textSecondary, marginTop: 4, marginBottom: 16 },
  list: { paddingBottom: 20 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 80 },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  emptyText: { fontSize: 17, fontWeight: '600', color: Brand.text },
  emptyHint: { fontSize: 13, color: Brand.textSecondary, marginTop: 4 },
  card: {
    backgroundColor: Brand.card,
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Brand.border,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  platformBadge: {
    backgroundColor: '#FFF0F3',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  platformBadgeText: { fontSize: 11, fontWeight: '700', color: Brand.primary },
  date: { fontSize: 12, color: Brand.textSecondary },
  cardTitle: { fontSize: 16, fontWeight: '600', color: Brand.text, marginBottom: 4 },
  cardTags: { fontSize: 13, color: Brand.textSecondary },
});
