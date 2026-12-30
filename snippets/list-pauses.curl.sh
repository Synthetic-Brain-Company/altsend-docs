# operation: GET /v1/streams/pauses
curl "$ALTSEND_API_URL/v1/streams/pauses?stream=marketing&status=active" \
  -H "Authorization: Bearer $ALTSEND_API_KEY"
