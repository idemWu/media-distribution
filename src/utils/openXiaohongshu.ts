import { Linking, Platform } from 'react-native';

const XHS_SCHEMES = ['xhsdiscover://home', 'redbook://'];

const STORE_LINKS = {
  ios: 'https://apps.apple.com/cn/app/id741292507',
  android: 'https://www.xiaohongshu.com/download',
  default: 'https://www.xiaohongshu.com/download',
};

export async function openXiaohongshuApp(): Promise<'opened' | 'store'> {
  for (const scheme of XHS_SCHEMES) {
    try {
      const canOpen = await Linking.canOpenURL(scheme);
      if (canOpen) {
        await Linking.openURL(scheme);
        return 'opened';
      }
    } catch {
      // try next scheme
    }
  }

  const storeUrl =
    Platform.OS === 'ios'
      ? STORE_LINKS.ios
      : Platform.OS === 'android'
        ? STORE_LINKS.android
        : STORE_LINKS.default;

  await Linking.openURL(storeUrl);
  return 'store';
}
