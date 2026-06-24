import type { PublishingPackage, StandardizedContent } from '../types/content';

export function buildXiaohongshuPackage(content: StandardizedContent): PublishingPackage {
  const baseTitle = content.title.trim() || '分享一个超赞的内容';
  const tags = content.tags.length > 0 ? content.tags : ['好物分享', '日常', '推荐'];

  const titleOptions = [
    `${baseTitle}🔥`,
    `${baseTitle} | 一定要看到最后`,
    `谁懂啊！${baseTitle}`,
    `${baseTitle}（附详细攻略）`,
    `沉浸式体验：${baseTitle}`,
  ];

  const hashtags = tags
    .map((tag) => tag.replace(/^#/, '').trim())
    .filter((tag) => tag.length > 0)
    .map((tag) => `#${tag}`);

  const caption = [content.description.trim() || baseTitle, '', hashtags.join(' ')]
    .join('\n')
    .trim();

  const coverSuggestions =
    content.mediaType === 'image'
      ? [
          '可直接使用已选图片作为封面',
          '叠加大字标题，突出核心卖点',
          '保持 3:4 竖版构图，主体居中',
        ]
      : [
          '从视频中截取信息量最大的一帧作为封面',
          '叠加 6-10 字的大字标题，制造好奇心',
          '使用 3:4 竖版构图，色彩鲜明、主体清晰',
        ];

  const postingTips = [
    '黄金发布时间：工作日 12:00-13:00 或 19:00-22:00',
    '正文前 2 行是黄金曝光位，先抛出钩子再展开',
    '话题标签控制在 5-10 个，混合大词与垂直小词',
    '引导互动：在结尾提出一个问题，鼓励评论',
    '发布后 1 小时内积极回复评论，提升流量权重',
  ];

  return {
    titleOptions,
    caption,
    hashtags,
    coverSuggestions,
    postingTips,
  };
}
