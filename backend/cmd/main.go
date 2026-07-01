package main

import (
	"flag"
	"fmt"
	"log"
	"net"
	"runtime"
	"unsafe"

	"github.com/gofiber/fiber/v3"
	"github.com/gofiber/fiber/v3/middleware/cors"
	"github.com/gofiber/fiber/v3/middleware/static"
	"github.com/jchv/go-webview2"
	"golang.org/x/sys/windows"

	"pipi/ai-agent/backend/routers"
	"pipi/ai-agent/web"
)

const appName = "Syntavo"

const dwmwaUseImmersiveDarkMode = 20

func showError(message string) {
	title, _ := windows.UTF16PtrFromString(appName)
	text, _ := windows.UTF16PtrFromString(message)
	_, _ = windows.MessageBox(0, text, title, windows.MB_OK|windows.MB_ICONERROR)
}

func enableDarkTitleBar(hwnd windows.HWND) {
	enabled := int32(1)
	_ = windows.DwmSetWindowAttribute(
		hwnd,
		dwmwaUseImmersiveDarkMode,
		unsafe.Pointer(&enabled),
		uint32(unsafe.Sizeof(enabled)),
	)
}

func newApp() *fiber.App {
	app := fiber.New()

	app.Use(cors.New())

	app.Use("/", static.New("dist", static.Config{
		FS: web.FS,
	}))

	routers.ChatRouters(app)

	return app
}

func main() {
	headless := flag.Bool("headless", false, "run only the API server, without opening the app window (useful for frontend development)")
	port := flag.String("port", "0", "port to listen on (0 = pick any free port)")
	flag.Parse()

	ln, err := net.Listen("tcp", "127.0.0.1:"+*port)
	if err != nil {
		if *headless {
			log.Fatal(err)
		}
		showError("Не удалось запустить внутренний сервер:\n\n" + err.Error())
		return
	}

	addr := fmt.Sprintf("http://127.0.0.1:%d", ln.Addr().(*net.TCPAddr).Port)

	if *headless {
		log.Println(appName + " API listening on " + addr)
		log.Fatal(newApp().Listener(ln))
	}

	runtime.LockOSThread()

	go func() {
		if err := newApp().Listener(ln); err != nil {
			showError("Сервер остановлен с ошибкой:\n" + err.Error())
		}
	}()

	w := webview2.NewWithOptions(webview2.WebViewOptions{
		WindowOptions: webview2.WindowOptions{
			Title:  appName,
			Width:  1120,
			Height: 780,
			Center: true,
		},
	})
	if w == nil {
		showError("Не удалось открыть окно приложения.\nПроверьте, установлен ли Microsoft Edge WebView2 Runtime.")
		return
	}
	defer w.Destroy()

	enableDarkTitleBar(windows.HWND(uintptr(w.Window())))

	w.Navigate(addr)
	w.Run()
}
