// ComprehensiveJava.java
// This Java file aims to cover a broad spectrum of Java programming concepts,
// including basic syntax, data types, control flow, OOP, error handling,
// collections, generics, and a glimpse into modern features like lambdas and concurrency.
// It is designed as a learning resource with detailed Javadoc and inline comments.

// SECTION 1: PACKAGE AND IMPORTS
// ------------------------------
// Packages organize classes into namespaces.
// Imports allow you to use classes from other packages without fully qualifying their names.
package com.example.comprehensivedemo; // Example package declaration

import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Scanner;
import java.util.Set;
import java.util.concurrent.TimeUnit; // Used for Thread.sleep
import java.util.function.Consumer; // For lambda expression example

/**
 * Main class for the comprehensive Java demonstration.
 * This class contains the `main` method which is the entry point of the program.
 */
public class ComprehensiveJava {

    // SECTION 2: CLASS MEMBERS - FIELDS (INSTANCE AND STATIC)
    // --------------------------------------------------------
    // Fields store data for objects or the class itself.

    // Instance variable: Belongs to each object created from this class.
    private String demoName;

    // Static variable (class variable): Belongs to the class itself, shared by all instances.
    private static final String VERSION = "1.0"; // 'final' means its value cannot be changed after initialization.

    /**
     * Constructor for the ComprehensiveJava class.
     * Initializes the `demoName` instance variable.
     *
     * @param name The name for this demonstration instance.
     */
    public ComprehensiveJava(String name) {
        this.demoName = name; // 'this' refers to the current object's instance variable.
    }

    /**
     * Main method - the entry point for the Java application.
     *
     * @param args Command-line arguments passed to the program.
     */
    public static void main(String[] args) {
        System.out.println("--- Java Comprehensive Concepts Demonstration ---");
        System.out.println(
            "==================================================="
        );
        System.out.println("Java Demo Version: " + VERSION);

        // SECTION 3: BASIC SYNTAX, VARIABLES, AND DATA TYPES
        // --------------------------------------------------
        System.out.println(
            "\nSECTION 3: BASIC SYNTAX, VARIABLES, AND DATA TYPES"
        );
        System.out.println("-------------------------------------------------");

        // 3.1 Primitive Data Types
        // Java is statically typed; variable types must be declared.
        int myInt = 10; // 32-bit signed integer
        double myDouble = 20.5; // 64-bit floating point number (default for decimals)
        boolean myBoolean = true; // true or false
        char myChar = 'A'; // Single 16-bit Unicode character
        long myLong = 1234567890123L; // 64-bit integer (note 'L' suffix)
        float myFloat = 3.14f; // 32-bit floating point (note 'f' suffix)
        byte myByte = 120; // 8-bit signed integer
        short myShort = 30000; // 16-bit signed integer

        System.out.println(
            "Int: " +
                myInt +
                ", Double: " +
                myDouble +
                ", Boolean: " +
                myBoolean
        );
        System.out.println(
            "Char: " + myChar + ", Long: " + myLong + ", Float: " + myFloat
        );
        System.out.println("Byte: " + myByte + ", Short: " + myShort);

        // 3.2 Reference Data Types (Objects)
        // String is a common reference type (immutable sequence of characters).
        String myString = "Hello, Java World!";
        System.out.println("String: \"" + myString + "\"");

        // 3.3 Basic Operations
        // Arithmetic operators
        int sum = myInt + 5;
        double product = myDouble * 2;
        int remainder = myInt % 3;
        System.out.println(
            "Sum: " +
                sum +
                ", Product: " +
                product +
                ", Remainder: " +
                remainder
        );

        // String concatenation
        String message = "Greeting: " + myString;
        System.out.println(message);

        // Comparison operators
        boolean isEqual = (myInt == 10);
        boolean isGreater = (myDouble > myInt);
        System.out.println(
            "Is Equal: " + isEqual + ", Is Greater: " + isGreater
        );

        // Logical operators
        boolean combinedLogic = isEqual && isGreater; // AND
        boolean orLogic = isEqual || false; // OR
        boolean notLogic = !myBoolean; // NOT
        System.out.println(
            "Combined Logic (AND): " +
                combinedLogic +
                ", OR Logic: " +
                orLogic +
                ", NOT Logic: " +
                notLogic
        );

        // SECTION 4: CONTROL FLOW
        // ------------------------
        System.out.println("\nSECTION 4: CONTROL FLOW");
        System.out.println("-----------------------");

        // 4.1 Conditional Statements (if-else if-else)
        int temperature = 25;
        if (temperature > 30) {
            System.out.println("It's a hot day!");
        } else if (temperature > 20) {
            System.out.println("It's a warm day.");
        } else {
            System.out.println("It's a cool day.");
        }

        // Ternary operator (shorthand if-else for simple assignments)
        String weatherStatus = (temperature > 25) ? "Hot" : "Mild";
        System.out.println("Weather Status: " + weatherStatus);

        // 4.2 Switch Statement
        String dayOfWeek = "Wednesday";
        switch (dayOfWeek) {
            case "Monday":
                System.out.println("Start of the week.");
                break; // Important to exit the switch block
            case "Friday":
                System.out.println("End of the week!");
                break;
            default: // Executed if no other case matches
                System.out.println("Mid-week or weekend.");
        }

        // 4.3 Loops
        System.out.println("Loops:");

        // For loop (traditional)
        System.out.println("  For loop (0 to 2):");
        for (int i = 0; i < 3; i++) {
            System.out.println("    - Iteration " + i);
        }

        // Enhanced for loop (for-each loop) for arrays and collections
        String[] fruits = { "Apple", "Banana", "Cherry" };
        System.out.println("  Enhanced For loop through fruits:");
        for (String fruit : fruits) {
            System.out.println("    - " + fruit);
        }

        // While loop
        System.out.println("  While loop (countdown):");
        int count = 3;
        while (count > 0) {
            System.out.println("    - Countdown: " + count);
            count--;
        }

        // Do-While loop (executes at least once)
        System.out.println("  Do-While loop:");
        int doWhileCount = 0;
        do {
            System.out.println("    - Do-While count: " + doWhileCount);
            doWhileCount++;
        } while (doWhileCount < 1);

        // 4.4 Loop Control Statements: break, continue
        System.out.println("  Loop with break and continue:");
        for (int i = 0; i < 10; i++) {
            if (i % 2 == 0) {
                // If even, skip to next iteration
                continue;
            }
            if (i > 7) {
                // If greater than 7, exit loop
                break;
            }
            System.out.println("    - Odd number (less than 8): " + i);
        }

        // SECTION 5: ARRAYS
        // -----------------
        System.out.println("\nSECTION 5: ARRAYS");
        System.out.println("-----------------");

        // Declaring and initializing an array
        int[] numbers = new int[5]; // Array of 5 integers, initialized to 0
        numbers[0] = 10;
        numbers[1] = 20;
        // ... and so on

        // Array literal initialization
        String[] colors = { "Red", "Green", "Blue" };

        System.out.print("Numbers array: ");
        for (int i = 0; i < numbers.length; i++) {
            System.out.print(numbers[i] + " ");
        }
        System.out.println(); // New line

        System.out.print("Colors array: ");
        for (String color : colors) {
            System.out.print(color + " ");
        }
        System.out.println("\nLength of colors array: " + colors.length);

        // Multi-dimensional array (matrix)
        int[][] matrix = { { 1, 2, 3 }, { 4, 5, 6 }, { 7, 8, 9 } };
        System.out.println("Element at matrix[1][2]: " + matrix[1][2]); // Accessing element (row 1, col 2 -> value 6)

        // SECTION 6: METHODS (FUNCTIONS)
        // ------------------------------
        System.out.println("\nSECTION 6: METHODS");
        System.out.println("-----------------");

        // Calling a static method
        System.out.println("Sum of 5 and 7: " + add(5, 7));

        // Calling an overloaded method
        System.out.println("Sum of 5.5 and 7.5: " + add(5.5, 7.5));

        // Calling a method with side effects
        printGreeting("Alice");

        // Using an instance of the ComprehensiveJava class to call its instance methods
        ComprehensiveJava demoInstance = new ComprehensiveJava("First Demo");
        System.out.println(
            "Demo Name from instance: " + demoInstance.getDemoName()
        );
        demoInstance.setDemoName("Updated Demo Name");
        System.out.println("Updated Demo Name: " + demoInstance.getDemoName());

        // SECTION 7: OBJECT-ORIENTED PROGRAMMING (OOP)
        // ---------------------------------------------
        System.out.println("\nSECTION 7: OBJECT-ORIENTED PROGRAMMING (OOP)");
        System.out.println("------------------------------------------");

        // 7.1 Classes and Objects
        // Creating objects (instances) of the Dog class
        Dog myDog = new Dog("Buddy", "Golden Retriever", 3);
        Dog yourDog = new Dog("Lucy", "Labrador", 5);

        System.out.println(
            "My dog's name: " +
                myDog.getName() +
                ", Breed: " +
                myDog.getBreed() +
                ", Age: " +
                myDog.getAge()
        );
        System.out.println(
            "Your dog's name: " +
                yourDog.getName() +
                ", Breed: " +
                yourDog.getBreed() +
                ", Age: " +
                yourDog.getAge()
        );

        myDog.bark(); // Calling an instance method
        System.out.println(
            myDog.getName() +
                " is approximately " +
                myDog.getAgeInHumanYears() +
                " human years old."
        );

        // Accessing a static class member
        System.out.println("Dog species (static): " + Dog.getSpecies());
        System.out.println(Dog.compareAges(myDog, yourDog)); // Calling a static method

        // 7.2 Inheritance
        // Creating an instance of the subclass
        WorkingDog serviceDog = new WorkingDog(
            "Max",
            "German Shepherd",
            4,
            "Service Dog"
        );
        System.out.println(
            "\nService dog's name: " +
                serviceDog.getName() +
                ", Job: " +
                serviceDog.getJob()
        );
        serviceDog.bark(); // Inherited and overridden method
        serviceDog.performJob(); // Method specific to WorkingDog

        // 7.3 Polymorphism (using parent type to refer to child object)
        Dog anotherDog = new WorkingDog("Rex", "Poodle", 2, "Therapy Dog");
        anotherDog.bark(); // Calls the overridden method in WorkingDog

        // 7.4 Abstract Classes and Interfaces
        System.out.println("\nAbstract Classes and Interfaces:");
        // Animal myAnimal = new Animal("Generic"); // Cannot instantiate an abstract class

        Cat myCat = new Cat("Whiskers");
        myCat.eat(); // Inherited abstract method implementation
        myCat.makeSound(); // Interface method implementation
        myCat.play(); // Abstract method from Animal

        Bird myBird = new Bird("Tweety");
        myBird.eat();
        myBird.makeSound();

        // SECTION 8: ERROR HANDLING (EXCEPTIONS)
        // ---------------------------------------
        System.out.println("\nSECTION 8: ERROR HANDLING");
        System.out.println("-------------------------");

        try {
            int result = divide(10, 2);
            System.out.println("  10 / 2 = " + result);
            result = divide(10, 0); // This will throw an ArithmeticException
            System.out.println("  10 / 0 = " + result); // This line will not be reached
        } catch (ArithmeticException e) {
            System.err.println(
                "  Caught an arithmetic exception: " + e.getMessage()
            );
        } catch (Exception e) {
            // Generic catch for any other unexpected exceptions
            System.err.println(
                "  Caught a generic exception: " + e.getMessage()
            );
        } finally {
            // This block always executes
            System.out.println("  Division attempt finished.");
        }

        // Custom exception example
        try {
            validateAge(30);
            validateAge(-5); // This will throw a custom exception
        } catch (InvalidAgeException e) {
            System.err.println("  Custom exception caught: " + e.getMessage());
        }

        // SECTION 9: INPUT/OUTPUT (I/O)
        // ------------------------------
        System.out.println("\nSECTION 9: INPUT/OUTPUT (I/O)");
        System.out.println("----------------------------");

        // 9.1 Console Input using Scanner
        Scanner scanner = new Scanner(System.in); // System.in refers to standard input (keyboard)
        // System.out.print("  Enter your name for console input demo: ");
        // String userName = scanner.nextLine();
        // System.out.println("  Hello, " + userName + "!");
        // scanner.close(); // Important to close the scanner to release resources

        // 9.2 File I/O
        String fileName = "output.txt";
        try (FileWriter writer = new FileWriter(fileName)) {
            // try-with-resources ensures writer is closed
            writer.write("This is the first line written to a file.\n");
            writer.write("This is the second line.\n");
            System.out.println("  Successfully wrote to '" + fileName + "'.");
        } catch (IOException e) {
            System.err.println("  Error writing to file: " + e.getMessage());
        }

        try (Scanner fileReader = new Scanner(new File(fileName))) {
            System.out.println("  Content of '" + fileName + "':");
            while (fileReader.hasNextLine()) {
                System.out.println("    " + fileReader.nextLine());
            }
        } catch (IOException e) {
            System.err.println("  Error reading from file: " + e.getMessage());
        }

        // SECTION 10: COLLECTIONS FRAMEWORK & GENERICS
        // ---------------------------------------------
        System.out.println("\nSECTION 10: COLLECTIONS FRAMEWORK & GENERICS");
        System.out.println("------------------------------------------");

        // 10.1 List (ordered, allows duplicates) - uses Generics for type safety
        List<String> shoppingList = new ArrayList<>(); // ArrayList is a common List implementation
        shoppingList.add("Milk");
        shoppingList.add("Eggs");
        shoppingList.add("Bread");
        shoppingList.add("Milk"); // Duplicates allowed
        shoppingList.remove("Eggs");
        System.out.println("Shopping List: " + shoppingList);
        System.out.println("Contains Bread? " + shoppingList.contains("Bread"));

        // 10.2 Set (unordered, no duplicates)
        Set<Integer> uniqueNumbers = new HashSet<>(); // HashSet is a common Set implementation
        uniqueNumbers.add(10);
        uniqueNumbers.add(20);
        uniqueNumbers.add(10); // Duplicate will be ignored
        System.out.println("Unique Numbers Set: " + uniqueNumbers);

        // 10.3 Map (key-value pairs, keys are unique)
        Map<String, Integer> studentGrades = new HashMap<>(); // HashMap is a common Map implementation
        studentGrades.put("Alice", 95);
        studentGrades.put("Bob", 88);
        studentGrades.put("Alice", 98); // Updates Alice's grade
        System.out.println("Student Grades: " + studentGrades);
        System.out.println("Bob's Grade: " + studentGrades.get("Bob"));
        System.out.println("All Student Names: " + studentGrades.keySet());
        System.out.println("All Grades: " + studentGrades.values());

        // SECTION 11: LAMBDA EXPRESSIONS (JAVA 8+)
        // ----------------------------------------
        System.out.println("\nSECTION 11: LAMBDA EXPRESSIONS (JAVA 8+)");
        System.out.println("---------------------------------------");

        // Lambda expressions provide a concise way to represent anonymous functions.
        // They are primarily used to implement functional interfaces (interfaces with a single abstract method).
        Consumer<String> greeter = messageToPrint ->
            System.out.println("Lambda says: " + messageToPrint);
        greeter.accept("Hello from Lambda!");

        List<String> names = List.of("John", "Jane", "Mike"); // Immutable List (Java 9+)
        System.out.println("Names using forEach with lambda:");
        names.forEach(name -> System.out.println("  - " + name));

        // SECTION 12: CONCURRENCY (THREADS)
        // ---------------------------------
        System.out.println("\nSECTION 12: CONCURRENCY (THREADS)");
        System.out.println("----------------------------------");

        // 12.1 Extending Thread class
        MyThread thread1 = new MyThread("Thread-1");
        thread1.start(); // Starts the thread, calling its run() method

        // 12.2 Implementing Runnable interface (more flexible)
        Runnable myRunnable = new MyRunnable("Runnable-Thread-2");
        Thread thread2 = new Thread(myRunnable);
        thread2.start();

        System.out.println("  Main thread continues execution...");

        try {
            // Wait for threads to finish (optional)
            thread1.join(); // Main thread waits for thread1 to complete
            thread2.join(); // Main thread waits for thread2 to complete
            System.out.println("  All custom threads finished.");
        } catch (InterruptedException e) {
            System.err.println(
                "  Main thread interrupted while waiting for child threads: " +
                    e.getMessage()
            );
            Thread.currentThread().interrupt(); // Restore the interrupt status
        }

        // SECTION 13: ANNOTATIONS (BASIC EXAMPLE)
        // ----------------------------------------
        System.out.println("\nSECTION 13: ANNOTATIONS");
        System.out.println("----------------------");

        @SuppressWarnings("deprecation") // Suppresses compiler warnings about using deprecated methods
        DeprecatedExample deprecatedObj = new DeprecatedExample();
        deprecatedObj.oldMethod(); // Calls a deprecated method

        deprecatedObj.newMethod(); // Calls the replacement method

        System.out.println("\n--- End of Java Demonstration ---");
    } // End of main method

    // SECTION 6: METHODS (FUNCTIONS) - Definitions
    // ------------------------------------------

    /**
     * A static method to add two integers.
     * Static methods belong to the class, not to an instance.
     *
     * @param a The first integer.
     * @param b The second integer.
     * @return The sum of a and b.
     */
    public static int add(int a, int b) {
        return a + b;
    }

    /**
     * Overloaded static method to add two doubles.
     * Method overloading means having multiple methods with the same name
     * but different parameter lists (number, type, or order of parameters).
     *
     * @param a The first double.
     * @param b The second double.
     * @return The sum of a and b.
     */
    public static double add(double a, double b) {
        return a + b;
    }

    /**
     * A static method that prints a greeting.
     * 'void' indicates that the method does not return any value.
     *
     * @param name The name to greet.
     */
    public static void printGreeting(String name) {
        System.out.println("  Hello, " + name + "!");
    }

    // Instance method: Belongs to an object of ComprehensiveJava.
    public String getDemoName() {
        return demoName;
    }

    // Setter method to modify an instance variable.
    public void setDemoName(String demoName) {
        this.demoName = demoName;
    }

    // SECTION 8: ERROR HANDLING (EXCEPTIONS) - Helper Methods
    // --------------------------------------------------------

    /**
     * Demonstrates throwing a built-in exception.
     *
     * @param numerator The dividend.
     * @param denominator The divisor.
     * @return The result of the division.
     * @throws ArithmeticException if the denominator is zero.
     */
    public static int divide(int numerator, int denominator) {
        if (denominator == 0) {
            throw new ArithmeticException("Division by zero is not allowed.");
        }
        return numerator / denominator;
    }

    /**
     * Demonstrates throwing a custom exception.
     *
     * @param age The age to validate.
     * @throws InvalidAgeException if the age is out of the valid range.
     */
    public static void validateAge(int age) throws InvalidAgeException {
        if (age < 0 || age > 120) {
            throw new InvalidAgeException(
                "Age must be between 0 and 120, but got: " + age
            );
        }
        System.out.println("  Age " + age + " is valid.");
    }

    // SECTION 7: OBJECT-ORIENTED PROGRAMMING (OOP) - Supporting Classes
    // -----------------------------------------------------------------

    /**
     * Represents a generic animal. This is an abstract class,
     * meaning it cannot be instantiated directly and may contain abstract methods.
     */
    abstract static class Animal {

        private String name;

        public Animal(String name) {
            this.name = name;
        }

        public String getName() {
            return name;
        }

        // Abstract method: Must be implemented by concrete subclasses.
        public abstract void eat();

        // Concrete method: Has an implementation and can be inherited directly.
        public void sleep() {
            System.out.println(name + " is sleeping.");
        }

        public abstract void play();
    }

    /**
     * An interface defining behavior for animals that can make sounds.
     * Interfaces contain only abstract methods (before Java 8) and constants.
     * (Java 8+ allows default and static methods in interfaces).
     */
    interface SoundMaker {
        void makeSound(); // Implicitly public and abstract
    }

    /**
     * The Dog class, demonstrating encapsulation, constructors, and instance methods.
     */
    static class Dog extends Animal {

        // 'extends' keyword for inheritance
        private String breed;
        private int age;
        private static String species = "Canis familiaris"; // Class variable

        /**
         * Constructor for Dog.
         *
         * @param name The dog's name.
         * @param breed The dog's breed.
         * @param age The dog's age.
         */
        public Dog(String name, String breed, int age) {
            super(name); // Call to parent (Animal) class constructor
            this.breed = breed;
            this.age = age;
        }

        // Getter methods (for encapsulation)
        public String getBreed() {
            return breed;
        }

        public int getAge() {
            return age;
        }

        public static String getSpecies() {
            // Static method to access static field
            return species;
        }

        /**
         * Instance method: specific behavior for a Dog object.
         */
        public void bark() {
            System.out.println(getName() + " barks: Woof! Woof!");
        }

        /**
         * Calculates approximate human age.
         *
         * @return Age in human years.
         */
        public int getAgeInHumanYears() {
            return age * 7;
        }

        /**
         * Static method to compare ages of two dogs.
         *
         * @param dog1 First dog.
         * @param dog2 Second dog.
         * @return A string indicating which dog is older or if they are the same age.
         */
        public static String compareAges(Dog dog1, Dog dog2) {
            if (dog1.getAge() > dog2.getAge()) {
                return (
                    dog1.getName() + " is older than " + dog2.getName() + "."
                );
            } else if (dog2.getAge() > dog1.getAge()) {
                return (
                    dog2.getName() + " is older than " + dog1.getName() + "."
                );
            } else {
                return (
                    dog1.getName() +
                    " and " +
                    dog2.getName() +
                    " are the same age."
                );
            }
        }

        @Override // Annotation indicating that this method overrides a superclass method
        public void eat() {
            System.out.println(getName() + " is eating kibble.");
        }

        @Override
        public void play() {
            System.out.println(getName() + " is chasing a ball.");
        }
    }

    /**
     * The WorkingDog class, demonstrating inheritance and method overriding.
     */
    static class WorkingDog extends Dog {

        private String job;

        public WorkingDog(String name, String breed, int age, String job) {
            super(name, breed, age); // Calls the constructor of the parent (Dog) class
            this.job = job;
        }

        public String getJob() {
            return job;
        }

        @Override // Overriding the bark method from the Dog class
        public void bark() {
            System.out.println(getName() + " barks: *attentive working barks*");
        }

        public void performJob() {
            System.out.println(
                getName() + " is performing its job as a " + job + "."
            );
        }
    }

    /**
     * Cat class implementing the SoundMaker interface and extending Animal.
     */
    static class Cat extends Animal implements SoundMaker {

        public Cat(String name) {
            super(name);
        }

        @Override
        public void eat() {
            System.out.println(getName() + " is eating fish.");
        }

        @Override
        public void makeSound() {
            System.out.println(getName() + " says: Meow!");
        }

        @Override
        public void play() {
            System.out.println(getName() + " is playing with a string.");
        }
    }

    /**
     * Bird class implementing the SoundMaker interface and extending Animal.
     */
    static class Bird extends Animal implements SoundMaker {

        public Bird(String name) {
            super(name);
        }

        @Override
        public void eat() {
            System.out.println(getName() + " is eating seeds.");
        }

        @Override
        public void makeSound() {
            System.out.println(getName() + " says: Chirp! Chirp!");
        }

        @Override
        public void play() {
            System.out.println(getName() + " is flying around.");
        }
    }

    // SECTION 8: ERROR HANDLING (EXCEPTIONS) - Custom Exception
    // --------------------------------------------------------

    /**
     * A custom exception class.
     * Custom exceptions should extend `Exception` (for checked exceptions)
     * or `RuntimeException` (for unchecked exceptions).
     */
    static class InvalidAgeException extends Exception {

        public InvalidAgeException(String message) {
            super(message);
        }
    }

    // SECTION 12: CONCURRENCY (THREADS) - Supporting Classes
    // ------------------------------------------------------

    /**
     * Example of creating a thread by extending the `Thread` class.
     */
    static class MyThread extends Thread {

        private String threadName;

        public MyThread(String name) {
            this.threadName = name;
            System.out.println("  Creating " + threadName);
        }

        @Override
        public void run() {
            System.out.println("  Running " + threadName);
            try {
                for (int i = 4; i > 0; i--) {
                    System.out.println("  Thread: " + threadName + ", " + i);
                    // Pause for a bit
                    TimeUnit.MILLISECONDS.sleep(500); // More readable than Thread.sleep(500)
                }
            } catch (InterruptedException e) {
                System.out.println("  Thread " + threadName + " interrupted.");
                Thread.currentThread().interrupt(); // Restore the interrupt status
            }
            System.out.println("  Thread " + threadName + " exiting.");
        }
    }

    /**
     * Example of creating a thread by implementing the `Runnable` interface.
     * This is generally preferred as it allows your class to extend another class.
     */
    static class MyRunnable implements Runnable {

        private String threadName;

        public MyRunnable(String name) {
            this.threadName = name;
            System.out.println("  Creating " + threadName);
        }

        @Override
        public void run() {
            System.out.println("  Running " + threadName);
            try {
                for (int i = 4; i > 0; i--) {
                    System.out.println("  Runnable: " + threadName + ", " + i);
                    TimeUnit.MILLISECONDS.sleep(600);
                }
            } catch (InterruptedException e) {
                System.out.println(
                    "  Runnable " + threadName + " interrupted."
                );
                Thread.currentThread().interrupt();
            }
            System.out.println("  Runnable " + threadName + " exiting.");
        }
    }

    // SECTION 13: ANNOTATIONS - Supporting Class
    // ------------------------------------------

    /**
     * Class demonstrating basic annotation usage.
     */
    static class DeprecatedExample {

        /**
         * @deprecated This method is outdated. Use {@link #newMethod()} instead.
         */
        @Deprecated // Marks the method as deprecated, warning users it may be removed in future versions.
        public void oldMethod() {
            System.out.println("  This is the old, deprecated method.");
        }

        public void newMethod() {
            System.out.println("  This is the new, preferred method.");
        }

        @Override // Indicates that this method overrides a method in a superclass or implements an interface method.
        public String toString() {
            return "DeprecatedExample Object";
        }
    }
} // End of ComprehensiveJava class
