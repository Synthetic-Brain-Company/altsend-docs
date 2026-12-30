# operation: POST /v1/lists/{id}/contacts
curl -X POST "$ALTSEND_API_URL/v1/lists/$LIST_ID/contacts" \
  -H "Authorization: Bearer $ALTSEND_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "contactIds": ["ctc_...", "ctc_...", "ctc_..."] }'
