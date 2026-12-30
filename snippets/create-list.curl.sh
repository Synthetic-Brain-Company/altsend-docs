# operation: POST /v1/lists
curl -X POST "$ALTSEND_API_URL/v1/lists" \
  -H "Authorization: Bearer $ALTSEND_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "name": "Customers" }'
