# Button

Buttons help people initiate actions, from sending an email, to sharing a document, to liking a post.

There are five types of common buttons: elevated, filled, filled tonal, outlined, and text.

## Usage

```tsx
import { Button } from '@codepie/react-material-expressive';

function App() {
  return <Button>Click me</Button>;
}
```

## Types

### Filled Button (Default)
Filled buttons have the most visual impact and should be used for important, final actions.

```tsx
<Button variant="filled">Filled</Button>
```

### Elevated Button
Elevated buttons are essentially filled tonal buttons with a shadow.

```tsx
<Button variant="elevated">Elevated</Button>
```

### Filled Tonal Button
A filled tonal button is an alternative middle ground between filled and outlined buttons.

```tsx
<Button variant="tonal">Tonal</Button>
```

### Outlined Button
Outlined buttons are medium-emphasis buttons.

```tsx
<Button variant="outlined">Outlined</Button>
```

### Text Button
Text buttons are used for the lowest priority actions.

```tsx
<Button variant="text">Text</Button>
```

## Shapes (Expressive)

Material 3 Expressive introduces new shapes. You can choose between `round` (default) and `square`.
Square buttons have a "morph" effect when pressed.

```tsx
<Button shape="round">Round (Default)</Button>
<Button shape="square">Square</Button>
```

## Sizes

We support the full range of Material Expressive sizes: `xs`, `sm`, `md` (default), `lg`, `xl`.

```tsx
<Button size="xs">Extra Small</Button>
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
<Button size="xl">Extra Large</Button>
```

## Loading State

Buttons can show a loading state. This disables the button and replaces the leading icon with a spinner.

```tsx
<Button loading>Loading...</Button>
<Button loading loadingText="Processing...">Submit</Button>
```

## Block Button

Use the `block` prop to make the button take up the full width of its container.

```tsx
<Button block>Full Width Button</Button>
```

## Toggle Buttons (Selection)

Buttons can be used for selection (toggles). Use the `selected` prop to indicate the active state.

```tsx
<Button variant="tonal" selected={isLiked} onClick={toggleLike}>
  {isLiked ? 'Liked' : 'Like'}
</Button>
```

## Icons

Buttons support leading and trailing icons.

```tsx
import { PlusIcon, ArrowRightIcon } from '@heroicons/react/24/outline';

<Button icon={<PlusIcon className="w-5 h-5" />}>
  Add Item
</Button>

<Button trailingIcon={<ArrowRightIcon className="w-5 h-5" />}>
  Next
</Button>
```

## Links

You can render a button as a link by providing an `href` prop.

```tsx
<Button href="https://google.com" target="_blank">
  Go to Google
</Button>
```

## Soft Disabled

Sometimes you need a button to look disabled but remain focusable for accessibility.

```tsx
<Button softDisabled onClick={() => alert("Disabled reason...")}>
  Soft Disabled
</Button>
```

## API

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'filled' \| 'outlined' \| 'text' \| 'elevated' \| 'tonal'` | `'filled'` | The visual style of the button. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'icon'` | `'md'` | The size of the button. |
| `shape` | `'round' \| 'square'` | `'round'` | The shape of the button. Square buttons morph on press. |
| `loading` | `boolean` | `false` | Shows a loading spinner and disables the button. |
| `loadingText` | `string` | - | Text to show when loading (replaces children). |
| `block` | `boolean` | `false` | Makes the button full width. |
| `selected` | `boolean` | `false` | If true, applies selected/active styling (useful for toggles). |
| `icon` | `ReactNode` | - | Icon to display before the label. |
| `trailingIcon` | `ReactNode` | - | Icon to display after the label. |
| `href` | `string` | - | If provided, renders as an anchor (`<a>`) tag. |
| `softDisabled` | `boolean` | `false` | Styles the button as disabled but keeps it interactive. |
| `disableRipple` | `boolean` | `false` | Disables the ripple effect. |
| `className` | `string` | - | Additional CSS classes to apply. |
