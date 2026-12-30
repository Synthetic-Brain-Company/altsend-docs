# operation: POST /v1/emails
import os

import requests

res = requests.post(
    f"{os.environ['ALTSEND_API_URL']}/v1/emails",
    headers={
        "Authorization": f"Bearer {os.environ['ALTSEND_API_KEY']}",
        "Idempotency-Key": "order-1042-receipt",
    },
    json={
        "from": "hello@mail.example.com",
        "to": "customer@example.com",
        "subject": "Your receipt",
        "text": "Thanks for your order. Your receipt number is 1042.",
        "html": "<p>Thanks for your order. Your receipt number is <strong>1042</strong>.</p>",
    },
    timeout=10,
)

body = res.json()
if not res.ok:
    raise RuntimeError(f"{body['error']['code']}: {body['error']['message']}")
print(body["id"])  # msg_...
