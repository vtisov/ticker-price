## Description

Microservice that returns current Bitcoin price (BTCUSDT) with service commission applied:

- Fetches raw best bid/ask from Binance bookTicker API
- Applies commission to bid/ask and computes mid price
- Refreshes price periodically

Response example:

```json
{
  "bid": 99.99,
  "ask": 200.02,
  "mid": 150.005,
  "updatedAt": "2025-09-16T19:00:00.000Z"
}
```

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

### cURL example

```bash
curl -s http://localhost:${HTTP_PORT:-3000} | jq .
```

### Override environment variables

Available env vars:

- `HTTP_PORT` (default 3000)
- `COMMISSION` (default 0.0001 i.e. 0.01%)
- `PRICE_UPDATE_SECONDS` (default 10)

Example run with overrides:

```bash
HTTP_PORT=5000 COMMISSION=0.0002 PRICE_UPDATE_SECONDS=5 npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# test coverage
$ npm run test:cov
```

## Docker

Build and run with Docker:

```bash
docker build -t ticker-price .
docker run --rm -e HTTP_PORT=5000 -e COMMISSION=0.05 -e PRICE_UPDATE_SECONDS=5 -p 6000:6000 ticker-price
```

Docker Compose (port is taken from env):

```bash
# uses docker-compose.yml
HTTP_PORT=5000 COMMISSION=0.05 PRICE_UPDATE_SECONDS=5 docker compose up --build
```

Then:

```bash
curl -s http://localhost:${HTTP_PORT:-5000} | jq .
```
