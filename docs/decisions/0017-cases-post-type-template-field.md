# 0017. Cases use one post type with a template field

- Status: Accepted
- Date: 2026-12-29
- Decided by: Albert (Tech Lead)

## Context

Figma has two case templates: "Caso visual" (intro, galleries, challenge and solution) and "Caso artículo" (long text
with a results table).

## Decision

Cases are one WordPress post type, `casos`, with a field that selects the template: `visual`, filled with ACF fields, or
`articulo`, written in the normal editor like a blog post. No flexible content blocks.

## Consequences

- Both templates share the hero, taxonomies, CTA and URLs (`/casos/…`, `/ca/casos/…`, `/en/cases/…`).
- Editors can't combine blocks freely, so cases stay close to the design.
- The tech lead creates the post type and fields before the GraphQL query uses them.
