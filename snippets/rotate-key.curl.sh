# operation: POST /v1/keys/{id}/rotate
# The old key keeps working until the time below, then stops.
curl -X POST "$ALTSEND_API_URL/v1/keys/$KEY_ID/rotate" \
  -H "Authorization: Bearer $ALTSEND_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "oldKeyExpiresAt": "2027-01-05T10:00:00Z" }'
