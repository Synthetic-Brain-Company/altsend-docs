# operation: GET /v1/activity
# Everything one agent key did since the start of the day (UTC).
curl "$ALTSEND_API_URL/v1/activity?actorId=$AGENT_KEY_ID&since=2026-12-22T00:00:00Z" \
  -H "Authorization: Bearer $ALTSEND_API_KEY"
