---
title: 'File input component'
category: 'Components'
head:
  title: 'File input'
  description: 'Explore the File input component of Lapikit: drag and drop, dropzone, multiple files, type and size checks for Svelte and SvelteKit forms.'
keywords:
  - 'kit:file-input'
  - 'form'
  - 'file'
  - 'upload'
  - 'dropzone'
  - 'drag and drop'
navigation:
  label: 'File input'
  name: 'kit:file-input'
  description: 'File picker with drag and drop and a list of files.'
  added: 2026-12-14
---

The `kit:file-input` component lets the user pick one or several files, with a click or with drag and drop.

```repl svelte
/// title: file-input.svelte
/// presentation
/// example: components/file-input/preview.svelte
```

`kit:file-input` is a [Field](/docs/components/field) with a native `<input type="file">`: it has the same label, messages, variants and sizes as a [Textfield](/docs/components/textfield). The `files` prop is bindable, and it is an array of [`File`](https://developer.mozilla.org/en-US/docs/Web/API/File): set it to `[]` to empty the field.

The component only picks the files. To send them, use a form or your own request.

## Examples of file input

### multiple

With `multiple`, the files are shown in a list and each one can be removed. A new choice is added to the list, and a file that is already there is not added twice.

- **multiple**: `boolean` = `false`
- **clearable**: `boolean` = `false` => Adds a button that removes all the files.

```repl svelte
/// title: file-input.svelte
/// example: components/file-input/multiple.svelte
```

### dropzone

Files can be dropped on any file input. `dropzone` turns the field into a large area that invites the user to do it.

- **dropzone**: `boolean` = `false`
- **placeholder**: `string` => Text of the area.

```repl svelte
/// title: file-input.svelte
/// example: components/file-input/dropzone.svelte
```

### accept and maxSize

The files are checked when they are picked and when they are dropped. The refused files are not added, and `onreject` receives them with the reason: `'type'` or `'size'`.

- **accept**: `string` => Accepted types, like on a native input: `image/*`, `.pdf`, `text/csv`...
- **maxSize**: `number` => Maximum size of a file, in bytes.
- **onreject**: `(rejections: { file, reason }[]) => void`

```repl svelte
/// title: file-input.svelte
/// example: components/file-input/reject.svelte
```

> Without `onreject`, a refused file is ignored without a message. These checks help the user, but they do not protect your server: always check the files there too.

### Variants

- **filled** (default): surface background (`--kit-color-surface-2`), or the `color` with a contrasted text.
- **tonal**: light tint of the color, text in the color.
- **outline**: transparent background with a border.
- **surface**: very light tint of the color with a soft border.
- **text**: transparent background with a line under the text.

- **variant**: `'filled' | 'tonal' | 'outline' | 'surface' | 'text'` = `'filled'`
- **color**: `string | false | { base?, active? }` = `undefined`

```repl svelte
/// title: file-input.svelte
/// example: components/file-input/variants.svelte
```

### In a form

Give the field a `name` to send the files with the form. `required` and the reset of the form work like on a native input.

```repl svelte
/// title: file-input.svelte
/// example: components/file-input/form.svelte
```

> To send files to a SvelteKit action, add `method="POST"` and `enctype="multipart/form-data"` to the `<form>`.

### Without preprocess Lapikit

If you aren't using the Lapikit preprocessor, import the component directly:

```repl js
import { KitFileInput } from 'lapikit/components';
```

## API Reference

**`kit:file-input`**

| props             | type                                                               | description                                                             | default           |
| ----------------- | ------------------------------------------------------------------ | ----------------------------------------------------------------------- | ----------------- |
| ref $bindable     | `HTMLElement`                                                      | Bindable reference to the rendered DOM element.                         | `null`            |
| class             | `string \| array \| object`                                        | Classes of the field, with the rules of Svelte (clsx).                  |                   |
| style             | `string`                                                           | Inline style of the field.                                              |                   |
| s-class           | `string \| array \| object`                                        | Classes of the field, merged with `class`.                              |                   |
| s-style           | `object`                                                           | Inline style as an object of property / value pairs.                    |                   |
| files $bindable   | `File[]`                                                           | Picked files.                                                           |                   |
| multiple          | `boolean`                                                          | Allows several files, shown in a list.                                  | `false`           |
| accept            | `string`                                                           | Accepted types and extensions.                                          |                   |
| maxSize           | `number`                                                           | Maximum size of a file, in bytes.                                       |                   |
| onreject          | `(rejections: FileInputRejection[]) => void`                       | Called with the refused files and the reason.                           |                   |
| dropzone          | `boolean`                                                          | Shows a large drop area.                                                | `false`           |
| placeholder       | `string`                                                           | Text shown when there is no file, and above the list with `multiple`.   | `'Choose a file'` |
| removeLabel       | `string`                                                           | Accessible name of the remove buttons, followed by the file name.       | `'Remove'`        |
| name              | `string`                                                           | Name of the files in the form.                                          |                   |
| required          | `boolean`                                                          | A file is needed to send the form.                                      | `false`           |
| label             | `string`                                                           | Label above the field, linked to the input with `for`.                  |                   |
| variant           | `'filled' \| 'tonal' \| 'outline' \| 'surface' \| 'text'`          | Visual style.                                                           | `'filled'`        |
| size              | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                             | Height, padding, font and icon size (in `rem`).                         | `'md'`            |
| density           | `'dense' \| 'compact' \| 'default' \| 'comfortable' \| 'spacious'` | Height and padding, from `-4px` to `+4px`.                              | `'default'`       |
| rounded           | `0 \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'`              | Border radius.                                                          | `'md'`            |
| color             | `string \| false \| { base?, active? }`                            | Color of the field, its use depends on the variant.                     |                   |
| elevation         | `'0' \| '1' \| '2' \| '3' \| '4' \| '5' \| ElevationState`         | Add shadow effect.                                                      |                   |
| error             | `boolean`                                                          | Activates error state.                                                  | `false`           |
| errorMessage      | `string`                                                           | Message shown when `error` is `true`.                                   |                   |
| message           | `string`                                                           | Helper text below the field.                                            |                   |
| messagePrefix     | `string`                                                           | Leading text in the message row.                                        |                   |
| messageSuffix     | `string`                                                           | Trailing text in the message row.                                       |                   |
| persistentMessage | `boolean`                                                          | Always shows the message, not only on focus.                            | `false`           |
| clearable         | `boolean`                                                          | Shows a clear button when there is a file.                              | `false`           |
| clearLabel        | `string`                                                           | Accessible name of the clear button.                                    | `'Clear'`         |
| persistentClear   | `boolean`                                                          | With `clearable`, shows the button even without a value.                | `false`           |
| disabled          | `boolean`                                                          | Disables the input.                                                     | `false`           |
| id                | `string`                                                           | Id of the `<input>`, generated when empty.                              |                   |
| prepend           | `Snippet`                                                          | Content outside the field, before it.                                   |                   |
| append            | `Snippet`                                                          | Content outside the field, after it.                                    |                   |
| prependInner      | `Snippet`                                                          | Content inside the field border, before the files.                      |                   |
| appendInner       | `Snippet`                                                          | Content inside the field border, after the files.                       |                   |
| ...attributes     | `HTMLInputAttributes`                                              | The other attributes go on the `<input>` (`onchange`, `aria-label`...). |                   |

The types `FileInputProps`, `FileInputRejection` and `FileInputRejectReason` are exported by `lapikit/components`.
