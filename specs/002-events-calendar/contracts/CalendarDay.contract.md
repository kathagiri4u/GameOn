# Contract: `<CalendarDay />`

**File**: `client/src/components/CalendarDay/CalendarDay.jsx`

Renders one day's heading and its list of event cards. Highlighted events are sorted to the top within the day.

---

## Props Interface

```js
CalendarDay.propTypes = {
  date:   PropTypes.string.isRequired,   // "YYYY-MM-DD"
  events: PropTypes.arrayOf(
    PropTypes.shape({
      type:        PropTypes.oneOf(['sport', 'custom']).isRequired,
      emoji:       PropTypes.string.isRequired,
      label:       PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      important:   PropTypes.bool.isRequired,
      note:        PropTypes.string,
    })
  ).isRequired,
}
```

## Rendered Output

```
[Weekday, Month Day]          ← date heading badge
  <EventCard />               ← highlighted events first
  <EventCard />
  <EventCard />               ← regular / custom events after
```

## Rules

- Highlighted events (`important: true`) render before regular events within the same day
- Custom events render after sport events within the same day
- If `events` is empty the component must not render (filtered out by parent before passing)
