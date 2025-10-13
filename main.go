package main

import (
	"fmt"
	AuthController "gotest/api/controller/auth"
	FavoriteController "gotest/api/controller/favorite"
	ProductController "gotest/api/controller/product"
	UserController "gotest/api/controller/user"
	"gotest/api/middleware"
	"gotest/api/orm"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
	_ "golang.org/x/crypto/bcrypt"
	"gorm.io/gorm"
)

// Data of Register
type Register struct {
	Username string `json:"username" binding:"required"`
	Password string `json:"password" binding:"required"`
	Fullname string `json:"fullname" binding:"required"`
	Avatar   string `json:"avatar" binding:"required"`
}
type User struct {
	gorm.Model
	Username string
	Password string
	Fullname string
	Avatar   string
}

func main() {
	err := godotenv.Load(".env")
	if err != nil {
		fmt.Println("Error loading .env file")
	}

	orm.InitDB()
	r := gin.Default()
	r.Use(cors.Default())

	// Register and Login
	r.POST("/register", AuthController.Register)
	r.POST("/login", AuthController.Login)
	//r.GET("/users/readall", UserController.ReadAll)

	// User RUD
	authorized := r.Group("/users", middleware.JWTAuthen())
	authorized.GET("/readall", UserController.ReadAll)
	authorized.GET("/readone", UserController.ReadOne)
	authorized.PUT("/update", UserController.UpdateUser)
	authorized.DELETE("/delete", UserController.DeleteUser)

	// Product CRUD
	product_auth := r.Group("/products", middleware.JWTAuthen())
	product_auth.POST("/create", ProductController.CreateProduct)
	product_auth.GET("/readall", ProductController.ReadAllProducts)
	product_auth.GET("/readone/:id", ProductController.ReadOneProduct)
	product_auth.PUT("/update/:id", ProductController.UpdateProduct)
	product_auth.DELETE("/delete/:id", ProductController.DeleteProduct)

	// Favorite CRUD
	favorite_auth := r.Group("/favorites", middleware.JWTAuthen())
	favorite_auth.POST("/create", FavoriteController.CreateFavorite)
	favorite_auth.GET("/readall", FavoriteController.ReadAllFavorites)
	favorite_auth.GET("/readone/:id", FavoriteController.ReadOneFavorite)
	favorite_auth.PUT("/update/:id", FavoriteController.UpdateFavorite)
	favorite_auth.DELETE("/delete/:id", FavoriteController.DeleteFavorite)

	//Run API Server
	r.Run("localhost:8080")
}
