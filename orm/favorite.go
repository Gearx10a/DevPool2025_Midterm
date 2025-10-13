package orm

import (
	"gorm.io/gorm"
)

// Database of Product
type Favorite struct {
	gorm.Model
	IdFood     int
	Food       string
	IdUsername int
	Username   string
}
