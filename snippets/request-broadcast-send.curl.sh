# operation: POST /v1/broadcasts/{id}/request-send
curl -X POST "$ALTSEND_API_URL/v1/broadcasts/$BROADCAST_ID/request-send" \
  -H "Authorization: Bearer $ALTSEND_API_KEY"
