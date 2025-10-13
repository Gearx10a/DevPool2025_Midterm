package orm

import (
	"gorm.io/gorm"
)

// Database of Product
type Product struct {
	gorm.Model
	Food      string
	Username  string
	Level     string
	Like      int
	Imagepath string
}
