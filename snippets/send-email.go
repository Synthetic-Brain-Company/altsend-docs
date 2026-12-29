// operation: POST /v1/emails
package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
)

func main() {
	payload, _ := json.Marshal(map[string]string{
		"from":    "hello@mail.example.com",
		"to":      "customer@example.com",
		"subject": "Your receipt",
		"text":    "Thanks for your order. Your receipt number is 1042.",
		"html":    "<p>Thanks for your order. Your receipt number is <strong>1042</strong>.</p>",
	})

	req, _ := http.NewRequest("POST", os.Getenv("ALTSEND_API_URL")+"/v1/emails", bytes.NewReader(payload))
	req.Header.Set("Authorization", "Bearer "+os.Getenv("ALTSEND_API_KEY"))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Idempotency-Key", "order-1042-receipt")

	res, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer res.Body.Close()

	var body map[string]any
	json.NewDecoder(res.Body).Decode(&body)
	fmt.Println(res.StatusCode, body)
}
