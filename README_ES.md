# @elberpg/ex-date-picker

Selectores de fecha y hora componibles para React Native / Expo.  
Columnas de scroll tipo drum — sin dependencias nativas, sin necesidad de `@elberpg/ex-modal`.

[![npm version](https://img.shields.io/npm/v/@elberpg/ex-date-picker.svg)](https://www.npmjs.com/package/@elberpg/ex-date-picker)
[![license](https://img.shields.io/npm/l/@elberpg/ex-date-picker.svg)](./LICENSE)
[![platform](https://img.shields.io/badge/platform-React%20Native%20%7C%20Expo-blue.svg)](https://reactnative.dev)

> **English docs:** [README.md](./README.md)

---

## Vista previa

| Default — Fecha | Default — Hora |
|:-:|:-:|
| ![Default date picker](./screenshots/date-picker-default.png) | ![Default time picker](./screenshots/time-picker-default.png) |

Totalmente personalizable con objetos de estilos globales — sin props adicionales.

| Dark ☕ — Fecha | Dark ☕ — Hora | Square ⬛ — Fecha | Square ⬛ — Hora |
|:-:|:-:|:-:|:-:|
| ![Dark date picker](./screenshots/theme-dark-date.png) | ![Dark time picker](./screenshots/theme-dark-time.png) | ![Square date picker](./screenshots/theme-square-date.png) | ![Square time picker](./screenshots/theme-square-time.png) |

---

## Instalación

```bash
npm install @elberpg/ex-date-picker
```

---

## Concepto — patrón composable

El picker y el modal son componentes independientes que se componen:

```tsx
<DatePickerModal visible={open} onClose={onClose} onConfirm={() => onConfirm(draft)}>
  <DatePicker value={draft} onChange={setDraft} />
</DatePickerModal>
```

Esto permite controlar los estilos de cada parte de forma independiente.

---

## DatePicker

Columnas de scroll para día, mes y año. Úsalo solo o dentro de cualquier modal.

```tsx
import { DatePicker } from '@elberpg/ex-date-picker';

<DatePicker
  value={date}
  onChange={setDate}
  locale="es-ES"
/>
```

### Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `value` | `Date \| DatePickerValue` | hoy | Valor actual |
| `onChange` | `(date: Date) => void` | — | Se llama en cada cambio de scroll |
| `locale` | `string` | `'en'` | Locale para nombres de mes |
| `minYear` | `number` | actual − 100 | Año mínimo |
| `maxYear` | `number` | actual + 10 | Año máximo |
| `itemHeight` | `number` | del tema | Altura de fila en px |
| `selectedColor` | `string` | del tema | Color del ítem seleccionado |
| `unselectedColor` | `string` | del tema | Color de ítems no seleccionados |
| `style` | `ViewStyle` | — | Estilo del contenedor |

---

## TimePicker

Columnas de scroll para hora y minutos. Soporta modo 12h (AM/PM).

```tsx
import { TimePicker } from '@elberpg/ex-date-picker';

<TimePicker
  value={time}
  onChange={setTime}
  use12h={false}
/>
```

### Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `value` | `TimeValue \| Date` | ahora | Valor actual |
| `onChange` | `(time: TimeValue) => void` | — | Se llama en cada cambio de scroll |
| `use12h` | `boolean` | `false` | Modo 12 horas con columna AM/PM |
| `itemHeight` | `number` | del tema | Altura de fila en px |
| `selectedColor` | `string` | del tema | Color del ítem seleccionado |
| `unselectedColor` | `string` | del tema | Color de ítems no seleccionados |
| `style` | `ViewStyle` | — | Estilo del contenedor |

### TimeValue

```ts
interface TimeValue {
  hours: number;    // 0–23 (o 1–12 en modo 12h)
  minutes: number;  // 0–59
}
```

---

## DatePickerModal — Modal nativo de RN

Bottom-sheet usando el componente `Modal` de React Native. Se renderiza sobre todo, incluyendo toasts.

```tsx
import { DatePicker, DatePickerModal } from '@elberpg/ex-date-picker';

const [open,  setOpen]  = useState(false);
const [date,  setDate]  = useState(new Date());
const [draft, setDraft] = useState(new Date());

// Al abrir: sincronizar draft con el valor actual
<Pressable onPress={() => { setDraft(date); setOpen(true); }}>
  <Text>{date.toLocaleDateString('es-ES')}</Text>
</Pressable>

<DatePickerModal
  visible={open}
  onClose={() => setOpen(false)}
  onConfirm={() => { setDate(draft); setOpen(false); }}
  title="Seleccionar fecha"
>
  <DatePicker value={draft} onChange={setDraft} locale="es-ES" />
</DatePickerModal>
```

---

## DatePickerModalOverlay — Overlay por estilos

Mismo API que `DatePickerModal` pero usa `position: absolute` en vez del `Modal` nativo.  
Evita conflictos con toasts, sheets y otros overlays. Debe colocarse en el nivel raíz.

```tsx
import { DatePicker, DatePickerModalOverlay } from '@elberpg/ex-date-picker';

<DatePickerModalOverlay
  visible={open}
  onClose={() => setOpen(false)}
  onConfirm={() => { setDate(draft); setOpen(false); }}
  title="Seleccionar fecha"
>
  <DatePicker value={draft} onChange={setDraft} />
</DatePickerModalOverlay>
```

---

## TimePickerModal / TimePickerModalOverlay

Mismo API que las variantes de fecha. Solo cambia `DatePicker` por `TimePicker` como hijo.

```tsx
import { TimePicker, TimePickerModal } from '@elberpg/ex-date-picker';

<TimePickerModal
  visible={open}
  onClose={() => setOpen(false)}
  onConfirm={() => { setTime(draft); setOpen(false); }}
  title="Seleccionar hora"
  clearable
  onClear={() => { setTime(undefined); setOpen(false); }}
>
  <TimePicker value={draft} onChange={setDraft} use12h />
</TimePickerModal>
```

---

## Props del modal — `PickerModalProps`

Compartidas por `DatePickerModal`, `DatePickerModalOverlay`, `TimePickerModal` y `TimePickerModalOverlay`.

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `visible` | `boolean` | — | Muestra u oculta el modal |
| `onClose` | `() => void` | — | Se llama al tocar el backdrop o Cancelar |
| `onConfirm` | `() => void` | — | Se llama al tocar Confirmar |
| `children` | `ReactNode` | — | El picker a renderizar dentro |
| `title` | `string` | — | Título del modal |
| `confirmLabel` | `string` | `'Confirm'` | Texto del botón confirmar |
| `cancelLabel` | `string` | `'Cancel'` | Texto del botón cancelar |
| `clearable` | `boolean` | `false` | Mostrar botón limpiar |
| `clearLabel` | `string` | `'Clear'` | Texto del botón limpiar |
| `onClear` | `() => void` | — | Se llama al limpiar |
| `btnConfirm` | `({ onPress }) => ReactNode` | — | Reemplaza el botón Confirmar |
| `btnCancel` | `({ onPress }) => ReactNode` | — | Reemplaza el botón Cancelar |
| `btnClear` | `({ onPress }) => ReactNode` | — | Reemplaza el botón Limpiar |

---

## Estilos globales

Hay dos objetos de estilos separados: uno para el picker y otro para el shell del modal.

### `ExDatePicker.styles` — picker (columnas de scroll)

```ts
import { ExDatePicker } from '@elberpg/ex-date-picker';

ExDatePicker.styles.selectedColor   = '#0a84ff';
ExDatePicker.styles.unselectedColor = '#8e8e93';
ExDatePicker.styles.itemHeight      = 52;
ExDatePicker.styles.fontFamily      = 'Georgia';
ExDatePicker.styles.lineColor       = '#3a3a3c';
ExDatePicker.styles.columnLabel     = { fontSize: 11, color: '#888', textTransform: 'uppercase' };
```

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `selectedColor` | `string` | Color del ítem seleccionado |
| `unselectedColor` | `string` | Color de ítems no seleccionados |
| `itemHeight` | `number` | Altura de cada fila en px |
| `fontFamily` | `string` | Familia tipográfica del texto del scroll |
| `lineColor` | `string` | Color de las dos líneas indicadoras de selección |
| `columnLabel` | `TextStyle` | Etiquetas de columna (DAY · MONTH · YEAR / HOUR · MIN) |

### `ExDatePickerModal.styles` — shell del modal

```ts
import { ExDatePickerModal } from '@elberpg/ex-date-picker';

ExDatePickerModal.styles.card = {
  backgroundColor: '#1c1c1e',
  borderTopLeftRadius: 28,
  borderTopRightRadius: 28,
};
ExDatePickerModal.styles.title          = { fontSize: 17, fontWeight: '700', color: '#fff' };
ExDatePickerModal.styles.btnConfirm     = { backgroundColor: '#0a84ff' };
ExDatePickerModal.styles.btnConfirmText = { fontSize: 15, fontWeight: '600', color: '#fff' };
ExDatePickerModal.styles.backdropColor  = 'rgba(0,0,0,0.65)';
```

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `card` | `ViewStyle` | Tarjeta principal (fondo, radio, padding) |
| `pill` | `ViewStyle` | Pastilla de arrastre |
| `title` | `TextStyle` | Título del modal (fontSize, color, fontFamily…) |
| `headerBorder` | `ViewStyle` | Separador debajo del título |
| `btnConfirm` | `ViewStyle` | Contenedor botón Confirmar |
| `btnCancel` | `ViewStyle` | Contenedor botón Cancelar |
| `btnClear` | `ViewStyle` | Contenedor botón Limpiar |
| `btnConfirmText` | `TextStyle` | Texto botón Confirmar |
| `btnCancelText` | `TextStyle` | Texto botón Cancelar |
| `btnClearText` | `TextStyle` | Texto botón Limpiar |
| `backdropColor` | `string` | Color + opacidad del backdrop (`rgba(…)`) |

---

## Ejemplo con botón personalizado

```tsx
<DatePickerModal
  btnConfirm={({ onPress }) => (
    <Pressable onPress={onPress} style={{ backgroundColor: '#0a84ff', borderRadius: 12, flex: 1, height: 48, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: '#fff', fontWeight: '700' }}>Listo</Text>
    </Pressable>
  )}
>
  <DatePicker value={draft} onChange={setDraft} />
</DatePickerModal>
```

---

## Regla importante

Coloca los modales **fuera** de cualquier `ScrollView`.

```tsx
// ✅ Correcto
return (
  <>
    <SafeAreaView>
      <ScrollView>...</ScrollView>
    </SafeAreaView>
    <DatePickerModal visible={open} onClose={onClose} onConfirm={onConfirm}>
      <DatePicker value={draft} onChange={setDraft} />
    </DatePickerModal>
  </>
);

// ❌ Incorrecto — el modal se desplazará con el scroll
return (
  <ScrollView>
    <DatePickerModal visible={open} .../>
  </ScrollView>
);
```
