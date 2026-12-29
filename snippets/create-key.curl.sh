# operation: POST /v1/keys
curl -X POST "$ALTSEND_API_URL/v1/keys" \
  -H "Authorization: Bearer $ALTSEND_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Order emails",
    "scopes": ["emails:send", "emails:read"]
  }'
