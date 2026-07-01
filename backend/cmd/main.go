package main

import (
	"github.com/gofiber/fiber/v3"
	"log"
	"pipi/ai-agent/backend/routers"
)

func main() {
	app := fiber.New()

	routers.ChatRouters(app)

	log.Fatal(app.Listen(":3000"))
}
