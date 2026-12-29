# operation: POST /v1/emails
curl -X POST "$ALTSEND_API_URL/v1/emails" \
  -H "Authorization: Bearer $ALTSEND_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: order-1042-receipt" \
  -d '{
    "from": "hello@mail.example.com",
    "to": "customer@example.com",
    "subject": "Your receipt",
    "text": "Thanks for your order. Your receipt number is 1042.",
    "html": "<p>Thanks for your order. Your receipt number is <strong>1042</strong>.</p>"
  }'
