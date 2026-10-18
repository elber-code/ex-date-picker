import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  Animated,
  LayoutChangeEvent,
  PanResponder,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { ScrollPickerProps } from './types';

export function ScrollPickerVertical({
  itemHeight = 48,
  start = 0,
  end,
  value = 0,
  onChangeValue,
  displayValue,
  selectedColor = '#000',
  unselectedColor = '#000',
  fontFamily,
  lineColor = '#ccc',
  fontSize = 18,
  style,
}: ScrollPickerProps) {
  const [containerHeight, setContainerHeight] = useState(itemHeight * 3);
  const size = Math.max(0, end - start + 1);
  const values = Array.from({ length: size }, (_, i) => i + start);
  const spacing = containerHeight / 2 - itemHeight / 2;
  const formatValue = (n: number) => (displayValue ? displayValue(n) : n.toString());

  const [localValue, setLocalValue] = useState(value);
  useEffect(() => { setLocalValue(value); }, [value]);

  const clampedInitial = Math.max(start, Math.min(value, end));
  const initialIndex = clampedInitial - start;
  const translateY = useRef(new Animated.Value(-initialIndex * itemHeight)).current;
  const currentIndex = useRef(initialIndex);

  const sizeRef        = useRef(size);
  const valuesRef      = useRef(values);
  const onChangeRef    = useRef(onChangeValue);
  const itemHeightRef  = useRef(itemHeight);

  useLayoutEffect(() => {
    sizeRef.current       = size;
    valuesRef.current     = values;
    onChangeRef.current   = onChangeValue;
    itemHeightRef.current = itemHeight;
  });

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (_e, g) => {
        const h = itemHeightRef.current;
        const s = sizeRef.current;
        if (s === 0) return;
        const rawY = g.dy - currentIndex.current * h;
        translateY.setValue(clamp(rawY, -(s - 1) * h - h / 2, h / 2));
      },
      onPanResponderRelease: (_e, g) => {
        const h = itemHeightRef.current;
        const s = sizeRef.current;
        if (s === 0) return;
        const moved = Math.round(-g.dy / h);
        const newIndex = clamp(currentIndex.current + moved, 0, s - 1);
        currentIndex.current = newIndex;
        const newValue = valuesRef.current[newIndex];
        setLocalValue(newValue);
        onChangeRef.current(newValue);
        snapTo(newIndex);
      },
    }),
  ).current;

  function snapTo(index: number) {
    Animated.spring(translateY, {
      toValue: -index * itemHeightRef.current,
      useNativeDriver: true,
      damping: 20,
      stiffness: 200,
    }).start();
  }

  useEffect(() => {
    const clamped = Math.max(start, Math.min(value, end));
    const newIndex = clamped - start;
    currentIndex.current = newIndex;
    snapTo(newIndex);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, start, end, itemHeight]);

  const onLayout = (e: LayoutChangeEvent) => setContainerHeight(e.nativeEvent.layout.height);

  return (
    <View style={[styles.root, style]} onLayout={onLayout}>
      <View style={[styles.line, { top: spacing, backgroundColor: lineColor }]} pointerEvents="none" />
      <View style={[styles.line, { top: spacing + itemHeight, backgroundColor: lineColor }]} pointerEvents="none" />
      <View style={styles.overflow} {...panResponder.panHandlers}>
        <Animated.View style={[styles.list, { paddingVertical: spacing, transform: [{ translateY }] }]}>
          {values.map((v) => {
            const selected = v === localValue;
            return (
              <View key={v} style={[styles.item, { height: itemHeight }]}>
                <Text style={[styles.label, {
                  fontSize,
                  fontFamily,
                  color: selected ? selectedColor : unselectedColor,
                  opacity: selected ? 1 : 0.3,
                  fontWeight: selected ? '600' : '300',
                }]}>
                  {formatValue(v)}
                </Text>
              </View>
            );
          })}
        </Animated.View>
      </View>
    </View>
  );
}

function clamp(v: number, min: number, max: number) { return Math.max(min, Math.min(v, max)); }

const styles = StyleSheet.create({
  root:     { flex: 1, alignSelf: 'stretch', position: 'relative', paddingHorizontal: 4 },
  overflow: { flex: 1, overflow: 'hidden' },
  list:     { flexDirection: 'column' },
  item:     { alignItems: 'center', justifyContent: 'center', width: '100%' },
  label:    { textAlign: 'center' },
  line:     { position: 'absolute', left: 4, right: 4, height: StyleSheet.hairlineWidth, zIndex: 1 },
});
