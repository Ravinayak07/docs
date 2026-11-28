# Intro:
- Cross platform, opern source, fast compile time, statically typed(variable types known at compile time), compiled lang
- Syntax simillar to c++
- mainly used for Web-dev(server-side), cross-platform apps ,etc
- supports concurrency(through goroutuines and channel) and has memory management
- Concurrency means performing multiple things out of order at the same time , without affecting the final outcome.
- Has automatic garbage collection
- Does not supports inheritance


# Commands:
- version check
```
go version
```
- In Vs code, hit Ctrl + Shift + p and run: Go: Install/Update Tools.
- go mod init example.com/hello
- Run a go file(e.g demo.go):
```
go run demo.go
```
- Save it as executable file:
```
go build demo.go
```

# Syntax:
- mainly contains:
- Package declaration
- Import Packages
- functions
- Statements/expressions

```go
//package declaration
package main
```