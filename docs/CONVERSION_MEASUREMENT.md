# Conversion measurement – Kontiolahden Avantouimarit ry

Nothing is tracked in the demo (no analytics, no cookies). The events below are already wired through the starter's `track()` (a no-op until analytics is approved, configured and consented).

## Primary metric

Qualified inquiries per month: `form_submit_success` with topic `vuokraus` (rental requests) and `jasenyys` (membership applications), confirmed by the club's inbox. A form submit is not a booking or a member.

## Secondary metrics

| Event | Where | Meaning |
|---|---|---|
| `cta_click` (location, label) | Hero, header, path chooser, rental cards, closing CTA | Intent to book, join or check hours |
| `service_interest` (service) | Path chooser tabs | Which path visitors explore: kokeile / vuokraa / liity |
| `form_start`, `form_validation_error` | Contact form | Friction in the form |
| `email_click`, `phone_click` (location) | Footer, contact page, rental page | Direct contact (SMS numbers) |
| `directions_click`, `map_load` | Contact page | Planning a visit |
| `page_view` | All pages | Interest in hours, rental, membership |

No personal data in events (the starter sanitises parameters).

## Requirements before activation

Club's approval of an analytics tool (GA4 or a privacy-friendly alternative), a consent banner for non-essential cookies, `ANALYTICS_ID`, and an updated privacy notice (generated automatically once analytics is active).

## Baseline

No lab speed baseline was measured for the demo (no speed tests by policy). There is no analytics data from the old blog. Baseline after launch: monthly inquiries arriving by email today (ask the club for a rough count).

## Future optimisation

- Hero CTA wording ("Varaa sauna" vs. "Kysy vapaata aikaa").
- Path chooser: which path converts best; order of the tabs.
- Rental form completion rate and the share of inquiries with date and group size.
- Mobile email/SMS contact vs. form.
