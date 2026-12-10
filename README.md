# Frontend Junior Roadmap

A practical learning roadmap to become a Junior Frontend Developer and prepare for technical interviews.

## Main Goals

- Strengthen JavaScript fundamentals and problem-solving skills.
- Learn React and modern frontend development.
- Practice debugging and writing clean, maintainable code.
- Prepare for technical interviews and coding challenges.
- Build projects for a professional portfolio.
- Develop the ability to explain technical decisions independently.

## Learning Areas

### 1. JavaScript
- Fundamentals and ES6+
- Arrays, objects and functions
- Array methods
- Scope, closures and asynchronous JavaScript
- Problem-solving and algorithms

### 2. React
- Components and JSX
- Props and state
- Hooks
- Forms and events
- API integration
- Routing and project structure

### 3. Technical Interview Preparation
- JavaScript interview questions
- React interview questions
- Coding challenges
- Debugging exercises
- Mock technical interviews

### 4. Projects and Portfolio
- Practical frontend projects
- Git and GitHub workflow
- Code quality and documentation
- Portfolio development

## Progress Tracking

Each topic will include explanations, practical exercises, challenges and progress reviews.

## Final Goal

Become confident solving frontend problems independently, explaining technical concepts and successfully completing Junior Frontend Developer interviews.

## Progress Log

### JavaScript

#### Day 01 - Filtering and Transforming Data

**Challenge:** Filter active adult users and return their names.

**Concepts practiced:**
- Arrays of objects.
- `filter()` to select elements that meet specific conditions.
- `map()` to transform elements and extract names.
- Chaining array methods.
- Logical AND (`&&`).
- Strict equality (`===`).
- Greater than or equal (`>=`).
- Debugging syntax errors.

**Expected output:**
```js
["Carlos", "María", "Sofía"]
```

**Interview practice:**
- Explained the difference between `filter()` and `map()`.
- Identified why both methods are needed to filter users and extract their names.

**Status:** Completed

#### Day 02 - Product Filtering and Analysis

**Challenge:** Filter available technology products costing less than ₡20,000 and return their names.

**Concepts practiced:**
- Arrays of objects.
- `filter()` to select elements that meet multiple conditions.
- `map()` to extract product names.
- Chaining array methods.
- Logical AND (`&&`).
- Strict equality (`===`).
- Less than (`<`).
- Combining multiple conditions in a callback function.

**Expected output:**
```js
["Mouse", "Audifonos", "Webcam"]
```

**Interview practice:**
- Explained why `filter()` is needed before `map()`.
- Identified the difference between filtering elements and transforming them.
- Explained why `map()` alone does not filter elements based on conditions.

**Status:** Completed

#### Day 03 - Sales Analysis with Reduce

**Challenge:** Calculate the total amount of paid sales.

**Concepts practiced:**
- Arrays of objects.
- `filter()` to select paid sales.
- `reduce()` to accumulate values.
- Accumulator and current element.
- Initial value of the accumulator.
- Chaining array methods.
- Adding numeric object properties.

**Expected output:**
```js
476000
```

**Interview practice:**
- Explained the purpose of the accumulator.
- Identified how changing the initial value affects the result.
- Explained why removing `filter()` would include all sales.
- Distinguished between filtering elements and accumulating values.

**Status:** Completed

#### Day 04 - Employee Performance Analysis

**Challenge:** Identify employees who exceeded their sales target by at least ₡30,000 and return their names.

**Concepts practiced:**
- Arrays of objects.
- `filter()` to select employees.
- `map()` to extract employee names.
- Comparison operators (`>=`).
- Arithmetic operations (subtraction).
- Comparing object properties.
- Chaining array methods.
- Testing and debugging conditions.

**Main condition:**
```js
empleado.ventas - empleado.meta >= 30000
```

**Expected output:**
```js
["Carlos"]
```

**Interview practice:**
- Explained the difference between `>` and `>=`.
- Identified why the difference between sales and target must be calculated.
- Explained why employees exceeding their target by less than ₡30,000 do not qualify.

**Status:** Completed

#### Day 05 - Employee Filtering and Logical Operators

**Challenge:** Identify active employees from the Sales department earning at least ₡500,000.

**Concepts practiced:**
- Arrays of objects.
- `filter()` to select employees.
- `map()` to extract employee names.
- Multiple conditions using `&&`.
- Logical OR (`||`).
- Understanding the difference between AND and OR.
- Operator precedence (`&&` before `||`).
- Comparison operators (`===`, `>=`).

**Expected output:**
```js
["Carlos", "María", "Jorge"]
```

**Interview practice:**
- Explained why all conditions must be true when using `&&`.
- Explained why only one condition needs to be true when using `||`.
- Analyzed combinations of logical operators.
- Identified how operator precedence affects conditional expressions.

**Status:** Completed

#### Day 06 - Employee Salary Analysis

**Challenge:** Analyze the salaries of active employees and calculate total salaries, average salary and employee count.

**Concepts practiced:**
- Arrays of objects.
- `filter()` to select active employees.
- `reduce()` to calculate the total salary.
- `.length` to count active employees.
- Calculating averages using division.
- Variables and intermediate results.
- Returning objects from functions.
- Debugging variable references.

**Expected output:**
```js
{
  totalSalario: 3650000,
  salarioPromedio: 608333.33,
  empleadosActivos: 6
}
```

**Important debugging lesson:**
- Use `EmpleadosActivos.reduce()` instead of `empleados.reduce()` to avoid including inactive employees.

**Status:** Completed

#### Day 07 - Sales Analysis and Statistics

**Challenge:** Analyze active sales representatives and calculate total sales, average sales and the number of active representatives.

**Concepts practiced:**
- Arrays of objects.
- `filter()` to select active sales representatives.
- `reduce()` to calculate total sales.
- `.length` to count active representatives.
- Calculating averages using division.
- Storing intermediate results in variables.
- Returning objects from functions.
- Reusing filtered arrays in multiple calculations.

**Expected output:**
```js
{
  totalVentas: 4550000,
  promedioVentas: 910000,
  cantidadVendedores: 5
}
```

**Interview practice:**
- Explained why `.length` is better than manually counting elements.
- Explained why the filtered array should be reused for calculations.
- Identified and avoided the error from Day 06.

**Status:** Completed

#### Day 08 - Sales Performance Analysis

**Challenge:** Analyze active sales representatives, calculate total and average sales, and identify top performers.

**Concepts practiced:**
- `filter()` with multiple conditions using `&&`.
- `reduce()` to calculate total sales.
- `.length` to count filtered elements.
- Calculating averages.
- Chaining `filter()` and `map()`.
- Comparison operators `>` and `>=`.
- Returning multiple results in an object.

**Expected output:**
```js
{
  VendedoresActivos: 5,
  TotalVentas: 4550000,
  PromedioVentas: 910000,
  NombresDestacados: ["Carlos", "María", "Jorge"]
}
```

**Interview practice:**
- Explained why `vendedoresActivos.length` is used instead of `vendedores.length`.
- Explained the difference between `>` and `>=`.
- Identified the correct array to use when calculating the average.

**Status:** Completed

#### Day 09 - Employee Performance Analysis

**Challenge:** Analyze active employees from the Sales department, calculate their total and average sales, and identify top performers.

**Concepts practiced:**
- `filter()` with multiple conditions using `&&`.
- `reduce()` to calculate total sales.
- `.length` to count filtered employees.
- Calculating averages.
- Using `filter()` twice for different selection criteria.
- Chaining `filter()` and `map()`.
- Comparison operator `>=`.
- Returning multiple results in an object.

**Expected output:**
```js
{
  EmpleadosActivos: 4,
  TotalVentas: 4300000,
  PromedioVentas: 1075000,
  EmpleadosDestacados: ["Luis", "Jorge"]
}
```

**Interview practice:**
- Explained why two filtering operations are needed.
- Distinguished between the original array and the filtered array.
- Explained why the average uses the number of selected employees.

**Status:** Completed

#### Day 10 - Sales Analysis and Maximum Value

**Challenge:** Analyze active sales representatives from the Sales department and calculate performance statistics.

**Concepts practiced:**
- `filter()` with multiple conditions using `&&`.
- `reduce()` to calculate total sales.
- `.length` to count filtered employees.
- Calculating averages.
- `map()` to extract employee names.
- `reduce()` to find the maximum sales value.
- `if/else` conditional logic.
- Ternary operator (`? :`).
- Reusing filtered arrays.
- Debugging logical errors.

**Expected output:**
```js
{
  EmpleadosActivos: 5,
  TotalVentas: 5350000,
  PromedioVentas: 1070000,
  NombreVendedoresMayorVenta: ["Luis", "Jorge", "Diego"],
  VentaAlta: 1300000
}
```

**Interview practice:**
- Explained how the accumulator works.
- Explained how to find the maximum value using `reduce()`.
- Compared `if/else` with the ternary operator.
- Identified why calculations must use the filtered array.

**Status:** Completed

#### Day 11 - Department Analysis

**Challenge:** Analyze employee performance by department.

**Concepts practiced:**
- Arrow functions (`=>`).
- `filter()` with multiple conditions.
- `reduce()` to calculate total salaries.
- `.length` to count employees.
- Calculating average salaries.
- `map()` to extract employee names.
- `Math.max()` to find the highest salary.
- Reusing filtered arrays.
- Separating arrays from numeric values.

**Key learning:** Filter the data first and reuse the resulting array for all subsequent calculations.

**Status:** Completed

#### Day 12 - Employee Performance Analysis

**Challenge:** Analyze employee performance by department using arrow functions.

**Concepts practiced:**
- Arrow functions (`=>`) for functions and callbacks.
- `filter()` with multiple conditions.
- `reduce()` to calculate total salaries.
- `.length` to count employees.
- Calculating average salaries.
- Combining `filter()` and `map()` to extract employee names.
- `Math.max()` to find the highest salary.
- Implicit return in arrow functions.
- Reusing filtered arrays.

**Key learning:** Arrow functions can return an expression automatically when written without curly braces. When using curly braces, an explicit `return` is required.

**Status:** Completed

#### Day 13 - Sales Analysis and Array Search

**Challenge:** Analyze sales performance by department using arrow functions.

**Concepts practiced:**
- Arrow functions (`=>`).
- `filter()` with multiple conditions.
- `reduce()` to calculate total sales.
- `.length` to count elements.
- Calculating averages.
- Combining `filter()` and `map()`.
- `Math.max()` to find the highest sale.
- `find()` to locate the first matching element.
- Understanding `undefined` when no element is found.
- Reusing filtered arrays.

**Key learning:** `filter()` returns all elements that match a condition, while `find()` returns only the first matching element.

**Status:** Completed

#### Day 14 - Employee Analysis and Search

**Challenge:** Analyze employees by department and search for a specific employee.

**Concepts practiced:**
- Arrow functions (`=>`).
- `filter()` with multiple conditions.
- `reduce()` to calculate total salaries.
- `.length` to count employees.
- Calculating average salaries.
- Combining `filter()` and `map()`.
- `Math.max()` to find the highest salary.
- `find()` to search for a specific employee.
- Reusing filtered arrays.
- Understanding the difference between arrays and numeric values.

**Key learning:** Filter the data first and reuse the resulting array for calculations to avoid including employees from other departments or inactive employees.

**Status:** Completed

#### Day 15 - Array Conditions and Validation

**Challenge:** Analyze employee salaries and validate conditions using array methods.

**Concepts practiced:**
- Arrow functions (`=>`).
- `filter()` with multiple conditions.
- `reduce()` to calculate total salaries.
- `.length` to count employees.
- Calculating average salaries.
- Combining `filter()` and `map()`.
- `Math.max()` to find the highest salary.
- `some()` to check whether at least one element meets a condition.
- `every()` to verify whether all elements meet a condition.
- Reusing filtered arrays.

**Key learning:** `some()` returns true when at least one element matches a condition, while `every()` returns true only when all elements match it.

**Status:** Completed

#### Day 16 - Department Analysis and Sorting

**Topics Covered:**
- Arrow functions
- `filter()` to select active employees by department
- `reduce()` to calculate total salaries and find the highest salary
- `length` to count employees
- Average salary calculation using the ternary operator
- `map()` to extract employee names
- `every()` to validate salary conditions
- `sort()` to order employees by salary in descending order
- Array sorting and comparison functions

**Key Learning:** Learned how to combine multiple array methods to analyze employee data, validate conditions, and sort results from highest to lowest salary.

**Status:** Completed

#### Day 17 - Employee Performance Analysis

**Topics Covered:**
- Arrow functions
- `filter()` to select active employees by department
- `reduce()` to calculate total sales and find maximum sales
- `length` to count active employees
- Average sales calculation using the ternary operator
- `map()` to extract employee names
- `sort()` to rank employees by sales in descending order
- `find()` to search for employees by name and maximum sales
- Combining multiple array methods

**Key Learning:** Learned how to combine array methods to analyze employee performance, calculate sales statistics, rank employees, and retrieve specific employee objects using previously calculated values.

**Status:** Completed

#### Day 18 - Employee Salary Analysis

**Topics Covered:**
- Arrow functions
- `filter()` to select active employees
- `reduce()` to calculate total salaries
- `length` to count employees
- Average salary calculation
- `map()` to extract employee names
- `some()` to check if at least one employee meets a condition
- `sort()` to rank employees by salary in descending order
- `includes()` to check whether an array contains a value
- Combining multiple array methods

**Key Learning:**
Learned how to combine array methods to analyze employee salaries, filter departments, validate conditions, and organize employees by salary.

#### Day 19 - Department Performance Report

**Topics Covered:**
- Arrow functions
- `filter()` to select active employees
- `map()` to iterate through departments and generate reports
- `Set` to obtain unique department names
- Spread operator (`...`) to convert a Set into an array
- `filter()` inside `map()` to select employees by department
- `reduce()` to calculate total salaries and sales
- `length` to count employees in each department
- Ternary operator to calculate average salaries safely
- Returning structured objects for each department

**Key Learning:**
Learned how to combine `map()`, `filter()`, and `reduce()` to generate dynamic reports for multiple departments, calculating employee counts, total salaries, average salaries, and total sales.