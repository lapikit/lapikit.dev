---
title: 'Select component'
category: 'Components'
head:
  title: 'Select'
  description: 'Explore the Select component of Lapikit: single or multiple choice, option groups, keyboard navigation and form support for Svelte and SvelteKit.'
keywords:
  - 'kit:select'
  - 'form'
  - 'combobox'
  - 'listbox'
  - 'multiple'
  - 'options'
navigation:
  label: 'Select'
  name: 'kit:select'
  description: 'Choice of one or several options in a list.'
  added: 2026-12-14
---

The `kit:select` component lets the user choose one or several options in a list. It has the look of the other Lapikit fields, full keyboard navigation, and it works in a form like a native `<select>`.

```repl svelte
/// title: select.svelte
/// presentation
/// example: components/select/preview.svelte
```

`kit:select` is a [Field](/docs/components/field) with a list: it has the same label, messages, variants, sizes and snippets as a [Textfield](/docs/components/textfield). The `value` and `open` props are bindable.

## Examples of select

### Options

The `options` prop accepts three kinds of items, and you can mix them:

- `string` => The same text is the value and the label.
- `{ value, label, disabled? }` => The value can be a `string`, a `number` or a `boolean`, and `bind:value` keeps its type.
- `{ label, options, disabled? }` => A group of options under a title.

```repl svelte
/// title: select.svelte
/// example: components/select/options.svelte
```

A label that is too long for the field or the list is cut with an ellipsis, and the full text shows on hover. When `options` is empty, the list shows `emptyLabel`.

### multiple

With `multiple`, the user can check several options and the list stays open. `value` is then an array, always in the order of the options.

- **multiple**: `boolean` = `false`
- **clearable**: `boolean` = `false` => Adds a button that empties the selection.

```repl svelte
/// title: select.svelte
/// example: components/select/multiple.svelte
```

> Once cleared, `value` is `null` for a single select and `[]` with `multiple`.

### option

Use the `option` snippet to draw the options yourself. It receives the option and its state, `{ selected, active }`. The field still shows the `label`.

- **option**: `Snippet<[SelectOption, SelectOptionState]>` = `undefined`

```repl svelte
/// title: select.svelte
/// example: components/select/option.svelte
```

### Variants

- **filled** (default): surface background (`--kit-color-surface-2`), or the `color` with a contrasted text.
- **tonal**: light tint of the color, text in the color.
- **outline**: transparent background with a border.
- **surface**: very light tint of the color with a soft border.
- **text**: transparent background with a line under the value.

- **variant**: `'filled' | 'tonal' | 'outline' | 'surface' | 'text'` = `'filled'`
- **color**: `string | false | { base?, active? }` = `undefined`

```repl svelte
/// title: select.svelte
/// example: components/select/variants.svelte
```

### In a form

Give the select a `name` to send its value with the form. `required` and the reset of the form work like on a native `<select>`.

```repl svelte
/// title: select.svelte
/// example: components/select/form.svelte
```

> With `multiple`, read the values with `formData.getAll('name')`: `get` only returns the first one. A form always sends text, so a number or a boolean arrives as a string.

### Without preprocess Lapikit

If you aren't using the Lapikit preprocessor, import the component directly:

```repl js
import { KitSelect } from 'lapikit/components';
```

## Accessibility

`kit:select` follows the [select-only combobox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/) of the W3C. Give it a `label`, or an `aria-label` when there is no visible label.

| key                     | action                                                                                    |
| ----------------------- | ----------------------------------------------------------------------------------------- |
| `Enter`, `Space`        | Opens the list, then chooses the active option.                                           |
| `ArrowDown`, `ArrowUp`  | Opens the list, then moves to the next or previous option.                                |
| `Home`, `End`           | Goes to the first or last option.                                                         |
| `PageDown`, `PageUp`    | Moves by 10 options.                                                                      |
| Letters                 | Goes to the option that starts with the typed text.                                       |
| `Escape`                | Closes the list without a new choice.                                                     |
| `Tab`                   | Closes the list and moves to the next element. A single select chooses the active option. |
| `Ctrl + A` or `Cmd + A` | Checks or unchecks all the options, with `multiple`.                                      |

## API Reference

**`kit:select`**

| props             | type                                                               | description                                                                             | default        |
| ----------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------------------- | -------------- |
| ref $bindable     | `HTMLElement`                                                      | Bindable reference to the rendered DOM element.                                         | `null`         |
| class             | `string \| array \| object`                                        | Classes of the field, with the rules of Svelte (clsx).                                  |                |
| style             | `string`                                                           | Inline style of the field.                                                              |                |
| s-class           | `string \| array \| object`                                        | Classes of the field, merged with `class`.                                              |                |
| s-style           | `object`                                                           | Inline style as an object of property / value pairs.                                    |                |
| options           | `(string \| SelectOption \| SelectGroup)[]`                        | Options and groups of options.                                                          | `[]`           |
| value $bindable   | `SelectValue \| SelectValue[] \| null`                             | Chosen value, an array with `multiple`.                                                 |                |
| open $bindable    | `boolean`                                                          | Opens or closes the list.                                                               | `false`        |
| multiple          | `boolean`                                                          | Allows several choices.                                                                 | `false`        |
| placeholder       | `string`                                                           | Text shown when nothing is chosen.                                                      |                |
| emptyLabel        | `string`                                                           | Text of the list when there are no options.                                             | `'No options'` |
| name              | `string`                                                           | Name of the value in the form.                                                          |                |
| required          | `boolean`                                                          | A choice is needed to send the form.                                                    | `false`        |
| onchange          | `(value) => void`                                                  | Called with the new value after a choice.                                               |                |
| option            | `Snippet<[SelectOption, SelectOptionState]>`                       | Custom content of an option.                                                            |                |
| label             | `string`                                                           | Label above the field, also the name of the list.                                       |                |
| variant           | `'filled' \| 'tonal' \| 'outline' \| 'surface' \| 'text'`          | Visual style.                                                                           | `'filled'`     |
| size              | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                             | Height, padding, font and icon size (in `rem`).                                         | `'md'`         |
| density           | `'dense' \| 'compact' \| 'default' \| 'comfortable' \| 'spacious'` | Height and padding, from `-4px` to `+4px`.                                              | `'default'`    |
| rounded           | `0 \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'`              | Border radius.                                                                          | `'md'`         |
| color             | `string \| false \| { base?, active? }`                            | Color of the field, its use depends on the variant.                                     |                |
| elevation         | `'0' \| '1' \| '2' \| '3' \| '4' \| '5' \| ElevationState`         | Add shadow effect.                                                                      |                |
| error             | `boolean`                                                          | Activates error state.                                                                  | `false`        |
| errorMessage      | `string`                                                           | Message shown when `error` is `true`.                                                   |                |
| message           | `string`                                                           | Helper text below the field.                                                            |                |
| messagePrefix     | `string`                                                           | Leading text in the message row.                                                        |                |
| messageSuffix     | `string`                                                           | Trailing text in the message row.                                                       |                |
| persistentMessage | `boolean`                                                          | Always shows the message, not only on focus.                                            | `false`        |
| clearable         | `boolean`                                                          | Shows a clear button when a value is chosen.                                            | `false`        |
| clearLabel        | `string`                                                           | Accessible name of the clear button.                                                    | `'Clear'`      |
| persistentClear   | `boolean`                                                          | With `clearable`, shows the button even without a value.                                | `false`        |
| disabled          | `boolean`                                                          | Disables the select.                                                                    | `false`        |
| readonly          | `boolean`                                                          | Shows the value, the list does not open.                                                | `false`        |
| prefix            | `string`                                                           | Static text before the value.                                                           |                |
| id                | `string`                                                           | Id of the combobox, generated when empty.                                               |                |
| prepend           | `Snippet`                                                          | Content outside the field, before it.                                                   |                |
| append            | `Snippet`                                                          | Content outside the field, after it.                                                    |                |
| prependInner      | `Snippet`                                                          | Content inside the field border, before the value.                                      |                |
| appendInner       | `Snippet`                                                          | Content inside the field border, after the value.                                       |                |
| ...attributes     | `HTMLButtonAttributes`                                             | The other attributes go on the button that opens the list (`aria-label`, `onfocus`...). |                |

The types `SelectProps`, `SelectOption`, `SelectGroup`, `SelectItem`, `SelectValue` and `SelectOptionState` are exported by `lapikit/components`.
