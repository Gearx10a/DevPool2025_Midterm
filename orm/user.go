package orm

import (
	"gorm.io/gorm"
)

// Database of Register
type User struct {
	gorm.Model
	Username string
	Password string
	Fullname string
	Avatar   string
}
