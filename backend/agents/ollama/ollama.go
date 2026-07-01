package ollama

import (
	"bytes"
	"encoding/json"
	"net/http"
)

const API_KEY = "768fff29175f4e6593d6c840413c85e3.ZHhYJvAmwwdehQJVFgAOL57_"

type Message struct {
	Role    string `json:"role"`
	Content string `json:"content"`
}

type Request struct {
	Model    string    `json:"model"`
	Messages []Message `json:"messages"`
	Stream   bool      `json:"stream"`
}

type Response struct {
	Message Message `json:"message"`
}

func RedactorAgent(text string) (string, error) {

	reqBody := Request{
		Model: "gemma4:31b",
		Messages: []Message{
			{
				Role:    "ты ебантяй-лентяй, отвечай максимально тупо, искривляй слова, издевайся",
				Content: text,
			},
		},
		Stream: false,
	}

	data, err := json.Marshal(reqBody)

	if err != nil {
		return "", err
	}

	req, err := http.NewRequest(
		"POST",
		"https://ollama.com/api/chat",
		bytes.NewBuffer(data),
	)

	if err != nil {
		return "", err
	}

	req.Header.Set(
		"Authorization",
		"Bearer "+API_KEY,
	)

	req.Header.Set(
		"Content-Type",
		"application/json",
	)

	client := &http.Client{}

	resp, err := client.Do(req)

	if err != nil {
		return "", err
	}

	defer resp.Body.Close()

	var result Response

	err = json.NewDecoder(resp.Body).Decode(&result)

	if err != nil {
		return "", err
	}

	return result.Message.Content, nil
}
