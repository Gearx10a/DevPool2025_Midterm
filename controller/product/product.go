package product

import (
	"gotest/api/orm"
	"net/http"

	"github.com/gin-gonic/gin"
)

// Data of Product
type Product struct {
	Food      string `json:"food" binding:"required"`
	Username  string `json:"username" binding:"required"`
	Level     string `json:"level" binding:"required"`
	Like      int    `json:"like" binding:"required"`
	Imagepath string `json:"imagepath" binding:"required"`
}

// Create Product
func CreateProduct(c *gin.Context) {
	var input orm.Product
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"status": "error", "message": err.Error()})
		return
	}

	if err := orm.Db.Create(&input).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "message": "Failed to create product"})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"status": "ok", "message": "Product created", "product": input})
}

// Read All Products
func ReadAllProducts(c *gin.Context) {
	var products []orm.Product
	if err := orm.Db.Find(&products).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "message": "Failed to fetch products"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"status": "ok", "products": products})
}

func ReadAll(c *gin.Context) {
	var users []orm.User
	orm.Db.Find(&users)
	c.JSON(http.StatusOK, gin.H{"status": "ok", "message": "User Read Success", "users": users})
}

// Read One Product
func ReadOneProduct(c *gin.Context) {
	id := c.Param("id")
	var product orm.Product
	if err := orm.Db.First(&product, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"status": "error", "message": "Product not found"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"status": "ok", "product": product})
}

// Update Product
func UpdateProduct(c *gin.Context) {
	id := c.Param("id")
	var product orm.Product
	if err := orm.Db.First(&product, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"status": "error", "message": "Product not found"})
		return
	}

	var input orm.Product
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"status": "error", "message": err.Error()})
		return
	}

	// Update only non-empty or non-zero fields
	if input.Food != "" {
		product.Food = input.Food
	}
	if input.Username != "" {
		product.Username = input.Username
	}
	if input.Level != "" {
		product.Level = input.Level
	}
	if input.Like != 0 {
		product.Like = input.Like
	}
	if input.Imagepath != "" {
		product.Imagepath = input.Imagepath
	}

	if err := orm.Db.Save(&product).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "message": "Failed to update product"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"status": "ok", "message": "Product updated", "product": product})
}

// Delete Product
func DeleteProduct(c *gin.Context) {
	id := c.Param("id")
	if err := orm.Db.Delete(&orm.Product{}, id).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "message": "Failed to delete product"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"status": "ok", "message": "Product deleted"})
}
