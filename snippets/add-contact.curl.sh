# operation: POST /v1/contacts
curl -X POST "$ALTSEND_API_URL/v1/contacts" \
  -H "Authorization: Bearer $ALTSEND_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "person@example.org",
    "subscribe": true,
    "consentNote": "Ticked the newsletter box on the sign-up page"
  }'
