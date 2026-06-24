import { useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { Brand } from '@/constants/Brand';

interface CopyButtonProps {
  label: string;
  text: string;
  variant?: 'primary' | 'secondary';
}

export function CopyButton({ label, text, variant = 'primary' }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await Clipboard.setStringAsync(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Pressable
      onPress={() => void handleCopy()}
      style={[
        styles.button,
        variant === 'primary' ? styles.primary : styles.secondary,
      ]}>
      <Text
        style={[
          styles.label,
          variant === 'primary' ? styles.primaryLabel : styles.secondaryLabel,
        ]}>
        {copied ? '已复制' : label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    alignItems: 'center',
  },
  primary: {
    backgroundColor: Brand.primary,
  },
  secondary: {
    backgroundColor: '#FFF0F3',
    borderWidth: 1,
    borderColor: '#FFD6DE',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
  },
  primaryLabel: {
    color: '#FFFFFF',
  },
  secondaryLabel: {
    color: Brand.primary,
  },
});
