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

func runAgent(systemPrompt, text, apiKey, model string) (string, error) {
	reqBody := Request{
		Model: model,
		Messages: []Message{
			{Role: "system", Content: systemPrompt},
			{Role: "user", Content: text},
		},
		Stream: false,
	}

	data, err := json.Marshal(reqBody)
	if err != nil {
		return "", err
	}

	req, err := http.NewRequest("POST", "https://ollama.com/api/chat", bytes.NewBuffer(data))
	if err != nil {
		return "", err
	}

	req.Header.Set("Authorization", "Bearer "+apiKey)
	req.Header.Set("Content-Type", "application/json")

	client := &http.Client{}

	resp, err := client.Do(req)
	if err != nil {
		return "", err
	}
	defer resp.Body.Close()

	var result Response
	if err := json.NewDecoder(resp.Body).Decode(&result); err != nil {
		return "", err
	}

	return result.Message.Content, nil
}

func FullRedactorAgent(text, apiKey, model string) (string, error) {
	return runAgent(prompts.FullRedactorPrompt, text, apiKey, model)
}

func SpellingAgent(text, apiKey, model string) (string, error) {
	return runAgent(prompts.SpellingPrompt, text, apiKey, model)
}

func PunctuationAgent(text, apiKey, model string) (string, error) {
	return runAgent(prompts.PunctuationPrompt, text, apiKey, model)
}

func StyleAgent(text, apiKey, model string) (string, error) {
	return runAgent(prompts.StylePrompt, text, apiKey, model)
}
