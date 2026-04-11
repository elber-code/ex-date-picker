import React, { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ScrollPickerVertical } from './ScrollPickerVertical';
import { ExDatePicker } from './theme';
import { DatePickerProps, DatePickerValue } from './types';

function today(): DatePickerValue { const d = new Date(); return { day: d.getDate(), month: d.getMonth(), year: d.getFullYear() }; }
function fromDate(d: Date): DatePickerValue { return { day: d.getDate(), month: d.getMonth(), year: d.getFullYear() }; }
function toDate(v: DatePickerValue): Date { return new Date(v.year, v.month, v.day); }
function daysInMonth(month: number, year: number): number { return new Date(year, month + 1, 0).getDate(); }
function getMonthNames(locale: string): string[] {
  return Array.from({ length: 12 }, (_, i) => new Date(2000, i, 1).toLocaleString(locale, { month: 'short' }));
}

export function DatePicker({
  value, onChange, minYear, maxYear, itemHeight, style, locale = 'en',
  selectedColor, unselectedColor,
}: DatePickerProps) {
  const t = ExDatePicker.styles;
  const ih = itemHeight ?? t.itemHeight;
  const sc = selectedColor ?? t.selectedColor;
  const uc = unselectedColor ?? t.unselectedColor;
  const ff = t.fontFamily;
  const lc = t.lineColor;

  const currentYear = new Date().getFullYear();
  const resolvedMinYear = minYear ?? currentYear - 100;
  const resolvedMaxYear = maxYear ?? currentYear + 10;

  const parseInitial = (): DatePickerValue => {
    if (!value) return today();
    if (value instanceof Date) return fromDate(value);
    return value;
  };

  const [selected, setSelected] = useState<DatePickerValue>(parseInitial);
  const selectedRef = useRef(selected);
  selectedRef.current = selected;
  const onChangeRef = useRef(onChange);
  useLayoutEffect(() => { onChangeRef.current = onChange; });

  const monthNames = useMemo(() => getMonthNames(locale), [locale]);
  const maxDay = daysInMonth(selected.month, selected.year);

  const update = useCallback((patch: Partial<DatePickerValue>) => {
    const next = { ...selectedRef.current, ...patch };
    const max = daysInMonth(next.month, next.year);
    if (next.day > max) next.day = max;
    setSelected(next);
    onChangeRef.current?.(toDate(next));
  }, []);

  return (
    <View style={[styles.root, style]}>
      <View style={styles.column}>
        <Text style={[styles.labelBase, t.columnLabel]}>Day</Text>
        <ScrollPickerVertical start={1} end={maxDay} value={selected.day} itemHeight={ih}
          onChangeValue={(d) => update({ day: d })} displayValue={(d) => d.toString().padStart(2, '0')}
          selectedColor={sc} unselectedColor={uc} fontFamily={ff} lineColor={lc} />
      </View>
      <View style={[styles.column, styles.columnWide]}>
        <Text style={[styles.labelBase, t.columnLabel]}>Month</Text>
        <ScrollPickerVertical start={0} end={11} value={selected.month} itemHeight={ih}
          onChangeValue={(m) => update({ month: m })} displayValue={(m) => monthNames[m]}
          selectedColor={sc} unselectedColor={uc} fontFamily={ff} lineColor={lc} />
      </View>
      <View style={[styles.column, styles.columnWide]}>
        <Text style={[styles.labelBase, t.columnLabel]}>Year</Text>
        <ScrollPickerVertical start={resolvedMinYear} end={resolvedMaxYear} value={selected.year} itemHeight={ih}
          onChangeValue={(y) => update({ year: y })} displayValue={(y) => y.toString()}
          selectedColor={sc} unselectedColor={uc} fontFamily={ff} lineColor={lc} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root:       { flexDirection: 'row', height: 200, overflow: 'hidden' },
  column:     { flex: 1 },
  columnWide: { flex: 1.4 },
  labelBase:  {},
});
