import React from 'react';
import { View, Text, StyleSheet, Switch, Pressable } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import Colors from '../constants/Colors';

interface SettingsItemProps {
  title: string;
  description?: string;
  type: 'switch' | 'action';
  value?: boolean;
  onValueChange?: (value: boolean) => void;
  onPress?: () => void;
  disabled?: boolean;
}

export default function SettingsItem({
  title,
  description,
  type,
  value,
  onValueChange,
  onPress,
  disabled,
}: SettingsItemProps) {
  return (
    <Pressable
      style={[styles.container, disabled && styles.disabled]}
      onPress={type === 'action' ? onPress : undefined}
      disabled={disabled}
    >
      <View style={styles.contentContainer}>
        <Text style={styles.title}>{title}</Text>
        {description && <Text style={styles.description}>{description}</Text>}
      </View>
      
      {type === 'switch' ? (
        <Switch
          value={value}
          onValueChange={onValueChange}
          thumbColor={value ? Colors.dark.green[500] : Colors.dark.gray[400]}
          trackColor={{
            false: Colors.dark.gray[700],
            true: Colors.dark.green[900]
          }}
          disabled={disabled}
        />
      ) : (
        <ChevronRight size={20} color={Colors.dark.gray[500]} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: Colors.dark.cardBackground,
    marginBottom: 8,
    borderRadius: 12,
  },
  disabled: {
    opacity: 0.5,
  },
  contentContainer: {
    flex: 1,
    marginRight: 8,
  },
  title: {
    color: Colors.dark.text,
    fontSize: 16,
    fontWeight: '500',
  },
  description: {
    color: Colors.dark.gray[500],
    fontSize: 12,
    marginTop: 4,
  },
});