import { TextStyle, ViewStyle } from 'react-native';

// ─── Picker styles ────────────────────────────────────────────────────────────

export type ExDatePickerStylesDef = {
  /** Column labels (DAY, MONTH, YEAR / HOUR, MIN) */
  columnLabel: TextStyle;
  /** Color of the selected item in the scroll picker */
  selectedColor: string;
  /** Color of unselected items */
  unselectedColor: string;
  /** Height of each scroll item in px */
  itemHeight: number;
  /** Font family for scroll items. Applies to all values in the picker. */
  fontFamily?: string;
  /** Color of the two selection indicator lines */
  lineColor?: string;
};

/**
 * Global styles for DatePicker / TimePicker.
 * Modify any field before rendering to apply globally.
 *
 * @example
 * import { ExDatePicker } from '@elberpg/ex-date-picker';
 * ExDatePicker.styles.selectedColor = '#0a84ff';
 */
export const ExDatePicker = {
  styles: {
    columnLabel:    { fontSize: 11, fontWeight: '500', color: '#999', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4, textAlign: 'center' } as TextStyle,
    selectedColor:   '#111',
    unselectedColor: '#111',
    itemHeight: 48,
  } as ExDatePickerStylesDef,
};

// ─── Modal styles ─────────────────────────────────────────────────────────────

export type ExDatePickerModalStylesDef = {
  /** Main modal card (background, border radius, padding) */
  card: ViewStyle;
  /** Drag pill at the top of the card */
  pill: ViewStyle;
  /** Title text */
  title: TextStyle;
  /** Separator below the title */
  headerBorder: ViewStyle;
  /** Confirm button container */
  btnConfirm: ViewStyle;
  /** Cancel button container */
  btnCancel: ViewStyle;
  /** Clear button container */
  btnClear: ViewStyle;
  /** Confirm button text */
  btnConfirmText: TextStyle;
  /** Cancel button text */
  btnCancelText: TextStyle;
  /** Clear button text */
  btnClearText: TextStyle;
  /** Semi-transparent backdrop color */
  backdropColor: string;
};

/**
 * Global styles for DatePickerModal / TimePickerModal.
 * Modify any field before rendering to apply globally.
 *
 * @example
 * import { ExDatePickerModal } from '@elberpg/ex-date-picker';
 * ExDatePickerModal.styles.card = { backgroundColor: '#1c1c1e', borderTopLeftRadius: 28, borderTopRightRadius: 28 };
 * ExDatePickerModal.styles.btnConfirm = { backgroundColor: '#0a84ff' };
 */
export const ExDatePickerModal = {
  styles: {
    card: {
      backgroundColor: '#fff',
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      paddingTop: 8,
      paddingBottom: 32,
      paddingHorizontal: 16,
      overflow: 'hidden',
    } as ViewStyle,
    pill: {
      width: 36, height: 4, backgroundColor: '#ddd',
      borderRadius: 2, alignSelf: 'center', marginBottom: 12,
    } as ViewStyle,
    title:        { fontSize: 16, fontWeight: '600', color: '#111' } as TextStyle,
    headerBorder: { borderBottomWidth: 0.5, borderBottomColor: '#e0e0e0', marginBottom: 12, paddingBottom: 12, alignItems: 'center' } as ViewStyle,
    btnConfirm:     { backgroundColor: '#111' } as ViewStyle,
    btnCancel:      { backgroundColor: '#f0f0f0' } as ViewStyle,
    btnClear:       { backgroundColor: '#fee2e2' } as ViewStyle,
    btnConfirmText: { fontSize: 15, fontWeight: '600', color: '#fff' } as TextStyle,
    btnCancelText:  { fontSize: 15, fontWeight: '500', color: '#333' } as TextStyle,
    btnClearText:   { fontSize: 15, fontWeight: '500', color: '#dc2626' } as TextStyle,
    backdropColor: 'rgba(0,0,0,0.45)',
  } as ExDatePickerModalStylesDef,
};
