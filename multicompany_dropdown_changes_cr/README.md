# Company Switcher Search

Odoo 19 backend addon by USA Software Technologies.

## Features

- Always displays the company search field in the company switcher.
- Filters the visible company hierarchy using the company name.
- Sorts top-level and child companies alphabetically (natural order, so
  "Branch 2" comes before "Branch 10").
- Preserves the parent/child company hierarchy (indented) in the dropdown.
- **Select all / Deselect all**: tri-state checkbox next to the search box plus a
  text link. Partial selection -> *Select all*; everything selected -> *Deselect all*.
  While a search is active it only acts on the companies currently listed.
- "N of M selected" counter.
- "No company found" message when the search has no result.
- *Confirm* is disabled while no company is selected.

## What changed compared with plain Odoo 19

Odoo 19 already contains a select-all checkbox, but:

- it is only shown when the user has more than 9 companies (this addon always shows it);
- from a partial selection it *deselects* everything instead of selecting everything;
- it can try to select parent companies the user is not allowed to access
  (they are listed greyed out), so the "all selected" state could never be reached.

This addon fixes those three points and adds the counter, the text link and the
empty state. Companies the user cannot access are never selected.

## Compatibility

- Odoo: 19.0
- Depends on: `web`
- Patches `SwitchCompanyMenu` and `CompanySelector`
  (`@web/webclient/switch_company_menu/switch_company_menu`) and extends the
  `web.SwitchCompanyMenu.Items` template.

## Installation

1. Copy `multicompany_dropdown_changes_cr` into an addons directory.
2. Restart the Odoo server.
3. Update the Apps List.
4. Install **Company Switcher Search**.

## Testing checklist (staging database with several companies)

1. Open the company menu: search box and select-all checkbox are visible even with 2 companies.
2. Select one company -> checkbox shows the "minus" state; click it -> all selected; click again -> none selected.
3. Type in the search box -> only matches are listed; Select all only affects them.
4. Search for a name that does not exist -> "No company found".
5. Deselect everything -> *Confirm* is disabled.
6. As a user allowed on a child company but not on its parent: the parent is greyed out and never gets selected.

## Notes

The banner is a promotional illustration, not a screenshot captured from a live Odoo database.
`1.png` and `2.png` are real screenshots.

## Support

USA Software Technologies  
usasoftwaretechnologies@gmail.com  
https://usa-software-technologies.odoo.com/
