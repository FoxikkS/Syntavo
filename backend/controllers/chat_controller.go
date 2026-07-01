package controllers

import (
	"github.com/gofiber/fiber/v3"
	"pipi/ai-agent/backend/agents/ollama"
)

type RedactRequest struct {
	Text   string `json:"text"`
	ApiKey string `json:"apiKey"`
	Model  string `json:"model"`
	Agent  string `json:"agent"`
}

func SyntavoController(c fiber.Ctx) error {

	var answer string
	var body RedactRequest

	err := c.Bind().Body(&body)
	if err != nil {
		return err
	}

	switch body.Agent {
	case "full_redactor_agent":
		answer, err = ollama.FullRedactorAgent(
			body.Text,
			body.ApiKey,
			body.Model,
		)

	case "spelling_agent":
		answer, err = ollama.SpellingAgent(
			body.Text,
			body.ApiKey,
			body.Model,
		)

	case "punctuation_agent":
		answer, err = ollama.PunctuationAgent(
			body.Text,
			body.ApiKey,
			body.Model,
		)

	case "style_agent":
		answer, err = ollama.StyleAgent(
			body.Text,
			body.ApiKey,
			body.Model,
		)

	default:
		return c.Status(400).JSON(fiber.Map{
			"error": "unknown agent",
		})
	}

	if err != nil {

		return c.Status(500).JSON(fiber.Map{
			"error": err.Error(),
		})

	}

	return c.JSON(fiber.Map{
		"answer": answer,
	})
}
