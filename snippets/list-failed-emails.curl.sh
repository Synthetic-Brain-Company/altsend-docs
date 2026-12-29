# operation: GET /v1/emails
# Failed transactional emails from the last day of December 2026.
curl -G "$ALTSEND_API_URL/v1/emails" \
  -H "Authorization: Bearer $ALTSEND_API_KEY" \
  --data-urlencode "status=failed" \
  --data-urlencode "stream=transactional" \
  --data-urlencode "since=2026-12-31T00:00:00Z" \
  --data-urlencode "until=2027-01-01T00:00:00Z" \
  --data-urlencode "limit=50"
