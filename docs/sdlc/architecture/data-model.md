# Data Model

<!-- sdlc:auto:start entities -->
### note

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | string (UUID) / auto-increment key | True | — | False |
| text | string (plain text) | False | — | False |
| created_at | datetime (epoch ms / ISO) | False | — | False |
| updated_at | datetime (epoch ms / ISO) | False | — | False |
<!-- sdlc:auto:end entities -->

<!-- sdlc:auto:start relationships -->
_No relationships recorded._
<!-- sdlc:auto:end relationships -->

<!-- sdlc:auto:start er-diagram -->
```mermaid
erDiagram
  note {
    string__UUID____auto_increment_key id PK
    string__plain_text_ text
    datetime__epoch_ms___ISO_ created_at
    datetime__epoch_ms___ISO_ updated_at
  }
```
<!-- sdlc:auto:end er-diagram -->
