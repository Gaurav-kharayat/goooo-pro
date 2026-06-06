package routes

import (
	"net/http"

	"go-backend/controller"
)

func SetupRoutes(mux *http.ServeMux) {

	mux.HandleFunc("/expenses", func(w http.ResponseWriter, r *http.Request) {

		// allow only POST
		if r.Method == http.MethodPost {
			controller.CreateExpense(w, r)
			return
		}

		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
	})
}
