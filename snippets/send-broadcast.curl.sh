# operation: POST /v1/broadcasts/{id}/send
# Works only after a person approved this exact revision. No body.
curl -X POST "$ALTSEND_API_URL/v1/broadcasts/$BROADCAST_ID/send" \
  -H "Authorization: Bearer $ALTSEND_API_KEY"
