import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { Brand } from '@/constants/Brand';
import type { MediaSelection } from '@/src/types/content';

interface MediaPickerProps {
  value: MediaSelection | null;
  onChange: (media: MediaSelection | null) => void;
}

export function MediaPicker({ value, onChange }: MediaPickerProps) {
  const pickMedia = async (source: 'library' | 'camera') => {
    const permission =
      source === 'library'
        ? await ImagePicker.requestMediaLibraryPermissionsAsync()
        : await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      Alert.alert('需要权限', '请允许访问相册或相机以选择媒体文件');
      return;
    }

    const result =
      source === 'library'
        ? await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images', 'videos'],
            quality: 0.9,
            videoMaxDuration: 600,
          })
        : await ImagePicker.launchCameraAsync({
            mediaTypes: ['images', 'videos'],
            quality: 0.9,
            videoMaxDuration: 600,
          });

    if (result.canceled || !result.assets[0]) return;

    const asset = result.assets[0];
    const isVideo = asset.type === 'video';

    onChange({
      uri: asset.uri,
      type: isVideo ? 'video' : 'image',
      fileName: asset.fileName ?? undefined,
    });
  };

  if (value) {
    return (
      <View style={styles.previewWrap}>
        {value.type === 'image' ? (
          <Image source={{ uri: value.uri }} style={styles.preview} contentFit="cover" />
        ) : (
          <View style={styles.videoPlaceholder}>
            <Text style={styles.videoIcon}>🎬</Text>
            <Text style={styles.videoLabel}>已选择视频</Text>
            {value.fileName && (
              <Text style={styles.fileName} numberOfLines={1}>
                {value.fileName}
              </Text>
            )}
          </View>
        )}
        <Pressable onPress={() => onChange(null)} style={styles.changeBtn}>
          <Text style={styles.changeBtnText}>重新选择</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.empty}>
      <Text style={styles.emptyIcon}>📷</Text>
      <Text style={styles.emptyTitle}>选择图片或视频</Text>
      <Text style={styles.emptyHint}>支持从相册选择或现场拍摄</Text>
      <View style={styles.btnRow}>
        <Pressable
          style={[styles.pickBtn, styles.pickBtnPrimary]}
          onPress={() => void pickMedia('library')}>
          <Text style={styles.pickBtnPrimaryText}>从相册选择</Text>
        </Pressable>
        <Pressable
          style={[styles.pickBtn, styles.pickBtnSecondary]}
          onPress={() => void pickMedia('camera')}>
          <Text style={styles.pickBtnSecondaryText}>拍摄</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  empty: {
    borderWidth: 2,
    borderColor: Brand.border,
    borderStyle: 'dashed',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    backgroundColor: Brand.card,
  },
  emptyIcon: {
    fontSize: 40,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: Brand.text,
    marginBottom: 4,
  },
  emptyHint: {
    fontSize: 13,
    color: Brand.textSecondary,
    marginBottom: 20,
  },
  btnRow: {
    flexDirection: 'row',
    gap: 12,
  },
  pickBtn: {
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  pickBtnPrimary: {
    backgroundColor: Brand.primary,
  },
  pickBtnPrimaryText: {
    color: '#FFF',
    fontWeight: '600',
    fontSize: 15,
  },
  pickBtnSecondary: {
    backgroundColor: '#FFF0F3',
    borderWidth: 1,
    borderColor: '#FFD6DE',
  },
  pickBtnSecondaryText: {
    color: Brand.primary,
    fontWeight: '600',
    fontSize: 15,
  },
  previewWrap: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: Brand.card,
    borderWidth: 1,
    borderColor: Brand.border,
  },
  preview: {
    width: '100%',
    height: 220,
  },
  videoPlaceholder: {
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1A1A2E',
  },
  videoIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  videoLabel: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  fileName: {
    color: '#AAA',
    fontSize: 12,
    marginTop: 4,
    paddingHorizontal: 16,
  },
  changeBtn: {
    padding: 12,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: Brand.border,
  },
  changeBtnText: {
    color: Brand.primary,
    fontWeight: '600',
    fontSize: 14,
  },
});
