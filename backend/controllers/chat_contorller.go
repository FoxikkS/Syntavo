package controllers

import (
	"github.com/gofiber/fiber/v3"
	"pipi/ai-agent/backend/agents/ollama"
)

func RedactController(c fiber.Ctx) error {

	text := string(c.Body())

	answer, err := ollama.RedactorAgent(text)

	if err != nil {
		return c.Status(500).JSON(fiber.Map{
			"error": err.Error(),
		})
	}

	return c.JSON(fiber.Map{
		"answer": answer,
	})
}
