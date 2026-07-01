package ollama

import (
	"bytes"
	"encoding/json"
	"net/http"
	"pipi/ai-agent/backend/data/prompts"
)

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

func FullRedactorAgent(text, apiKey, model string) (string, error) {

	const promptRedactor = prompts.RedactorPrompt

	reqBody := Request{
		Model: model,
		Messages: []Message{
			{
				Role:    "system",
				Content: promptRedactor,
			},
			{
				Role:    "user",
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
		"Bearer "+apiKey,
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

func SpellingAgent(text, apiKey, model string) (string, error) {

	const promptRedactor = prompts.SpellingPrompt

	reqBody := Request{
		Model: model,
		Messages: []Message{
			{
				Role:    "system",
				Content: promptRedactor,
			},
			{
				Role:    "user",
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
		"Bearer "+apiKey,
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
