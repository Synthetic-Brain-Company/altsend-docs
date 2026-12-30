# operation: POST /v1/domains
curl -X POST "$ALTSEND_API_URL/v1/domains" \
  -H "Authorization: Bearer $ALTSEND_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "name": "mail.example.com" }'
