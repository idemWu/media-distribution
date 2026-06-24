import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Brand } from '@/constants/Brand';

interface TagInputProps {
  tags: string[];
  onChange: (tags: string[]) => void;
}

export function TagInput({ tags, onChange }: TagInputProps) {
  const [input, setInput] = useState('');

  const addTag = (raw: string) => {
    const cleaned = raw.replace(/^#/, '').trim();
    if (cleaned && !tags.includes(cleaned) && tags.length < 20) {
      onChange([...tags, cleaned]);
    }
    setInput('');
  };

  const removeTag = (tag: string) => {
    onChange(tags.filter((t) => t !== tag));
  };

  return (
    <View>
      <View style={styles.tagRow}>
        {tags.map((tag) => (
          <Pressable key={tag} onPress={() => removeTag(tag)} style={styles.tag}>
            <Text style={styles.tagText}>#{tag} ×</Text>
          </Pressable>
        ))}
      </View>
      <TextInput
        style={styles.input}
        value={input}
        onChangeText={setInput}
        placeholder="输入标签，回车添加"
        placeholderTextColor={Brand.textSecondary}
        onSubmitEditing={() => addTag(input)}
        returnKeyType="done"
      />
      <Text style={styles.hint}>最多 20 个标签，点击标签可删除</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 8,
  },
  tag: {
    backgroundColor: '#FFF0F3',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  tagText: {
    color: Brand.primary,
    fontSize: 13,
    fontWeight: '500',
  },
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
  hint: {
    marginTop: 6,
    fontSize: 12,
    color: Brand.textSecondary,
  },
});
