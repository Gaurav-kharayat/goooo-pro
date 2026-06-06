package model

type Expense struct {
	ID                 int     `json:"id"`
	ExpenseDescription string  `json:"description"`
	Amount             float64 `json:"amount"`
	Category           string  `json:"category"`
	Date               string  `json:"date"`
	Budget             int     `json:"budget_id"`
}
