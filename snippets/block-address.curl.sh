# operation: POST /v1/suppressions
curl -X POST "$ALTSEND_API_URL/v1/suppressions" \
  -H "Authorization: Bearer $ALTSEND_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "email": "blocked@example.org" }'
