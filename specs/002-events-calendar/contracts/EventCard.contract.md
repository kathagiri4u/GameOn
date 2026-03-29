# Contract: `<EventCard />`

**File**: `client/src/components/EventCard/EventCard.jsx`

Renders a single event entry. Visual tier is determined by `type` and `important` props.

---

## Props Interface

```js
EventCard.propTypes = {
  type:        PropTypes.oneOf(['sport', 'custom']).isRequired,
  emoji:       PropTypes.string.isRequired,
  label:       PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  important:   PropTypes.bool.isRequired,
  note:        PropTypes.string,
}
```

## Visual Tiers

| Condition | CSS Class | Appearance |
|---|---|---|
| `type === 'sport'` + `important === false` | `.cardRegular` | Dark background, muted text, small emoji |
| `type === 'sport'` + `important === true` | `.cardHighlighted` | Red left border, bright label, ★ badge |
| `type === 'custom'` | `.cardCustom` | Deep red tint background, 🎉 emoji, time shown |

## Rendered Output

```
[emoji] [label] · [description]   [★ if important]
                  [note if present]
```

Custom event example:
```
🎉 Karaoke Night · 8:00 PM
```
