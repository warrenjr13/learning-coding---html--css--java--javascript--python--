# 1. Variables and Data Types

# Strings
greeting = "Hello, Python!"
app_name = "ConceptExplorerPy"

# Numbers (integers and floats)
year = 2023
pi = 3.14159
temperature = 25

# Booleans
is_active = True
is_raining = False

# None (similar to null in other languages)
empty_value = None

print("--- Variables and Data Types ---")
print("Greeting:", greeting)
print("Year:", year)
print("Is Active:", is_active)
print("PI:", pi)
print("App Name:", app_name)
print("Empty Value:", empty_value)

# 2. Lists (similar to arrays)
fruits = ["Apple", "Banana", "Cherry"]
print("\n--- Lists ---")
print("Fruits:", fruits)
print("First fruit:", fruits[0])
fruits.append("Date")  # Add an element
print("Fruits after append:", fruits)

# 3. Dictionaries (similar to objects/maps)
person = {
    "first_name": "Jane",
    "last_name": "Smith",
    "age": 28,
    "is_student": True,
    "address": {
        "street": "456 Oak Ave",
        "city": "Anotherburg"
    }
}
print("\n--- Dictionaries ---")
print("Person:", person)
print("Person's full name:", person["first_name"] + " " + person["last_name"])
print("Person's city:", person["address"]["city"])

# 4. Operators
a = 10
b = 5

print("\n--- Operators ---")
print("Addition (a + b):", a + b)
print("Subtraction (a - b):", a - b)
print("Multiplication (a * b):", a * b)
print("Division (a / b):", a / b)  # Returns a float
print("Floor Division (a // b):", a // b) # Returns an integer
print("Modulus (a % b):", a % b)

print("Equality (a == 10):", a == 10)
print("Inequality (a != 5):", a != 5)
print("Greater than (a > b):", a > b)

x = True
y = False
print("Logical AND (x and y):", x and y)
print("Logical OR (x or y):", x or y)
print("Logical NOT (not x):", not x)

# 5. Control Flow - If/Elif/Else
print("\n--- Control Flow (If/Elif/Else) ---")
if temperature > 30:
    print("It's hot!")
elif temperature > 20:
    print("It's warm.")
else:
    print("It's cool.")

# 6. Control Flow - For Loop
print("\n--- Control Flow (For Loop) ---")
for fruit in fruits:
    print("Fruit:", fruit)

# For loop with range
print("Counting with for loop:")
for i in range(3): # 0, 1, 2
    print(i)

# 7. Control Flow - While Loop
print("\n--- Control Flow (While Loop) ---")
count = 0
while count < 3:
    print("Count:", count)
    count += 1

# 8. Functions

# Function Definition
def greet(name):
    return "Hello, " + name + "!"

print("\n--- Functions ---")
print(greet("Charlie"))

# Function with default parameter
def say_hi(name="Guest"):
    print("Hi, " + name + "!")

say_hi()
say_hi("David")

# Function with multiple arguments
def multiply(num1, num2):
    return num1 * num2

print("Multiply 4 and 6:", multiply(4, 6))

# 9. Ternary Operator (conditional expression)
weather_message = "Bring an umbrella." if is_raining else "Enjoy the sun."
print("\n--- Ternary Operator ---")
print(weather_message)





##################################################  more stuff to learn
#
#
#
#
#
# make another one with every single function imaginable in python. it must contain the knowledge to do everything in programming concerning python. add notes for me to learn.
