import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ScrollPickerVertical } from './ScrollPickerVertical';
import { ExDatePicker } from './theme';
import { TimePickerProps, TimeValue } from './types';

function toTimeValue(v: TimePickerProps['value']): TimeValue {
  if (!v) { const n = new Date(); return { hours: n.getHours(), minutes: n.getMinutes() }; }
  if (v instanceof Date) return { hours: v.getHours(), minutes: v.getMinutes() };
  return v;
}
const pad = (n: number) => n.toString().padStart(2, '0');

export function TimePicker({
  value, onChange, itemHeight, style, use12h = false,
  selectedColor, unselectedColor,
}: TimePickerProps) {
  const t = ExDatePicker.styles;
  const ih = itemHeight ?? t.itemHeight;
  const sc = selectedColor ?? t.selectedColor;
  const uc = unselectedColor ?? t.unselectedColor;
  const ff = t.fontFamily;
  const lc = t.lineColor;

  const [selected, setSelected] = useState<TimeValue>(() => toTimeValue(value));
  const selectedRef = useRef(selected);
  selectedRef.current = selected;
  const onChangeRef = useRef(onChange);
  useLayoutEffect(() => { onChangeRef.current = onChange; });

  const update = useCallback((patch: Partial<TimeValue>) => {
    const next = { ...selectedRef.current, ...patch };
    selectedRef.current = next;
    setSelected(next);
    onChangeRef.current?.(next);
  }, []);

  const hourEnd = use12h ? 12 : 23;
  const hourStart = use12h ? 1 : 0;
  const amPmLabels = useMemo(() => ['AM', 'PM'], []);
  const [amPm, setAmPm] = useState<0 | 1>(selected.hours >= 12 ? 1 : 0);
  useEffect(() => {
    if (value === undefined) return;
    const next = toTimeValue(value);
    selectedRef.current = next;
    setSelected(next);
    setAmPm(next.hours >= 12 ? 1 : 0);
  }, [value instanceof Date ? value.getTime() : value?.hours, value instanceof Date ? undefined : value?.minutes]);

  const displayHour = use12h ? ((selected.hours % 12) || 12) : selected.hours;

  const handleHourChange = (h: number) => {
    if (use12h) update({ hours: amPm === 1 ? (h === 12 ? 12 : h + 12) : h === 12 ? 0 : h });
    else update({ hours: h });
  };
  const handleAmPmChange = (idx: number) => {
    setAmPm(idx as 0 | 1);
    const cur = selected.hours % 12 || 12;
    update({ hours: idx === 1 ? (cur === 12 ? 12 : cur + 12) : cur === 12 ? 0 : cur });
  };

  return (
    <View style={[styles.root, style]}>
      <View style={styles.column}>
        <Text style={[styles.labelBase, t.columnLabel]}>Hour</Text>
        <ScrollPickerVertical start={hourStart} end={hourEnd} value={use12h ? displayHour : selected.hours}
          itemHeight={ih} onChangeValue={handleHourChange} displayValue={pad}
          selectedColor={sc} unselectedColor={uc} fontFamily={ff} lineColor={lc} />
      </View>
      <View style={styles.separator}><Text style={styles.separatorText}>:</Text></View>
      <View style={styles.column}>
        <Text style={[styles.labelBase, t.columnLabel]}>Min</Text>
        <ScrollPickerVertical start={0} end={59} value={selected.minutes}
          itemHeight={ih} onChangeValue={(m) => update({ minutes: m })} displayValue={pad}
          selectedColor={sc} unselectedColor={uc} fontFamily={ff} lineColor={lc} />
      </View>
      {use12h && (
        <View style={[styles.column, styles.columnNarrow]}>
          <Text style={[styles.labelBase, t.columnLabel]}> </Text>
          <ScrollPickerVertical start={0} end={1} value={amPm}
            itemHeight={ih} onChangeValue={handleAmPmChange} displayValue={(i) => amPmLabels[i]}
            selectedColor={sc} unselectedColor={uc} fontFamily={ff} lineColor={lc} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root:          { flexDirection: 'row', height: 200, alignItems: 'center', overflow: 'hidden' },
  column:        { flex: 1 },
  columnNarrow:  { flex: 0.7 },
  labelBase:     {},
  separator:     { width: 20, alignItems: 'center', justifyContent: 'center', paddingBottom: 4 },
  separatorText: { fontSize: 22, fontWeight: '300', color: '#999' },
});
