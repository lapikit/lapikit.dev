---
title: 'Radio component'
category: 'Components'
head:
  title: 'Radio'
  description: 'Explore the Radio component of Lapikit: native radio buttons with bind:group, labels, messages and theming support for Svelte and SvelteKit.'
keywords:
  - 'kit:radio'
  - 'form'
  - 'radio button'
  - 'group'
  - 'input'
  - 'choice'
navigation:
  label: 'Radio'
  name: 'kit:radio'
  description: 'Choice of a single option in a group.'
  added: 2026-12-14
---

The `kit:radio` component lets the user choose one option in a group, when all the options should stay visible. For a long list, use a [Select](/docs/components/select).

```repl svelte
/// title: radio.svelte
/// presentation
/// example: components/radio/preview.svelte
```

`kit:radio` uses a native `<input type="radio">`, so the arrow keys, the forms and the screen readers work as usual. Give the same `name` to all the radios of a group, and put them in a `<fieldset>` with a `<legend>`: a screen reader then announces the question with the options.

The attributes of an input (`required`, `onchange`...) go on the `<input>`. `class`, `style`, `s-class` and `s-style` stay on the component.

## Examples of radio

### bind:group

Bind the same variable to every radio of the group: it holds the `value` of the checked one. The value can be a `string`, a `number` or a `boolean`, and keeps its type. With `null`, no radio is checked.

- **group**: `string | number | boolean | null` = `undefined`
- **value**: `string | number | boolean`
- **name**: `string`

```repl svelte
/// title: radio.svelte
/// example: components/radio/group.svelte
```

### Variants and color

- **filled** (default): the checked radio is filled with the color.
- **tonal**: the checked radio has a light tint of the color.

- **variant**: `'filled' | 'tonal'` = `'filled'`
- **color**: `string | false | { base?, active? }` = `accent`

```repl svelte
/// title: radio.svelte
/// example: components/radio/variants.svelte
```

### Sizes

`size` changes the radio, its touch area and its text. `density` only changes the space around it.

- **size**: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- **density**: `'dense' | 'compact' | 'default' | 'comfortable' | 'spacious'` = `'default'`

```repl svelte
/// title: radio.svelte
/// example: components/radio/sizes.svelte
```

### In a form

Without `bind:group`, the group works like native radios: use `checked` for the default choice, and `required` to ask for an answer.

```repl svelte
/// title: radio.svelte
/// example: components/radio/form.svelte
```

### Without preprocess Lapikit

If you aren't using the Lapikit preprocessor, import the component directly:

```repl js
import { KitRadio } from 'lapikit/components';
```

## API Reference

**`kit:radio`**

| props           | type                                                               | description                                                           | default     |
| --------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------- | ----------- |
| ref $bindable   | `HTMLElement`                                                      | Bindable reference to the rendered DOM element.                       | `null`      |
| class           | `string \| array \| object`                                        | Classes of the component, with the rules of Svelte (clsx).            |             |
| style           | `string`                                                           | Inline style of the component.                                        |             |
| s-class         | `string \| array \| object`                                        | Classes of the component, merged with `class`.                        |             |
| s-style         | `object`                                                           | Inline style as an object of property / value pairs.                  |             |
| name            | `string`                                                           | **Required.** Name shared by the radios of a group.                   |             |
| value           | `string \| number \| boolean`                                      | **Required.** Value of this option.                                   |             |
| group $bindable | `string \| number \| boolean \| null`                              | Value of the checked radio of the group.                              |             |
| checked         | `boolean`                                                          | Checked by default, when `group` is not used.                         | `false`     |
| label           | `string`                                                           | Text next to the radio, linked to it.                                 |             |
| children        | `Snippet`                                                          | Custom content of the label, replaces `label`.                        |             |
| variant         | `'filled' \| 'tonal'`                                              | Visual style.                                                         | `'filled'`  |
| size            | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                             | Size of the box, the touch area and the text (in `rem`).              | `'md'`      |
| density         | `'dense' \| 'compact' \| 'default' \| 'comfortable' \| 'spacious'` | Space around the radio.                                               | `'default'` |
| color           | `string \| false \| { base?, active? }`                            | Color of the checked radio.                                           | `accent`    |
| disabled        | `boolean`                                                          | Disables the radio.                                                   | `false`     |
| readonly        | `boolean`                                                          | Keeps the value and the focus, but the user cannot change it.         | `false`     |
| error           | `boolean`                                                          | Activates error state.                                                | `false`     |
| errorMessage    | `string`                                                           | Message shown when `error` is `true`.                                 |             |
| message         | `string`                                                           | Helper text below the label, always visible.                          |             |
| noRipple        | `boolean`                                                          | Disables the ripple animation on click.                               | `false`     |
| id              | `string`                                                           | Id of the `<input>`, generated when empty.                            |             |
| ...attributes   | `HTMLInputAttributes`                                              | The other attributes go on the `<input>` (`required`, `onchange`...). |             |

The types `RadioProps`, `RadioValue` and `RadioVariant` are exported by `lapikit/components`.
