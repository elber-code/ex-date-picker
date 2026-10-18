import React from 'react';
import { act, render } from '@testing-library/react-native';
import { DatePicker } from '../src/DatePicker';
import { TimePicker } from '../src/TimePicker';
import { ScrollPickerVertical } from '../src/ScrollPickerVertical';

jest.mock('../src/ScrollPickerVertical', () => {
  const React = require('react');
  const { View } = require('react-native');
  const Actual = jest.requireActual('../src/ScrollPickerVertical').ScrollPickerVertical;
  return { ScrollPickerVertical: (props: any) => React.createElement(View, { ...props, testID: 'scroll' }, React.createElement(Actual, props)) };
});

test('incluye las 12 y convierte correctamente mediodía y medianoche', async () => {
  const onChange = jest.fn();
  const view = await render(<TimePicker value={{ hours: 0, minutes: 15 }} use12h onChange={onChange} />);
  const pickers = view.getAllByTestId('scroll');
  expect(pickers[0].props.end).toBe(12);
  expect(pickers[0].props.value).toBe(12);
  await act(() => pickers[2].props.onChangeValue(1));
  expect(onChange).toHaveBeenLastCalledWith({ hours: 12, minutes: 15 });
  await act(() => view.getAllByTestId('scroll')[2].props.onChangeValue(0));
  expect(onChange).toHaveBeenLastCalledWith({ hours: 0, minutes: 15 });
});

test('refleja cambios externos de hora y AM/PM sin emitir onChange', async () => {
  const onChange = jest.fn();
  const view = await render(<TimePicker value={{ hours: 1, minutes: 2 }} use12h onChange={onChange} />);
  await view.rerender(<TimePicker value={{ hours: 23, minutes: 45 }} use12h onChange={onChange} />);
  const pickers = view.getAllByTestId('scroll');
  expect(pickers.map(p => p.props.value)).toEqual([11, 45, 1]);
  expect(onChange).not.toHaveBeenCalled();
});

test('ajusta el 31 de enero al último día de febrero bisiesto', async () => {
  const onChange = jest.fn();
  const view = await render(<DatePicker value={{day:31,month:0,year:2024}} onChange={onChange} />);
  await act(() => view.getAllByTestId('scroll')[1].props.onChangeValue(1));
  const date = onChange.mock.calls[0][0];
  expect([date.getFullYear(),date.getMonth(),date.getDate()]).toEqual([2024,1,29]);
});

test('sincroniza la fecha externa y respeta los límites de año', async () => {
  const onChange = jest.fn();
  const view = await render(<DatePicker value={{day:1,month:0,year:2024}} minYear={2020} maxYear={2030} onChange={onChange} />);
  await view.rerender(<DatePicker value={{day:31,month:1,year:2040}} minYear={2020} maxYear={2030} onChange={onChange} />);
  expect(view.getAllByTestId('scroll').map(p=>p.props.value)).toEqual([28,1,2030]);
  expect(onChange).not.toHaveBeenCalled();
});

test('actualiza el índice del scroll al cambiar sus límites', async () => {
  const { Animated } = require('react-native');
  const spring = jest.spyOn(Animated,'spring');
  const view = await render(<ScrollPickerVertical start={0} end={10} value={5} onChangeValue={jest.fn()} />);
  spring.mockClear();
  await view.rerender(<ScrollPickerVertical start={4} end={10} value={5} onChangeValue={jest.fn()} />);
  expect(spring).toHaveBeenCalledWith(expect.anything(),expect.objectContaining({toValue:-48}));
  spring.mockRestore();
});
