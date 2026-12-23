---
"@linked.cm/capacitor": major
---

Support Linked Core 3. Requires `@_linked/core` ^3.0.0, `@_linked/auth` ^4.0.0, `@_linked/react` ^3.0.0 and the matching majors of the other `@_linked` packages. 1.x remains for core 2.

The ontology is registered by `ontologies/index`, and the package no longer registers the `capacitor` prefix: an app lists it in its own prefix map (`linked prefixes`). Removed: `ontologies/capacitor.data`, `ontologies/capacitor.register` and `linkedOntology` (now `registerOntologies`). Term and shape IRIs, components, hooks and backend exports are unchanged.

Fixed: the WhatsApp sign-in button shows an error when checking the code fails, instead of nothing.
