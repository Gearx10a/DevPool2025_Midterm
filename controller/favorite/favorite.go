package favorite

import (
	"gotest/api/orm"
	"net/http"

	"github.com/gin-gonic/gin"
)

// Database of Favorite
type Favorite struct {
	IdFood     int    `json:"idfood" binding:"required"`
	Food       string `json:"food" binding:"required"`
	IdUsername int    `json:"idusername" binding:"required"`
	Username   string `json:"username" binding:"required"`
}

// ====== CRUD Handlers ======

// Create Favorite
func CreateFavorite(c *gin.Context) {
	var input orm.Favorite
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"status": "error", "message": err.Error()})
		return
	}

	if err := orm.Db.Create(&input).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "message": "Failed to create favorite"})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"status": "ok", "message": "Favorite created", "favorite": input})
}

// Read All Favorites
func ReadAllFavorites(c *gin.Context) {
	var favorites []orm.Favorite
	if err := orm.Db.Find(&favorites).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "message": "Failed to fetch favorites"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"status": "ok", "favorites": favorites})
}

// Read One Favorite
func ReadOneFavorite(c *gin.Context) {
	id := c.Param("id")
	var favorite orm.Favorite
	if err := orm.Db.First(&favorite, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"status": "error", "message": "Favorite not found"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"status": "ok", "favorite": favorite})
}

// Update Favorite
func UpdateFavorite(c *gin.Context) {
	id := c.Param("id")
	var favorite orm.Favorite
	if err := orm.Db.First(&favorite, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"status": "error", "message": "Favorite not found"})
		return
	}

	var input orm.Favorite
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"status": "error", "message": err.Error()})
		return
	}

	if err := orm.Db.Save(&favorite).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "message": "Failed to update favorite"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"status": "ok", "message": "Favorite updated", "favorite": favorite})
}

// Delete Favorite
func DeleteFavorite(c *gin.Context) {
	id := c.Param("id")
	if err := orm.Db.Delete(&orm.Favorite{}, id).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "message": "Failed to delete favorite"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"status": "ok", "message": "Favorite deleted"})
}
