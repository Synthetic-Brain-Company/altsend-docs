// operation: POST /v1/emails
const res = await fetch(`${process.env.ALTSEND_API_URL}/v1/emails`, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.ALTSEND_API_KEY}`,
    "Content-Type": "application/json",
    "Idempotency-Key": "order-1042-receipt",
  },
  body: JSON.stringify({
    from: "hello@mail.example.com",
    to: "customer@example.com",
    subject: "Your receipt",
    text: "Thanks for your order. Your receipt number is 1042.",
    html: "<p>Thanks for your order. Your receipt number is <strong>1042</strong>.</p>",
  }),
});

const body = await res.json();
if (!res.ok) throw new Error(`${body.error.code}: ${body.error.message}`);
console.log(body.id); // msg_...
