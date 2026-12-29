# Brandon Himpfen API

[![GitHub Sponsor](https://srv-cdn.himpfen.io/badges/github/github-flat.svg)](https://github.com/sponsors/brandonhimpfen) 
[![Buy Me a Coffee](https://srv-cdn.himpfen.io/badges/buymeacoffee/buymeacoffee-flat.svg)](https://buymeacoffee.com/brandonhimpfen) 
[![Ko-Fi](https://srv-cdn.himpfen.io/badges/kofi/kofi-flat.svg)](https://ko-fi.com/brandonhimpfen) 
[![PayPal](https://srv-cdn.himpfen.io/badges/paypal/paypal-flat.svg)](https://paypal.me/brandonhimpfen)

The Brandon Himpfen API provides public reference datasets for travel, publishing, creators, and independent web projects.

Base URL:

```text
https://api.brandonhimpfen.com
```

The API is designed for developers, researchers, publishers, students, and builders who need lightweight JSON data for websites, tools, notebooks, internal prototypes, and open knowledge projects.

## Available Endpoints

### Travel Data

```http
GET /v1/countries
GET /v1/countries/{code}
GET /v1/airports
GET /v1/airports/{iata}
GET /v1/airlines
GET /v1/airlines/{iata}
```

### Creator and Publishing Data

```http
GET /v1/media-kit-fields
GET /v1/media-kit-fields/{id}
GET /v1/campaign-metrics
GET /v1/campaign-metrics/{id}
GET /v1/disclosure-guidelines
GET /v1/disclosure-guidelines/{id}
GET /v1/blogging-platforms
GET /v1/blogging-platforms/{id}
GET /v1/creator-tools
GET /v1/creator-tools/{id}
GET /v1/affiliate-programs
GET /v1/affiliate-programs/{id}
```

## Quick Start

```bash
curl https://api.brandonhimpfen.com/v1/countries/CA
```

Example response:

```json
{
  "name": "Canada",
  "official_name": "Canada",
  "common_name": "Canada",
  "alpha2": "CA",
  "alpha3": "CAN",
  "numeric": "124",
  "slug": "canada",
  "flag": "🇨🇦",
  "iso_standard": "ISO 3166-1"
}
```

## List Responses

List endpoints return a wrapper with pagination metadata:

```json
{
  "count": 249,
  "limit": 25,
  "offset": 0,
  "data": []
}
```

Use `limit` and `offset` to paginate results:

```bash
curl "https://api.brandonhimpfen.com/v1/countries?limit=25&offset=50"
```

## Search and Filtering

Most list endpoints support `q` for simple search:

```bash
curl "https://api.brandonhimpfen.com/v1/countries?q=canada"
curl "https://api.brandonhimpfen.com/v1/creator-tools?q=analytics"
```

Travel endpoints support country filtering where relevant:

```bash
curl "https://api.brandonhimpfen.com/v1/airports?country=CA"
curl "https://api.brandonhimpfen.com/v1/airlines?country=CA"
```

Creator and publishing endpoints support category filtering:

```bash
curl "https://api.brandonhimpfen.com/v1/campaign-metrics?category=engagement"
curl "https://api.brandonhimpfen.com/v1/creator-tools?category=seo"
```

## JavaScript Example

```javascript
const response = await fetch("https://api.brandonhimpfen.com/v1/media-kit-fields");
const fields = await response.json();
console.log(fields.data);
```

## Python Example

```python
import requests

response = requests.get("https://api.brandonhimpfen.com/v1/countries/CA")
country = response.json()
print(country["name"])
```

## OpenAPI

The machine-readable OpenAPI specification is available at:

```text
https://api.brandonhimpfen.com/openapi.json
```

## Data Notes

The countries dataset includes 249 ISO 3166-1 country and territory records. Airport and airline datasets are starter reference datasets and are intended to grow over time. Creator and publishing datasets are lightweight reference resources for travel bloggers, newsletter operators, publishers, and independent media builders.

## License

MIT License.
