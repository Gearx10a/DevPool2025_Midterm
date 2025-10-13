package user

import (
	"gotest/api/orm"
	"net/http"

	"github.com/gin-gonic/gin"
	_ "golang.org/x/crypto/bcrypt"
)

// Read All Users, A User
func ReadAll(c *gin.Context) {
	var users []orm.User
	orm.Db.Find(&users)
	c.JSON(http.StatusOK, gin.H{"status": "ok", "message": "User Read Success", "users": users})
}

func ReadOne(c *gin.Context) {
	userId := c.MustGet("userId").(float64)
	var user orm.User
	orm.Db.First(&user, userId)
	c.JSON(http.StatusOK, gin.H{"status": "ok", "message": "User Read Success", "user": user})
}

// Update User
func UpdateUser(c *gin.Context) {
	userId := c.MustGet("userId").(float64)

	var user orm.User
	if err := orm.Db.First(&user, userId).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"status": "error", "message": "User not found"})
		return
	}

	var input orm.User
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"status": "error", "message": err.Error()})
		return
	}

	// Update only non-empty fields
	if input.Username != "" {
		user.Username = input.Username
	}
	if input.Password != "" {
		user.Password = input.Password
	}
	if input.Fullname != "" {
		user.Fullname = input.Fullname
	}
	if input.Avatar != "" {
		user.Avatar = input.Avatar
	}

	if err := orm.Db.Save(&user).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "message": "Failed to update user"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"status": "ok", "message": "User updated successfully", "user": user})
}

// Delete User
func DeleteUser(c *gin.Context) {
	userId := c.MustGet("userId").(float64)
	var user orm.User
	orm.Db.Delete(&user, userId)
	c.JSON(http.StatusOK, gin.H{"status": "ok", "message": "User Delete Success", "user": user})
}
