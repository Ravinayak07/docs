package main //package declaration

import "fmt"

// import packages

// var name string = "Ravi"; // var variable can be used outside of fun
// age:= 18; // := variable cannnot be used outside the function.

// var a,b,c,d int = 1,2,3,4 //declare multiple variable with same type

// var x,y,z = "Ravi", 25, true //declare multiple variable with diff type

// //multiple variable declration can be grouped in a block

// var (
// 	a int
// 	b int = 1
// 	c string = "hello"
// )

// //const variable (can be declared both inside and outside the function)
// const country string = "INDIA"

func main() {

	//output functions:
	// 1. Print() : prints the args in same line
	var firstName, lastName = "Ravi", "Nayak"
	fmt.Print(firstName)
	fmt.Print(lastName)
	//RaviNayak

	var x, y int = 4, 6
	fmt.Println(x, y)

	// To print in new line, use \n
	fmt.Print(firstName, "\n")
	fmt.Print(lastName, "\n")

	// 2. Println()
	fmt.Println("Ravi Nayak")
	fmt.Println("Ravi" + "Nayak")
	fmt.Println("10+7 =", 10+7)
	fmt.Println("8.0/4.0 =", 8.0/4.0)

	fmt.Println(true && false)
	fmt.Println(true || true)
	fmt.Println(!true)

	// 3. Printf():
	// // First formats the args based on formatting verb and then prints them
	// // Two Formatting verbs:
	// // %v : used to print value of the args
	// // %T : used to print type of the args
	// var i string = "Hello"
	// var j int = 15
	// fmt.Printf("i has value: %v and type: %T\n", i, i)
	// fmt.Printf("j has value: %v and type: %T", j, j)

	// // i has value: Hello and type: string
	// // j has value: 15 and type: int

	// // INTEGER DATA TYPE
	// // 1. Signed Integers: uses int keyword.can store both positive and negative values
	// var x int = 500
	// var y int = -4500
	// fmt.Printf("Type: %T, value: %v", x, x) // Type: int, value: 500
	// fmt.Printf("Type: %T, value: %v", y, y) // Type: int, value: -4500
	// // 2. UnSigned Integers: uses uint keyword. can onlt store non-negative values
	// var x uint = 500
	// var y uint = 4500
	// fmt.Printf("Type: %T, value: %v", x, x) // Type: uint, value: 500
	// fmt.Printf("Type: %T, value: %v", y, y) // Type: uint, value: 4500

	// // ARRAYS
	// // method 1
	// var arr1 = [3]int(1,2,3} // length is defined
	// var arr2 = [...]int{1,2,3,4} // length is inferred

	// //method 2

}

//In GO , all executable code belongs to main package
// IN Go, statements end either with Enter or with ;
// This will error
/*
func main()
{
	fmt.Println("testing")
}

// here func main() same as func main();
// New line bydefault adds ;

// Variable

two ways to declare:

1. var:(var variableName type = value)
-> type or value is optional

var name string = "Ravi";
var name = "Ravi";
-> can be used inside and outside the functions

2. := Sign (variableName := value)

name := "Ravi";
-> can be used only inside functions
if variables declared without initialization,it wll store default values

var a string; // ""
var b int; // 0
var c bool; // false

Go Formatting verbs: https://www.w3schools.com/go/go_formatting_verbs.php
*/

// COMMANDS:

// //run
// go run demo.go

// //build and run
// go build demo.go
// ls
// ./demo
