// ==========================================
// JAVASCRIPT FUNDAMENTALS - MASTER PROJECT
// Complete demonstration of JS basics, functions, loops, and DOM manipulation
// ==========================================

// ==========================================
// PART 1: JAVASCRIPT BASICS
// Variables, Data Types, Operators, Conditionals
// ==========================================

// Global variables to demonstrate different data types
let userName = '';
let userAge = 0;
let isAdult = false;
const currentYear = new Date().getFullYear();

/**
 * DOM INTERACTION 4: Create new elements dynamically
 * Demonstrates: createElement, appendChild, event listeners
 */
function createNewElement() {
    const container = document.getElementById('dynamicContent');
    
    // Create new div element
    const newDiv = document.createElement('div');
    newDiv.className = 'demo-box fade-in';
    newDiv.textContent = `New Element #${container.children.length + 1}`;
    newDiv.style.margin = '0.5rem';
    newDiv.style.display = 'inline-block';
    
    // Add click handler to new element
    newDiv.addEventListener('click', function() {
        this.style.transform = 'rotate(360deg)';
        this.textContent = '🎯 Clicked!';
    });
    
    container.appendChild(newDiv);
    console.log('New element created');
}

// Task management variables and functions
let taskCounter = 0;
const tasks = [];

/**
 * Add new task to the list
 * Demonstrates: array manipulation, input validation
 */
function addTask() {
    const taskInput = document.getElementById('newTask');
    const taskText = taskInput.value.trim();
    
    if (!taskText) {
        alert('Please enter a task description!');
        return;
    }
    
    taskCounter++;
    const task = {
        id: taskCounter,
        text: taskText,
        completed: false
    };
    
    tasks.push(task);
    createTaskElement(task);
    
    // Clear input and focus for better UX
    taskInput.value = '';
    taskInput.focus();
    
    console.log('Task added:', task);
}

/**
 * Create DOM element for a task
 * Demonstrates: createElement, innerHTML, setAttribute
 */
function createTaskElement(task) {
    const taskList = document.getElementById('taskList');
    
    // Create list item
    const li = document.createElement('li');
    li.className = 'task-item fade-in';
    li.setAttribute('data-task-id', task.id);
    
    // Create task content
    li.innerHTML = `
        <span class="task-text">${task.text}</span>
        <div>
            <button class="btn" onclick="toggleTask(${task.id})" style="margin: 0 0.25rem; padding: 0.5rem;">✓</button>
            <button class="btn" onclick="deleteTask(${task.id})" style="margin: 0 0.25rem; padding: 0.5rem;">✗</button>
        </div>
    `;
    
    taskList.appendChild(li);
}

/**
 * Toggle task completion status
 * Demonstrates: array.find, classList manipulation
 */
function toggleTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    const taskElement = document.querySelector(`[data-task-id="${taskId}"]`);
    
    if (task && taskElement) {
        task.completed = !task.completed;
        taskElement.classList.toggle('completed');
        console.log('Task toggled:', task);
    }
}

/**
 * Delete a task
 * Demonstrates: array.findIndex, array.splice, element.remove
 */
function deleteTask(taskId) {
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    const taskElement = document.querySelector(`[data-task-id="${taskId}"]`);
    
    if (taskIndex > -1 && taskElement) {
        tasks.splice(taskIndex, 1);
        taskElement.remove();
        console.log('Task deleted:', taskId);
    }
}

/**
 * Clear all tasks
 * Demonstrates: confirm dialog, array manipulation, DOM clearing
 */
function clearAllTasks() {
    if (tasks.length === 0) {
        alert('No tasks to clear!');
        return;
    }
    
    if (confirm('Are you sure you want to clear all tasks?')) {
        tasks.length = 0;
        document.getElementById('taskList').innerHTML = '';
        taskCounter = 0;
        console.log('All tasks cleared');
    }
}

/**
 * Handle Enter key press in task input
 * Demonstrates: event handling, keyCode detection
 */
function handleTaskKeyPress(event) {
    if (event.key === 'Enter') {
        addTask();
    }
}

/**
 * Create random elements with different properties
 * Demonstrates: Math.random, dynamic styling, varied content
 */
function createRandomElement() {
    const container = document.getElementById('dynamicContent');
    const elementTypes = ['div', 'p', 'span'];
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'];
    const texts = ['✨ Magic!', '🚀 Awesome!', '⭐ Cool!', '🎉 Great!', '💫 Super!', '🔥 Hot!'];
    
    // Create random element
    const randomType = elementTypes[Math.floor(Math.random() * elementTypes.length)];
    const element = document.createElement(randomType);
    
    // Set random properties
    element.textContent = texts[Math.floor(Math.random() * texts.length)];
    element.style.background = colors[Math.floor(Math.random() * colors.length)];
    element.style.color = 'white';
    element.style.padding = '1rem';
    element.style.margin = '0.5rem';
    element.style.borderRadius = '8px';
    element.style.display = 'inline-block';
    element.style.cursor = 'pointer';
    element.className = 'fade-in';
    
    // Add hover effect
    element.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
    });
    
    element.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
    
    // Add click to remove
    element.addEventListener('click', function() {
        this.style.transform = 'scale(0)';
        setTimeout(() => {
            if (this.parentNode) {
                this.parentNode.removeChild(this);
            }
        }, 300);
    });
    
    container.appendChild(element);
    console.log('Random element created:', randomType);
}

/**
 * Clear all created elements
 * Demonstrates: DOM traversal, element removal
 */
function clearCreatedElements() {
    const container = document.getElementById('dynamicContent');
    
    if (container.children.length === 0) {
        alert('No elements to clear!');
        return;
    }
    
    // Add fade out animation to all children
    Array.from(container.children).forEach((child, index) => {
        setTimeout(() => {
            child.style.transform = 'scale(0)';
            child.style.opacity = '0';
            setTimeout(() => {
                if (child.parentNode) {
                    child.parentNode.removeChild(child);
                }
            }, 300);
        }, index * 100); // Stagger the animations
    });
    
    console.log('All created elements cleared');
}

// ==========================================
// INITIALIZATION AND EVENT LISTENERS
// Set up page when DOM is loaded
// ==========================================

/**
 * Initialize the application when DOM is fully loaded
 * Demonstrates: DOMContentLoaded event, initialization patterns
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 JavaScript Fundamentals Project Loaded!');
    console.log('This project demonstrates:');
    console.log('✅ Variables, Data Types, and Conditionals');
    console.log('✅ Custom Functions and Reusability');
    console.log('✅ Loops: for, while, and forEach');
    console.log('✅ DOM Manipulation and Event Handling');
    
    // Add some sample tasks for demonstration
    const sampleTasks = [
        'Learn JavaScript fundamentals',
        'Practice DOM manipulation',
        'Master array methods'
    ];
    
    // Uncomment the lines below to add sample tasks on page load
    // sampleTasks.forEach(taskText => {
    //     taskCounter++;
    //     const task = { id: taskCounter, text: taskText, completed: false };
    //     tasks.push(task);
    //     createTaskElement(task);
    // });
    
    // Focus on the first input for better UX
    const firstInput = document.getElementById('userName');
    if (firstInput) {
        firstInput.focus();
    }
});

// ==========================================
// UTILITY FUNCTIONS AND HELPERS
// Additional helper functions for enhanced functionality
// ==========================================

/**
 * Utility function to generate random numbers within a range
 * Demonstrates: Math.random usage, utility functions
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {number} - Random number within range
 */
function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Utility function to format numbers with proper decimal places
 * Demonstrates: number formatting, utility functions
 * @param {number} num - Number to format
 * @param {number} decimals - Number of decimal places
 * @returns {string} - Formatted number string
 */
function formatNumber(num, decimals = 2) {
    return parseFloat(num).toFixed(decimals);
}

/**
 * Utility function to validate email format
 * Demonstrates: regular expressions, validation
 * @param {string} email - Email to validate
 * @returns {boolean} - Whether email is valid
 */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ==========================================
// DEMONSTRATION DATA AND CONSTANTS
// Sample data used throughout the application
// ==========================================

// Sample data for various demonstrations
const SAMPLE_DATA = {
    colors: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff'],
    fruits: ['🍎 Apple', '🍌 Banana', '🍊 Orange', '🍇 Grapes', '🍓 Strawberry'],
    animals: ['🐶 Dog', '🐱 Cat', '🐭 Mouse', '🐹 Hamster', '🐰 Rabbit'],
    emojis: ['😀', '😎', '🤖', '👻', '🦄', '🌟', '🔥', '💎', '🚀', '⚡']
};

// Application constants
const APP_CONSTANTS = {
    MAX_TASKS: 50,
    MAX_PATTERN_SIZE: 10,
    MAX_COUNTDOWN: 20,
    ANIMATION_DURATION: 300
};

console.log('📚 JavaScript Fundamentals Project fully loaded and ready!');
console.log('Open browser DevTools to see detailed console output for each function.'); Processes user information using conditionals and variables
 * Demonstrates: variables, data types, conditionals, string operations
 */
function processUserInfo() {
    // Get user input and store in variables
    userName = document.getElementById('userName').value.trim();
    userAge = parseInt(document.getElementById('userAge').value);
    
    // Input validation using conditionals
    if (!userName) {
        document.getElementById('userInfoResult').textContent = 'Please enter your name!';
        return;
    }
    
    if (isNaN(userAge) || userAge < 0 || userAge > 120) {
        document.getElementById('userInfoResult').textContent = 'Please enter a valid age (0-120)!';
        return;
    }
    
    // Boolean operations and conditionals
    isAdult = userAge >= 18;
    let birthYear = currentYear - userAge;
    let ageCategory;
    
    // Nested conditionals to determine age category
    if (userAge < 13) {
        ageCategory = 'child';
    } else if (userAge < 20) {
        ageCategory = 'teenager';
    } else if (userAge < 65) {
        ageCategory = 'adult';
    } else {
        ageCategory = 'senior';
    }
    
    // String concatenation and template literals
    let result = `Hello, ${userName}! `;
    result += `You are ${userAge} years old (born around ${birthYear}). `;
    result += `You are ${isAdult ? 'legally an adult' : 'a minor'} `;
    result += `and classified as a ${ageCategory}.`;
    
    // Output result to DOM
    document.getElementById('userInfoResult').textContent = result;
    
    // Console output for debugging
    console.log('User Info Processing:');
    console.log('Name:', userName, 'Type:', typeof userName);
    console.log('Age:', userAge, 'Type:', typeof userAge);
    console.log('Is Adult:', isAdult, 'Type:', typeof isAdult);
}

/**
 * Performs mathematical calculations based on user selection
 * Demonstrates: switch statements, arithmetic operators, error handling
 */
function performCalculation() {
    // Get values and convert to numbers
    const operation = document.getElementById('mathOperation').value;
    const num1 = parseFloat(document.getElementById('num1').value);
    const num2 = parseFloat(document.getElementById('num2').value);
    
    // Input validation
    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById('mathResult').textContent = 'Please enter valid numbers!';
        return;
    }
    
    let result;
    let operationSymbol;
    
    // Switch statement for different operations
    switch (operation) {
        case 'add':
            result = num1 + num2;
            operationSymbol = '+';
            break;
        case 'subtract':
            result = num1 - num2;
            operationSymbol = '-';
            break;
        case 'multiply':
            result = num1 * num2;
            operationSymbol = '×';
            break;
        case 'divide':
            if (num2 === 0) {
                document.getElementById('mathResult').textContent = 'Cannot divide by zero!';
                return;
            }
            result = num1 / num2;
            operationSymbol = '÷';
            break;
        default:
            document.getElementById('mathResult').textContent = 'Invalid operation!';
            return;
    }
    
    // Display result with proper formatting
    document.getElementById('mathResult').textContent = 
        `${num1} ${operationSymbol} ${num2} = ${result.toFixed(2)}`;
}

// ==========================================
// PART 2: JAVASCRIPT FUNCTIONS
// Custom reusable functions demonstrating DRY principles
// ==========================================

/**
 * FUNCTION 1: Text formatting function with multiple options
 * Demonstrates: function parameters, switch statements, string methods
 * @param {string} type - The type of formatting to apply
 * @returns {string} - Formatted text
 */
function formatText(type) {
    const input = document.getElementById('textInput').value;
    
    if (!input.trim()) {
        document.getElementById('textResult').textContent = 'Please enter some text first!';
        return;
    }
    
    let result;
    
    switch (type) {
        case 'upper':
            result = input.toUpperCase();
            break;
        case 'lower':
            result = input.toLowerCase();
            break;
        case 'title':
            result = toTitleCase(input);
            break;
        case 'reverse':
            result = input.split('').reverse().join('');
            break;
        default:
            result = input;
    }
    
    document.getElementById('textResult').textContent = `${type.toUpperCase()}: ${result}`;
    
    // Log to console
    console.log(`Text formatting: ${type} applied to "${input}" resulted in "${result}"`);
}

/**
 * Helper function for title case conversion
 * Demonstrates: array methods, string manipulation
 * @param {string} str - Input string
 * @returns {string} - Title cased string
 */
function toTitleCase(str) {
    return str.toLowerCase().split(' ').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
}

/**
 * FUNCTION 2: Array statistics calculator
 * Demonstrates: array processing, mathematical operations, helper functions
 * Processes an array and returns comprehensive statistics
 */
function calculateStats() {
    const input = document.getElementById('numbersInput').value;
    
    if (!input.trim()) {
        document.getElementById('statsResult').textContent = 'Please enter some numbers!';
        return;
    }
    
    // Parse input into array of numbers
    const numbers = input.split(',').map(num => parseFloat(num.trim())).filter(num => !isNaN(num));
    
    if (numbers.length === 0) {
        document.getElementById('statsResult').textContent = 'Please enter valid numbers separated by commas!';
        return;
    }
    
    // Calculate statistics using helper functions
    const stats = {
        count: numbers.length,
        sum: calculateSum(numbers),
        average: calculateAverage(numbers),
        min: Math.min(...numbers),
        max: Math.max(...numbers),
        range: Math.max(...numbers) - Math.min(...numbers)
    };
    
    // Display results
    const resultText = `
        Count: ${stats.count} numbers
        Sum: ${stats.sum}
        Average: ${stats.average.toFixed(2)}
        Min: ${stats.min} | Max: ${stats.max}
        Range: ${stats.range}
    `.trim();
    
    document.getElementById('statsResult').textContent = resultText;
    
    // Log detailed results
    console.log('Array Statistics:', stats);
    console.log('Original array:', numbers);
}

/**
 * Helper function to calculate sum
 * Demonstrates: array.reduce method
 * @param {Array} arr - Array of numbers
 * @returns {number} - Sum of all numbers
 */
function calculateSum(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}

/**
 * Helper function to calculate average
 * Demonstrates: function reusability
 * @param {Array} arr - Array of numbers
 * @returns {number} - Average of all numbers
 */
function calculateAverage(arr) {
    return arr.length > 0 ? calculateSum(arr) / arr.length : 0;
}

// ==========================================
// PART 3: JAVASCRIPT LOOPS
// For, While, and forEach demonstrations
// ==========================================

/**
 * LOOP EXAMPLE 1: For loop to generate patterns
 * Demonstrates: nested for loops, string concatenation
 */
function generatePattern() {
    const size = parseInt(document.getElementById('patternSize').value);
    
    if (isNaN(size) || size < 1 || size > 10) {
        document.getElementById('patternOutput').textContent = 'Please enter a valid size (1-10)!';
        return;
    }
    
    let pattern = '';
    
    // Nested for loops to create a star pattern
    for (let i = 1; i <= size; i++) {
        // Add spaces for centering
        for (let j = 0; j < size - i; j++) {
            pattern += ' ';
        }
        // Add stars
        for (let k = 0; k < 2 * i - 1; k++) {
            pattern += '★';
        }
        pattern += '\n';
    }
    
    // Add a number pattern as well
    pattern += '\n--- Number Pattern ---\n';
    for (let i = 1; i <= size; i++) {
        let line = '';
        for (let j = 1; j <= i; j++) {
            line += j + ' ';
        }
        pattern += line.trim() + '\n';
    }
    
    document.getElementById('patternOutput').textContent = pattern;
    console.log('Pattern generated for size:', size);
}

// Variables for countdown functionality
let countdownInterval;
let isCountdownRunning = false;

/**
 * LOOP EXAMPLE 2: While loop simulation for countdown timer
 * Demonstrates: setInterval (simulating while loop), global variables
 */
function startCountdown() {
    if (isCountdownRunning) {
        stopCountdown();
    }
    
    let count = parseInt(document.getElementById('countdownStart').value);
    
    if (isNaN(count) || count < 1 || count > 20) {
        document.getElementById('countdownDisplay').textContent = 'Please enter a valid number (1-20)!';
        return;
    }
    
    isCountdownRunning = true;
    const display = document.getElementById('countdownDisplay');
    
    // Use setInterval to simulate while loop behavior
    countdownInterval = setInterval(() => {
        display.textContent = `Countdown: ${count}`;
        
        if (count <= 0) {
            display.textContent = '🎉 Time\'s Up! 🎉';
            stopCountdown();
            return;
        }
        
        count--;
    }, 1000);
    
    console.log('Countdown started from:', count + 1);
}

/**
 * Stop countdown function
 * Demonstrates: clearInterval, state management
 */
function stopCountdown() {
    if (countdownInterval) {
        clearInterval(countdownInterval);
        countdownInterval = null;
    }
    isCountdownRunning = false;
    console.log('Countdown stopped');
}

/**
 * LOOP EXAMPLE 3: forEach loop demonstration
 * Demonstrates: forEach, array methods, method chaining
 */
function demonstrateForEach() {
    // Sample data arrays
    const fruits = ['🍎 Apple', '🍌 Banana', '🍊 Orange', '🍇 Grapes', '🍓 Strawberry'];
    const numbers = [1, 4, 9, 16, 25];
    const colors = ['Red', 'Green', 'Blue', 'Yellow', 'Purple'];
    
    let output = '--- Processing Arrays with forEach ---\n\n';
    
    // Process fruits array
    output += 'Fruits Processing:\n';
    fruits.forEach((fruit, index) => {
        output += `${index + 1}. Processing ${fruit}\n`;
    });
    
    // Process numbers array (calculate square roots)
    output += '\nSquare Root Calculations:\n';
    numbers.forEach((num, index) => {
        const sqrt = Math.sqrt(num);
        output += `√${num} = ${sqrt}\n`;
    });
    
    // Process colors array
    output += '\nColor Analysis:\n';
    colors.forEach((color, index) => {
        const length = color.length;
        output += `${color}: ${length} characters\n`;
    });
    
    // Demonstrate array method chaining
    output += '\n--- Array Method Chaining ---\n';
    const processedNumbers = numbers
        .map(num => num * 2)
        .filter(num => num > 10)
        .sort((a, b) => b - a);
    
    output += `Original: [${numbers.join(', ')}]\n`;
    output += `After processing: [${processedNumbers.join(', ')}]`;
    
    document.getElementById('forEachOutput').textContent = output;
    console.log('forEach demonstration completed');
}

// ==========================================
// PART 4: DOM MANIPULATION
// Element selection, event handling, dynamic content creation
// ==========================================

/**
 * DOM INTERACTION 1: Change element colors dynamically
 * Demonstrates: style manipulation, Math.random, setTimeout
 */
function changeColor(element) {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    element.style.background = randomColor;
    element.style.transform = 'scale(1.1)';
    
    setTimeout(() => {
        element.style.transform = 'scale(1)';
    }, 200);
    
    console.log('Color changed to:', randomColor);
}

/**
 * DOM INTERACTION 2: Add content to elements
 * Demonstrates: innerHTML manipulation, counters
 */
let contentCounter = 0;
function addContent(element) {
    contentCounter++;
    const originalText = element.textContent;
    element.innerHTML = `${originalText}<br><small>Click #${contentCounter}</small>`;
    
    // Add fade-in animation class
    element.classList.add('fade-in');
}

/**
 * DOM INTERACTION 3: Toggle CSS classes
 * Demonstrates: classList manipulation, conditional styling
 */
function toggleClass(element) {
    element.classList.toggle('completed');
    
    if (element.classList.contains('completed')) {
        element.textContent = '✅ Style Toggled ON';
    } else {
        element.textContent = 'Click to Toggle Style';
    }
}

/**
 *