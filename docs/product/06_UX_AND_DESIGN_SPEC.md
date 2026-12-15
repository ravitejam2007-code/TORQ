# UX and Design Specification
## Visual direction
Professional, minimal developer-tool interface. Suggested Obsidian Mono tokens: background `#0B0B0C`, surface `#121214`, border `#27272A`, primary text `#F4F4F5`, secondary `#A1A1AA`, accent `#00E5C3`, error `#FF5C7A`. Use subtle borders, restrained accent, clear hierarchy, and avoid excessive gradients or marketing-heavy layouts.

## Portal navigation
Overview; Products (Web, CLI, IDE, Extensions); Documentation; Downloads; Changelog; Sign in/Account.

## Product cards
Name, one-line purpose, maturity, supported platforms, capabilities, version/last updated, and a truthful action: Open Web, Download, Install Guide, Join Beta, Coming Soon.

## Web workbench
Left explorer; center editor/tabs; right AI conversation/context; top workspace/provider/model/settings; bottom status/diagnostics.

## Required states
Empty/sample; loading/streaming; provider missing; invalid/revoked key; quota/rate limit; offline; unsaved changes; context selected; proposal ready/conflict/applied/rejected; unsupported download.

## Consent UX
Show selected provider/model and context summary before submission. User must explicitly submit. Never silently attach the whole repository.

## Accessibility
Keyboard navigation, visible focus, semantic labels, screen-reader support, adequate contrast, reduced-motion support. Do not use color alone for status.
