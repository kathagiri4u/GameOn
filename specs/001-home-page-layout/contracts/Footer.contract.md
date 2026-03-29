# Contract: `<Footer />`

**File**: `client/src/components/Footer/Footer.jsx`
**Locked**: Yes — changes require owner approval (see constitution)

---

## Props Interface

```js
Footer.propTypes = {
  address:     PropTypes.string.isRequired,
  phone:       PropTypes.string.isRequired,
  hours:       PropTypes.objectOf(PropTypes.string).isRequired,
  socialLinks: PropTypes.arrayOf(
    PropTypes.shape({
      platform: PropTypes.string.isRequired,
      url:      PropTypes.string.isRequired,
      icon:     PropTypes.string.isRequired,
    })
  ).isRequired,
  legalText: PropTypes.string.isRequired,
}
```

## Rendered Output (contract)

| Element | Condition | Behaviour |
|---|---|---|
| Address | Always | Full address string; links to Google Maps |
| Phone number | Always | Rendered as `<a href="tel:+15129864010">` for tap-to-call on mobile |
| Hours table | Always | Each day rendered as a row; Monday row displays "Closed" |
| Social icons | Always | One `<a>` per entry in `socialLinks`; `target="_blank"`, `rel="noopener noreferrer"` |
| Copyright line | Always | `legalText` string |

## CSS Module Classes (contract)

| Class | Purpose |
|---|---|
| `.footer` | Root element — black background, full width |
| `.grid` | Three-column layout on desktop; single column on mobile |
| `.hoursTable` | Definition list or table for day/time pairs |
| `.socialList` | Flex row of social icon links |
| `.legal` | Copyright line — smaller font, muted white |

## Confirmed Data (do not change without owner approval)

| Field | Value |
|---|---|
| Address | 15609 Ronald W Reagan Blvd A-100, Leander, TX 78641 |
| Phone | (512) 986-4010 |
| Monday | Closed |
| Tue – Wed | 4:00 PM – 11:00 PM |
| Thu – Sat | 4:00 PM – 12:00 AM |
| Sunday | 4:00 PM – 11:00 PM |

## Accessibility Requirements

- Footer must be a `<footer>` element with `role="contentinfo"`
- Phone link: `aria-label="Call us at (512) 986-4010"`
- Social links: `aria-label="{platform} profile"` on each icon link
- Hours section must have a visible heading (e.g. "Hours")
