// Part 2: Essay Questions

// 1. Difference between forEach and for...of
* **forEach:** It is a built-in array method. It takes a callback function and executes it for each element. You cannot use `break` or `continue` inside it.
* **for...of:** It is a standard loop statement introduced in ES6. It can iterate over any iterable object (Arrays, Strings, Maps, Sets). It supports control statements like `break` and `continue`.
* **When to use:** Use `forEach` when you want a clean functional approach specifically for arrays. Use `for...of` when dealing with other iterable types or when you need to break out of the loop early.

// 2. Hoisting and the Temporal Dead Zone (TDZ)
* **Hoisting:** JavaScript's behavior of moving declarations to the top of their current scope during the compilation phase. Functions and variables declared with `var` are fully hoisted.
* **TDZ (Temporal Dead Zone):** The period between entering a scope and the actual line where a `let` or `const` variable is declared. If you try to access the variable in this zone, it throws a `ReferenceError`.

