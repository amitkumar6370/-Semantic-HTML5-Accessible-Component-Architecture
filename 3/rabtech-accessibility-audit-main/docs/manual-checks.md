
# Manual Accessibility Checks

**Target:** https://www.w3.org/

**Date checked:** 2026-12-09  
**Browser/device:** Desktop browser

| No. | Check | Status | Steps to reproduce | Evidence / observation |
|---|---|---|---|---|
| 1 | Interactive controls are keyboard focusable | Pass | Press Tab repeatedly on the page. | Keyboard focus reached links and buttons. |
| 2 | Interactive elements indicate their purpose and state | Pass | Review the visible names and states of interactive elements. | The purpose and state of the tested elements were clear. |
| 3 | The page has a logical tab order | Pass | Use Tab and Shift+Tab to move forward and backward. | Focus moved in a logical order. |
| 4 | Visual order follows DOM order | Pass | Compare visual sequence with keyboard focus order. | Visual and focus order matched in the tested area. |
| 5 | Focus is not accidentally trapped | Pass | Continue pressing Tab, then use Shift+Tab. | Focus was not trapped in a component. Returning to the first focusable item after the last is normal page navigation. |
| 6 | Focus is directed to newly added content | Needs review | Trigger an interaction that adds or reveals content and check focus movement. | Specific interaction and evidence were not recorded. |
| 7 | HTML5 landmark elements are used | Pass | Inspect the page structure in browser DevTools. | A `main` element was found in the Elements panel. |
| 8 | Offscreen content is hidden from assistive technology | Needs review | Inspect hidden content, accessibility-tree exposure and keyboard focusability. | `aria-hidden="true"` was found, but its context was not verified. |
| 9 | Custom controls have associated labels | Pass | Inspect the tested input/search control and its label. | An associated label was found on the tested control. |
| 10 | Custom controls have appropriate ARIA roles | Needs review | Inspect custom controls and verify their roles and accessible names/states. | A search for `role=` did not find a role. This alone does not establish failure because native HTML controls have implicit roles. |
 
## Notes

- Statuses reflect the checks and observations previously reported.
- Items marked Needs review are not confirmed failures.
- Do not report a failure based only on the absence of an HTML attribute. Verify the actual element and its behavior.
