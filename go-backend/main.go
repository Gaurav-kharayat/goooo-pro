package main

import (
	"database/sql"
	"fmt"
	"log"
	"net/http"
	"os"

	"go-backend/routes"

	"github.com/joho/godotenv"
	_ "github.com/lib/pq"
)

// =====================
// CORS MIDDLEWARE
// =====================
func enableCORS(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {

		w.Header().Set("Access-Control-Allow-Origin", "http://localhost:5174")
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")

		// Handle preflight request
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		next.ServeHTTP(w, r)
	})
}

func main() {

	// =====================
	// LOAD ENV
	// =====================
	err := godotenv.Load()
	if err != nil {
		log.Println("Warning: .env not loaded")
	}

	// =====================
	// DB CONNECTION
	// =====================
	dbURL := os.Getenv("DATABASE_URL")

	db, err := sql.Open("postgres", dbURL)
	if err != nil {
		log.Fatal("DB connection error:", err)
	}

	err = db.Ping()
	if err != nil {
		log.Fatal("Database not reachable:", err)
	}

	fmt.Println("✅ PostgreSQL connected")

	// =====================
	// CREATE ROUTER (MUX)
	// =====================
	mux := http.NewServeMux()

	// Home route
	mux.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "text/plain")
		fmt.Fprintln(w, "Go Server Running 🚀")
	})

	// Attach routes
	routes.SetupRoutes(mux)

	// =====================
	// WRAP MIDDLEWARE
	// =====================
	handler := enableCORS(mux)

	// =====================
	// START SERVER
	// =====================
	port := ":8080"
	fmt.Println("🚀 Server running on", port)

	err = http.ListenAndServe(port, handler)
	if err != nil {
		log.Fatal("Server failed:", err)
	}
}
