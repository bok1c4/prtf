# Design: ask-boris

## Summary

Fixture summary: the service has two parts.

## Components

```mermaid
flowchart LR
    page --> service
```

## Main flows

### A question (R-001)

```mermaid
sequenceDiagram
    page->>service: question
```

### An update

```mermaid
flowchart LR
    sources --> index
```

## Risks

Not shown on the project page.
