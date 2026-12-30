# operation: POST /v1/contacts/import
curl -X POST "$ALTSEND_API_URL/v1/contacts/import" \
  -H "Authorization: Bearer $ALTSEND_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "contacts": [
      { "email": "ana@example.org" },
      { "email": "ben@example.org" },
      { "email": "chen@example.org" }
    ],
    "subscribe": true,
    "consentNote": "Signed up for the newsletter on our old email tool",
    "listId": "lst_..."
  }'
