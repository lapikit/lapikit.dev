---
title: 'Textarea component'
category: 'Components'
head:
  title: 'Textarea'
  description: 'Explore the Textarea component of Lapikit: multi-line field with automatic height, character counter and validation states for Svelte and SvelteKit.'
keywords:
  - 'kit:textarea'
  - 'form'
  - 'textarea'
  - 'multi-line'
  - 'autosize'
  - 'counter'
navigation:
  label: 'Textarea'
  name: 'kit:textarea'
  description: 'Multi-line text field that can grow with its content.'
  added: 2026-12-14
---

The `kit:textarea` component is a text field with several lines, for a message, a comment or a description. Its height can follow the text, in pure CSS.

```repl svelte
/// title: textarea.svelte
/// presentation
/// example: components/textarea/preview.svelte
```

`kit:textarea` is a [Field](/docs/components/field) with a native `<textarea>`: it has the same label, messages, variants, sizes and snippets as a [Textfield](/docs/components/textfield). The `value` prop is bindable.

The attributes of a textarea (`name`, `required`, `maxlength`, `oninput`...) go on the `<textarea>`. `class`, `style`, `s-class` and `s-style` stay on the field.

## Examples of textarea

### autosize

With `autosize`, the field starts at `rows` lines and grows with the text. `maxRows` sets a limit, then the text scrolls.

- **autosize**: `boolean` = `false`
- **rows**: `number` = `3`
- **maxRows**: `number` = `undefined` => Only used with `autosize`.

```repl svelte
/// title: textarea.svelte
/// example: components/textarea/autosize.svelte
```

> `autosize` uses the CSS property [`field-sizing`](https://developer.mozilla.org/en-US/docs/Web/CSS/field-sizing). In a browser that does not support it, the field keeps the height of `rows` and the user can resize it.

### resize

By default, the user can change the height of the field with the handle in the corner. The handle is not shown when `autosize` manages the height.

- **resize**: `'vertical' | 'none'` = `'vertical'`

```repl svelte
/// title: textarea.svelte
/// example: components/textarea/resize.svelte
```

### message, error and counter

Show a helper text, a validation error or the number of characters. The message is visible on focus unless `persistentMessage` is set.

- **message**: `string` => Helper text shown below the field.
- **error**: `boolean` => Activates the error state.
- **errorMessage**: `string` => Message shown when `error` is `true`.
- **counter**: `boolean` => Shows the character count, with the limit when `maxlength` is set.

```repl svelte
/// title: textarea.svelte
/// example: components/textarea/message.svelte
```

### Variants

- **filled** (default): surface background (`--kit-color-surface-2`), or the `color` with a contrasted text.
- **tonal**: light tint of the color, text in the color.
- **outline**: transparent background with a border.
- **surface**: very light tint of the color with a soft border.
- **text**: transparent background with a line under the text.

- **variant**: `'filled' | 'tonal' | 'outline' | 'surface' | 'text'` = `'filled'`
- **color**: `string | false | { base?, active? }` = `undefined`

```repl svelte
/// title: textarea.svelte
/// example: components/textarea/variants.svelte
```

### Without preprocess Lapikit

If you aren't using the Lapikit preprocessor, import the component directly:

```repl js
import { KitTextarea } from 'lapikit/components';
```

## API Reference

**`kit:textarea`**

| props             | type                                                               | description                                                                     | default      |
| ----------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------- | ------------ |
| ref $bindable     | `HTMLElement`                                                      | Bindable reference to the rendered DOM element.                                 | `null`       |
| class             | `string \| array \| object`                                        | Classes of the field, with the rules of Svelte (clsx).                          |              |
| style             | `string`                                                           | Inline style of the field.                                                      |              |
| s-class           | `string \| array \| object`                                        | Classes of the field, merged with `class`.                                      |              |
| s-style           | `object`                                                           | Inline style as an object of property / value pairs.                            |              |
| value $bindable   | `string`                                                           | Text of the field.                                                              |              |
| rows              | `number`                                                           | Number of visible lines, the minimum with `autosize`.                           | `3`          |
| maxRows           | `number`                                                           | Maximum number of lines with `autosize`.                                        |              |
| autosize          | `boolean`                                                          | The height follows the text.                                                    | `false`      |
| resize            | `'vertical' \| 'none'`                                             | Lets the user change the height.                                                | `'vertical'` |
| placeholder       | `string`                                                           | Placeholder text.                                                               |              |
| counter           | `boolean`                                                          | Shows the character count.                                                      | `false`      |
| maxlength         | `number`                                                           | Maximum character count, also shown by the counter.                             |              |
| label             | `string`                                                           | Label above the field, linked to the textarea with `for`.                       |              |
| variant           | `'filled' \| 'tonal' \| 'outline' \| 'surface' \| 'text'`          | Visual style.                                                                   | `'filled'`   |
| size              | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                             | Height, padding, font and icon size (in `rem`).                                 | `'md'`       |
| density           | `'dense' \| 'compact' \| 'default' \| 'comfortable' \| 'spacious'` | Height and padding, from `-4px` to `+4px`.                                      | `'default'`  |
| rounded           | `0 \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'`              | Border radius.                                                                  | `'md'`       |
| color             | `string \| false \| { base?, active? }`                            | Color of the field, its use depends on the variant.                             |              |
| elevation         | `'0' \| '1' \| '2' \| '3' \| '4' \| '5' \| ElevationState`         | Add shadow effect.                                                              |              |
| error             | `boolean`                                                          | Activates error state.                                                          | `false`      |
| errorMessage      | `string`                                                           | Message shown when `error` is `true`.                                           |              |
| message           | `string`                                                           | Helper text below the field.                                                    |              |
| messagePrefix     | `string`                                                           | Leading text in the message row.                                                |              |
| messageSuffix     | `string`                                                           | Trailing text in the message row.                                               |              |
| persistentMessage | `boolean`                                                          | Always shows the message, not only on focus.                                    | `false`      |
| clearable         | `boolean`                                                          | Shows a clear button when the field has a value.                                | `false`      |
| clearLabel        | `string`                                                           | Accessible name of the clear button.                                            | `'Clear'`    |
| persistentClear   | `boolean`                                                          | With `clearable`, shows the button even without a value.                        | `false`      |
| disabled          | `boolean`                                                          | Disables the textarea.                                                          | `false`      |
| readonly          | `boolean`                                                          | Makes the textarea read-only.                                                   | `false`      |
| prefix            | `string`                                                           | Static text before the text.                                                    |              |
| suffix            | `string`                                                           | Static text after the text.                                                     |              |
| id                | `string`                                                           | Id of the `<textarea>`, generated when empty.                                   |              |
| prepend           | `Snippet`                                                          | Content outside the field, before it.                                           |              |
| append            | `Snippet`                                                          | Content outside the field, after it.                                            |              |
| prependInner      | `Snippet`                                                          | Content inside the field border, before the text.                               |              |
| appendInner       | `Snippet`                                                          | Content inside the field border, after the text.                                |              |
| ...attributes     | `HTMLTextareaAttributes`                                           | The other attributes go on the `<textarea>` (`name`, `required`, `oninput`...). |              |

The types `TextareaProps` and `TextareaResize` are exported by `lapikit/components`.
