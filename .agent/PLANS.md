# i18n Complete Integration Plan

## Goal

Convert all admin form labels, table headings, detail page headings to Title Case format and ensure complete i18n integration across all admin pages.

## Current State Analysis

- Many admin pages use hardcoded English strings for:
  - Page titles/headings (e.g., "Create Project", "Clients", "Technologies")
  - Form labels (some already use i18n, many don't)
  - Table headers (mostly hardcoded in list components)
  - Filter options, status labels, button text
  - Detail page metadata labels

## Phase 1: Audit & Collect All Hardcoded Strings

- [ ] Scan all admin page.tsx files for hardcoded text
- [ ] Scan all form components for hardcoded labels
- [ ] Scan all list/table components for hardcoded headers
- [ ] Scan all detail pages for hardcoded headings/labels
- [ ] Document all strings needing i18n keys

## Phase 2: Update Translation Files (en.json & bn.json)

- [ ] Add missing admin page keys for each entity
- [ ] Add missing form field labels
- [ ] Add missing table headers
- [ ] Add missing detail page labels
- [ ] Add missing filter options, status labels
- [ ] Ensure all keys use Title Case format
- [ ] Update Bengali translations to match

## Phase 3: Refactor Admin Pages

- [ ] Update all list pages (projects, clients, skills, technologies, etc.)
- [ ] Update all create pages
- [ ] Update all edit pages
- [ ] Update all detail pages
- [ ] Update all form components
- [ ] Update all list components
- [ ] Update all shared components used in admin

## Phase 4: Verification

- [ ] Run npm run lint
- [ ] Run npx tsc --noEmit
- [ ] Run npm run build
- [ ] Verify all pages render correctly in both languages

## Entities to Process

1. Projects
2. Clients
3. Skills
4. Technologies
5. Categories
6. Tags
7. Blog
8. Case Studies
9. Industries
10. Services
11. Testimonials
12. Team Members
13. Teams
14. Partners
15. Achievements
16. Quotes
17. Events
18. Galleries
19. FAQs
20. Careers
21. Job Applications
22. Site Infos
23. Heroes
24. Specializations
25. Media
26. Profiles
27. Users
28. Audit Logs
29. Abouts
