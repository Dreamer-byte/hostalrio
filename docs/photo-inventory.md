# F09 photo inventory

Source directory: `public/imagenes nuevas/` (literal checkout name). The originals are retained unchanged and removed from `dist/`; selected derivatives are WebP, orientation-normalized, resized without upscaling, and written without source EXIF metadata. The client supplied this bank, but explicit publication permission still needs confirmation. Images with identifiable people are not selected.

Dimensions are source pixel dimensions. “General stay” means the visible room is real but its commercial category has not been confirmed. A permission state of **pending** blocks production publication even when the editorial selection is suitable.

| Original | Dimensions | Visual classification | Derivative / disposition |
| --- | ---: | --- | --- |
| `convivencia 2.jpeg` | 1200×1600 | Garden seating with identifiable guests | Pending individual releases; no derivative. |
| `convivencia.jpeg` | 1200×1600 | Garden seating with identifiable guests | Pending individual releases; near-duplicate of previous scene; no derivative. |
| `desayuono en familia.jpeg` | 1200×1600 | Outdoor breakfast with identifiable guests | Pending individual releases; no derivative. |
| `fachada.jpeg` | 922×1369 | Street-facing facade | Selected for property context; `/images/property/el-rio-facade-01-480.webp`. |
| `habitación 1.jpeg` | 1448×1086 | Interior corridor/room entrance | General property; no derivative in this batch. |
| `habitación 3.jpeg` | 1600×800 | Bed and bunk in a room | General stay; category unconfirmed; no derivative in this batch. |
| `habitacion 4.jpeg` | 1600×800 | Bed and bunk in a room | General stay; category unconfirmed; no derivative in this batch. |
| `habitacion 6.jpeg` | 1600×1066 | Private room interior | Selected as general stay; `/images/stay/general/el-rio-room-general-01-{480,960,1600}.webp`. |
| `habitacion 7.jpeg` | 1600×1200 | Private room interior | General stay; category unconfirmed; no derivative in this batch. |
| `habitación litera 1.jpeg` | 1448×1086 | Bunk room | General stay; category unconfirmed; no derivative in this batch. |
| `habitacion literas 3.jpeg` | 1600×1200 | Bunk room | General stay; category unconfirmed; no derivative in this batch. |
| `habitación.jpeg` | 1448×1086 | Room interior | General stay; category unconfirmed; no derivative in this batch. |
| `hamacas 2.jpeg` | 1086×1448 | Hammocks and garden seating | Similar framing to selected garden image; not featured; no derivative. |
| `hamacas.jpeg` | 1086×1448 | Hammocks in a planted courtyard | Selected for garden; `/images/garden/el-rio-garden-01-{480,960}.webp`. |
| `image-mesa-ping-pong.jpeg` | 1448×1086 | Ping-pong area with identifiable guests | Pending individual releases; no derivative. |
| `literas 2.jpeg` | 1600×600 | Bunk beds | General stay; category unconfirmed; no derivative in this batch. |
| `literas.jpeg` | 1600×699 | Bunk beds | General stay; category unconfirmed; no derivative in this batch. |
| `pasillo 2.jpeg` | 960×1280 | Tiled corridor | Similar scene to `pasillo.jpeg`; alternate angle; no derivative. |
| `pasillo.jpeg` | 960×1280 | Tiled corridor and seating | Selected for common-area context; `/images/life/el-rio-common-area-01-{480,960}.webp`. |
| `picina 2.jpeg` | 960×1280 | Covered pool, vertical view | Same pool as selected photo; alternate crop; no derivative. |
| `picina 3.jpeg` | 1600×1200 | Covered pool with mural | Selected landscape pool image; `/images/pool/el-rio-pool-01-{480,960,1600}.webp`; candidate Hero. |
| `pisina.jpeg` | 960×1280 | Covered pool, vertical view | Same pool as selected photo; alternate crop; no derivative. |
| `platillos.jpeg` | 1086×1448 | Burgers and drinks | Selected for food context; `/images/food/el-rio-food-01-{480,960}.webp`. |
| `refresco.jpeg` | 1200×1600 | Drink on a table | Food context; no derivative in this batch. |

The photo catalog lives in `src/hotel.ts` and records stable IDs, category, source paths, actual variant dimensions, bilingual alt text, order, featured status, source reference, and editorial approval. Photo permission remains a production dependency in `content-sources.md`.
