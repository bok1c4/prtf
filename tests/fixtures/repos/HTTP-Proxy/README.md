# HTTP-Proxy

Fixture repository, made up for the tests.

## What it is

HTTP-Proxy is a fixture chain of proxy hops. It has a second sentence.

## How it works

Each hop forwards the request.

```mermaid
flowchart LR
  client --> hop1 --> hop2 --> server
```

```mermaid
sequenceDiagram
  client->>hop1: request
```

## Design decisions

- Fixed hops.
