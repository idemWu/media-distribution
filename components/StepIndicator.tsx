import { StyleSheet, Text, View } from 'react-native';
import { Brand } from '@/constants/Brand';

interface StepIndicatorProps {
  steps: string[];
  current: number;
}

export function StepIndicator({ steps, current }: StepIndicatorProps) {
  return (
    <View style={styles.container}>
      {steps.map((label, index) => {
        const stepNum = index + 1;
        const isActive = stepNum === current;
        const isDone = stepNum < current;

        return (
          <View key={label} style={styles.step}>
            <View
              style={[
                styles.circle,
                isActive && styles.circleActive,
                isDone && styles.circleDone,
              ]}>
              <Text
                style={[
                  styles.circleText,
                  (isActive || isDone) && styles.circleTextActive,
                ]}>
                {stepNum}
              </Text>
            </View>
            <Text style={[styles.label, isActive && styles.labelActive]} numberOfLines={1}>
              {label}
            </Text>
            {index < steps.length - 1 && (
              <View style={[styles.line, isDone && styles.lineDone]} />
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  step: {
    flex: 1,
    alignItems: 'center',
    position: 'relative',
  },
  circle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Brand.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  circleActive: {
    backgroundColor: Brand.primary,
  },
  circleDone: {
    backgroundColor: Brand.success,
  },
  circleText: {
    fontSize: 14,
    fontWeight: '700',
    color: Brand.textSecondary,
  },
  circleTextActive: {
    color: '#FFFFFF',
  },
  label: {
    fontSize: 11,
    color: Brand.textSecondary,
    textAlign: 'center',
  },
  labelActive: {
    color: Brand.primary,
    fontWeight: '600',
  },
  line: {
    position: 'absolute',
    top: 16,
    left: '60%',
    right: '-40%',
    height: 2,
    backgroundColor: Brand.border,
    zIndex: -1,
  },
  lineDone: {
    backgroundColor: Brand.success,
  },
});
