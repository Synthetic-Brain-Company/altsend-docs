# operation: GET /v1/stats
curl "$ALTSEND_API_URL/v1/stats?since=2026-12-10T00:00:00Z&until=2026-12-20T00:00:00Z&stream=transactional" \
  -H "Authorization: Bearer $ALTSEND_API_KEY"
