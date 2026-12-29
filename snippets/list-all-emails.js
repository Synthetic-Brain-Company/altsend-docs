// operation: GET /v1/emails
// Read every failed email, one page at a time.
async function* failedEmails() {
  let cursor = null;
  do {
    const query = new URLSearchParams({ status: "failed", limit: "100" });
    if (cursor) query.set("cursor", cursor);

    const res = await fetch(`${process.env.ALTSEND_API_URL}/v1/emails?${query}`, {
      headers: { Authorization: `Bearer ${process.env.ALTSEND_API_KEY}` },
    });
    const page = await res.json();
    if (!res.ok) throw new Error(`${page.error.code}: ${page.error.message}`);

    yield* page.data;
    cursor = page.nextCursor;
  } while (cursor);
}

for await (const email of failedEmails()) {
  console.log(email.id, email.failureCode);
}
