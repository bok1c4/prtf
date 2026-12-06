# Every kind of content

Synthetic: written for the site's tests.

## A table

| Column one | Column two |
| --- | --- |
| cell a1 | cell a2 |
| cell b1 | cell b2 |

## A list

- first item
- second item with `inline code`
  - nested item

1. numbered one
2. numbered two

## Code

```go
func main() {
	fmt.Println("line two of the code")
}
```

```mermaid
flowchart LR
    a --> b
```

## Links

Brief: [the brief](../BRIEF.md), design section: [design](design.md#design-ask-boris),
shared: [decisions](../../shared/DECISIONS.md), a schema: [schema](../contracts/c-006-example.schema.json),
a folder: [sources](../ask_boris/), outside: [site](https://bok1c4.com), anchor: [top](#a-table).

Decided in D-001 and C-002; not in the register: D-999; in code: `D-001`.
Already a link: [D-001](https://example.com).

## Things that must not run

<script>alert("raw html")</script>

Inline <b onclick="x()">tag</b> stays text.

[a bad link](javascript:alert(1)) and ![a picture](picture.png).

## A diagram that cannot be drawn

```mermaid
this is not a diagram ((( 
```
