# cross-shop

Fixture repository, made up for the tests.

## What it is

cross-shop is a fixture search across two made-up stores. It has a second sentence.

## How it works

The search asks each store and merges the answers.

```mermaid
flowchart LR
  user --> search
  search --> storeA
  search --> storeB
```

### Saved searches

A search is kept on disk. See [the notes](docs/notes.md) and [what was learned](LEARNINGS.md).

## Design decisions

- One request per store, in parallel.

## Running it

```sh
make run
```

<b>raw html stays text</b>
