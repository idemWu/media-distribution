export type MediaType = 'image' | 'video';

export type Platform = 'douyin' | 'kuaishou' | 'bilibili' | 'xiaohongshu';

export interface MediaSelection {
  uri: string;
  type: MediaType;
  fileName?: string;
}

export interface ContentInput {
  title?: string;
  description?: string;
  tags?: string[];
  media?: MediaSelection | null;
}

export interface StandardizedContent {
  title: string;
  description: string;
  tags: string[];
  mediaUri: string | null;
  mediaType: MediaType | null;
}

export interface PublishingPackage {
  titleOptions: string[];
  caption: string;
  hashtags: string[];
  coverSuggestions: string[];
  postingTips: string[];
}

export interface HistoryRecord {
  id: string;
  title: string;
  description: string;
  tags: string[];
  mediaUri: string | null;
  mediaType: MediaType | null;
  package: PublishingPackage;
  createdAt: string;
}

export const PLATFORM_LABELS: Record<Platform, string> = {
  douyin: '抖音',
  kuaishou: '快手',
  bilibili: '哔哩哔哩',
  xiaohongshu: '小红书',
};
