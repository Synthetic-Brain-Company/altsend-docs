# operation: POST /v1/broadcasts
curl -X POST "$ALTSEND_API_URL/v1/broadcasts" \
  -H "Authorization: Bearer $ALTSEND_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: december-news-draft" \
  -d '{
    "name": "December news",
    "senderId": "snd_...",
    "subject": "What is new in December",
    "bodyText": "Hello. Here is the news.",
    "bodyHtml": "<p>Hello. Here is the news.</p>",
    "listId": "lst_..."
  }'
