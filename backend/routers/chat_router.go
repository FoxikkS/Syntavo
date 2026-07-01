package routers

import (
	"github.com/gofiber/fiber/v3"
	"pipi/ai-agent/backend/controllers"
)

func ChatRouters(app *fiber.App) {

	app.Post("/redact", controllers.FullRedactController)

}
