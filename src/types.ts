import React from 'react';
import { ViewStyle } from 'react-native';

/** Render prop type for action buttons in modals */
export type BtnRenderFn = (props: { onPress: () => void }) => React.ReactNode;

export interface ScrollPickerProps {
  itemHeight?: number;
  start?: number;
  end: number;
  value: number;
  onChangeValue: (value: number) => void;
  displayValue?: (value: number) => string;
  selectedColor?: string;
  unselectedColor?: string;
  fontFamily?: string;
  lineColor?: string;
  fontSize?: number;
  style?: ViewStyle;
}

export interface DatePickerValue {
  day: number;
  month: number;
  year: number;
}

export interface DatePickerProps {
  value?: Date | DatePickerValue;
  onChange?: (date: Date) => void;
  minYear?: number;
  maxYear?: number;
  itemHeight?: number;
  selectedColor?: string;
  unselectedColor?: string;
  style?: ViewStyle;
  locale?: string;
}

export interface TimeValue {
  hours: number;
  minutes: number;
}

export interface TimePickerProps {
  value?: TimeValue | Date;
  onChange?: (time: TimeValue) => void;
  itemHeight?: number;
  selectedColor?: string;
  unselectedColor?: string;
  style?: ViewStyle;
  use12h?: boolean;
}

/** Shared props for both DatePickerModal and DatePickerModalOverlay */
export interface PickerModalProps {
  visible: boolean;
  /** Called when the Confirm button is pressed */
  onConfirm: () => void;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  clearLabel?: string;
  clearable?: boolean;
  onClear?: () => void;
  /** Replaces the default Confirm button */
  btnConfirm?: BtnRenderFn;
  /** Replaces the default Cancel button */
  btnCancel?: BtnRenderFn;
  /** Replaces the default Clear button */
  btnClear?: BtnRenderFn;
}
