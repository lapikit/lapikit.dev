---
title: 'Checkbox component'
category: 'Components'
head:
  title: 'Checkbox'
  description: 'Explore the Checkbox component of Lapikit: native checkbox with label, indeterminate state, messages and theming support for Svelte and SvelteKit.'
keywords:
  - 'kit:checkbox'
  - 'form'
  - 'checkbox'
  - 'indeterminate'
  - 'input'
  - 'choice'
navigation:
  label: 'Checkbox'
  name: 'kit:checkbox'
  description: 'Option to check or uncheck, with an indeterminate state.'
  added: 2026-12-14
---

The `kit:checkbox` component lets the user turn an option on or off, or choose several options in a group.

```repl svelte
/// title: checkbox.svelte
/// presentation
/// example: components/checkbox/preview.svelte
```

`kit:checkbox` uses a native `<input type="checkbox">`, so the keyboard, the forms and the screen readers work as usual. The `checked` and `indeterminate` props are bindable.

The attributes of an input (`name`, `value`, `required`, `onchange`...) go on the `<input>`. `class`, `style`, `s-class` and `s-style` stay on the component.

## Examples of checkbox

### indeterminate

A third look, for a checkbox that controls several others when only some of them are checked. It is only visual: the form still sends the `checked` state.

- **indeterminate**: `boolean` = `false`

```repl svelte
/// title: checkbox.svelte
/// example: components/checkbox/indeterminate.svelte
```

### Custom label

Use the content of the component instead of `label` to write a longer text or to add a link.

```repl svelte
/// title: checkbox.svelte
/// example: components/checkbox/label.svelte
```

### message and error

- **message**: `string` => Helper text below the label.
- **error**: `boolean` => Activates the error state.
- **errorMessage**: `string` => Message shown when `error` is `true`.

```repl svelte
/// title: checkbox.svelte
/// example: components/checkbox/message.svelte
```

### Variants and color

- **filled** (default): the checked checkbox is filled with the color.
- **tonal**: the checked checkbox has a light tint of the color.

- **variant**: `'filled' | 'tonal'` = `'filled'`
- **color**: `string | false | { base?, active? }` = `accent`

```repl svelte
/// title: checkbox.svelte
/// example: components/checkbox/variants.svelte
```

### Sizes

`size` changes the checkbox, its touch area and its text. `density` only changes the space around it.

- **size**: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- **density**: `'dense' | 'compact' | 'default' | 'comfortable' | 'spacious'` = `'default'`

```repl svelte
/// title: checkbox.svelte
/// example: components/checkbox/sizes.svelte
```

### In a form

Checkboxes with the same `name` send one value each. Put them in a `<fieldset>` with a `<legend>`, so that a screen reader announces the question with the options.

```repl svelte
/// title: checkbox.svelte
/// example: components/checkbox/form.svelte
```

> Read the values with `formData.getAll('name')`: `get` only returns the first one. Without `value`, a checked checkbox sends `on`.

### Without preprocess Lapikit

If you aren't using the Lapikit preprocessor, import the component directly:

```repl js
import { KitCheckbox } from 'lapikit/components';
```

## API Reference

**`kit:checkbox`**

| props                   | type                                                               | description                                                           | default     |
| ----------------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------- | ----------- |
| ref $bindable           | `HTMLElement`                                                      | Bindable reference to the rendered DOM element.                       | `null`      |
| class                   | `string \| array \| object`                                        | Classes of the component, with the rules of Svelte (clsx).            |             |
| style                   | `string`                                                           | Inline style of the component.                                        |             |
| s-class                 | `string \| array \| object`                                        | Classes of the component, merged with `class`.                        |             |
| s-style                 | `object`                                                           | Inline style as an object of property / value pairs.                  |             |
| checked $bindable       | `boolean`                                                          | Checked state.                                                        | `false`     |
| indeterminate $bindable | `boolean`                                                          | Shows a dash instead of the check mark.                               | `false`     |
| name                    | `string`                                                           | Name of the value in the form.                                        |             |
| value                   | `string`                                                           | Value sent by the form when the box is checked.                       | `'on'`      |
| label                   | `string`                                                           | Text next to the checkbox, linked to it.                              |             |
| children                | `Snippet`                                                          | Custom content of the label, replaces `label`.                        |             |
| variant                 | `'filled' \| 'tonal'`                                              | Visual style.                                                         | `'filled'`  |
| size                    | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                             | Size of the box, the touch area and the text (in `rem`).              | `'md'`      |
| density                 | `'dense' \| 'compact' \| 'default' \| 'comfortable' \| 'spacious'` | Space around the checkbox.                                            | `'default'` |
| rounded                 | `0 \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'`              | Border radius of the box.                                             | `'xs'`      |
| color                   | `string \| false \| { base?, active? }`                            | Color of the checked checkbox.                                        | `accent`    |
| disabled                | `boolean`                                                          | Disables the checkbox.                                                | `false`     |
| readonly                | `boolean`                                                          | Keeps the value and the focus, but the user cannot change it.         | `false`     |
| error                   | `boolean`                                                          | Activates error state.                                                | `false`     |
| errorMessage            | `string`                                                           | Message shown when `error` is `true`.                                 |             |
| message                 | `string`                                                           | Helper text below the label, always visible.                          |             |
| noRipple                | `boolean`                                                          | Disables the ripple animation on click.                               | `false`     |
| id                      | `string`                                                           | Id of the `<input>`, generated when empty.                            |             |
| ...attributes           | `HTMLInputAttributes`                                              | The other attributes go on the `<input>` (`required`, `onchange`...). |             |

The types `CheckboxProps` and `CheckboxVariant` are exported by `lapikit/components`.
