# operation: GET /v1/events
# Hard bounces from one sending domain.
curl -G "$ALTSEND_API_URL/v1/events" \
  -H "Authorization: Bearer $ALTSEND_API_KEY" \
  --data-urlencode "type=hard_bounce" \
  --data-urlencode "domainId=dom_..."
