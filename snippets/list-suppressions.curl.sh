# operation: GET /v1/suppressions
curl "$ALTSEND_API_URL/v1/suppressions?reason=unsubscribe&limit=50" \
  -H "Authorization: Bearer $ALTSEND_API_KEY"
