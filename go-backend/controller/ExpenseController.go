package controller

import (
	"encoding/json"
	"net/http"

	models "go-backend/model"
)

func CreateExpense(w http.ResponseWriter, r *http.Request) {

	// IMPORTANT: headers
	w.Header().Set("Content-Type", "application/json")

	var expense models.Expense

	err := json.NewDecoder(r.Body).Decode(&expense)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	json.NewEncoder(w).Encode(map[string]interface{}{
		"message": "expense created",
		"data":    expense,
	})
}
