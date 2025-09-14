/* PART 2: JAVASCRIPT FUNCTIONS             */
// GLOBAL SCOPE VARIABLES
// These variables are accessible throughout the entire script
let globalAnimationSpeed = 2; // Global variable for animation timing
let globalColorThemes = [
    'bg-theme-1', 'bg-theme-2', 'bg-theme-3', 'bg-theme-4', 'bg-theme-5'
]; // Global array of CSS classes
let currentThemeIndex = 0; // Global counter for theme cycling
let animationCounter = 0; // Global counter for tracking interactions
let isAnimationsPaused = false; // Global state for animation control
let isModalOpen = false; // Global state for modal
let isCardFlipped = false; // Global state for card flip


/* FUNCTIONS WITH PARAMETERS & RETURN VALUES */
/**
 * Function demonstrating PARAMETERS and RETURN VALUES
 * Takes index and base delay, returns calculated delay string
 * @param {number} index - The element index
 * @param {number} baseDelay - Base delay in seconds (default: 0.2)
 * @returns {string} - Formatted delay string for CSS
 */
function calculateAnimationDelay(index, baseDelay = 0.2) {
    // LOCAL SCOPE VARIABLES - only accessible within this function
    const calculatedDelay = index * baseDelay;
    const formattedDelay = calculatedDelay.toFixed(1);
    
    // Update display to show the calculation
    document.getElementById('calculated-delay').textContent = formattedDelay + 's';
    
    // RETURN VALUE - sends result back to caller
    return formattedDelay + 's';
}

/**
 * Function demonstrating LOCAL SCOPE
 * Generates a random color using local variables
 * @returns {string} - Hex color code
 */
function generateRandomColor() {
    // LOCAL SCOPE VARIABLES - these exist only within this function
    const colors = ['#FF6B6B', '#eca3dcff', '#1d3d81ff', '#f17928ff', '#FFEAA7', '#DDA0DD', '#FF8A80', '#82B1FF'];
    const randomIndex = Math.floor(Math.random() * colors.length);
    const selectedColor = colors[randomIndex]; // Local variable
    
    // This demonstrates local scope - these variables don't exist outside this function
    console.log('Local variables in generateRandomColor():');
    console.log('- colors array length:', colors.length);
    console.log('- randomIndex:', randomIndex);
    console.log('- selectedColor:', selectedColor);
    
    // RETURN VALUE
    return selectedColor;
}

/**
 * Function with MULTIPLE PARAMETERS and DEFAULT VALUES
 * Creates animation style object for dynamic CSS
 * @param {number} duration - Animation duration in seconds
 * @param {number} delay - Animation delay in seconds  
 * @param {string} easing - CSS easing function (default: 'ease-in-out')
 * @returns {object} - Style object for CSS application
 */
function createAnimationStyle(duration, delay, easing = 'ease-in-out') {
    // LOCAL SCOPE - creating a style object
    const styleObject = {
        animationDuration: duration + 's',
        animationDelay: delay + 's',
        animationTimingFunction: easing,
        // Additional local calculations
        totalTime: duration + delay
    };
    
    console.log('Animation style created:', styleObject);
    
    // RETURN OBJECT
    return styleObject;
}

/**
 * Function demonstrating GLOBAL vs LOCAL SCOPE interaction
 * Accesses global variables but uses local calculations
 * @returns {number} - New counter value
 */
function incrementCounter() {
    // LOCAL SCOPE VARIABLE
    const previousCount = animationCounter; // Store previous value locally
    
    // GLOBAL SCOPE ACCESS - modifying global variable
    animationCounter++; // Increment global counter
    
    // LOCAL SCOPE CALCULATION
    const incrementAmount = animationCounter - previousCount;
    
    // Update DOM to show the change
    document.getElementById('animation-counter').textContent = animationCounter;
    
    console.log(`Counter incremented by ${incrementAmount}. New value: ${animationCounter}`);
    
    // RETURN VALUE
    return animationCounter;
}

/* PART 3: CSS + JAVASCRIPT COMBINED        */
/**
 * Function that changes background using GLOBAL SCOPE variables
 */
function changeBackgroundColor() {
    currentThemeIndex = (currentThemeIndex + 1) % globalColorThemes.length;
    const body = document.body;
    const newThemeClass = globalColorThemes[currentThemeIndex];
    for (let i = 0; i < globalColorThemes.length; i++) {
        body.classList.remove(globalColorThemes[i]);
    }
    
    // Add new theme class
    body.classList.add(newThemeClass);
    document.getElementById('current-theme').textContent = (currentThemeIndex + 1);
    incrementCounter();
    console.log('Background changed to theme:', currentThemeIndex + 1);
}

/**
 * Function combining LOCAL SCOPE color generation with CSS application
 * Demonstrates local variables working with DOM manipulation
 */
function generateAndApplyRandomColor() 
{
    const randomColor = generateRandomColor(); // This uses local scope internally
    const colorPreview = document.getElementById('color-preview');
    const previousColor = colorPreview.style.backgroundColor;
    
    // Apply the color using CSS
    colorPreview.style.backgroundColor = randomColor;
    console.log(`Color changed from ${previousColor} to ${randomColor}`);
    incrementCounter();
}

/**
 * Function demonstrating PARAMETERS in action
 * Uses the calculateAnimationDelay function with different parameters
 */
function demonstrateParameters() {
    // LOCAL SCOPE VARIABLES
    const testIndex = Math.floor(Math.random() * 10); // Random index 0-9
    const testBaseDelay = Math.random() * 0.5 + 0.1; // Random delay 0.1-0.6
    
    // FUNCTION CALL WITH PARAMETERS - demonstrates parameter passing
    const result1 = calculateAnimationDelay(testIndex, testBaseDelay);
    const result2 = calculateAnimationDelay(testIndex); // Uses default parameter
    
    // LOCAL SCOPE - display results
    console.log('Parameter demonstration:');
    console.log(`- calculateAnimationDelay(${testIndex}, ${testBaseDelay.toFixed(2)}) = ${result1}`);
    console.log(`- calculateAnimationDelay(${testIndex}) = ${result2} (using default)`);
    
    // Apply animation style using our function
    const animationStyle = createAnimationStyle(2, parseFloat(result1), 'ease-out');
    
    // Find a random animated shape and apply the style
    const shapes = document.querySelectorAll('.animated-shape');
    if (shapes.length > 0) {
        const randomShape = shapes[Math.floor(Math.random() * shapes.length)];
        Object.assign(randomShape.style, animationStyle);
    }
    
    incrementCounter();
}

/**
 * Function that TRIGGERS CSS ANIMATIONS dynamically
 * Demonstrates adding/removing CSS classes with JavaScript
 * @param {string} elementId - ID of element to animate
 */
function triggerPulseAnimation(elementId) {
    // LOCAL SCOPE VARIABLES
    const element = document.getElementById(elementId);
    
    if (element) {
        // Remove animation class if it exists
        element.classList.remove('pulse-effect');
        
        // LOCAL SCOPE - force reflow to restart animation
        const forceReflow = element.offsetHeight; // This forces browser to recalculate
        
        // Add animation class back
        element.classList.add('pulse-effect');
        
        // LOCAL SCOPE - set timeout to remove class after animation
        setTimeout(() => {
            element.classList.remove('pulse-effect');
        }, 600); // 600ms matches the CSS animation duration
        
        console.log(`Pulse animation triggered on element: ${elementId}`);
    }
    
    incrementCounter();
}

/**
 * Function controlling CSS animations with JavaScript
 * Demonstrates global state management affecting CSS
 */
function toggleAnimations() {
    isAnimationsPaused = !isAnimationsPaused;
    const body = document.body;
    const toggleText = document.getElementById('toggle-text');
    const spinner = document.getElementById('control-spinner');
    
    if (isAnimationsPaused) {
        // Add CSS class to pause animations
        body.classList.add('animations-paused');
        spinner.classList.add('paused');
        toggleText.textContent = 'Resume';
    } else {
        // Remove CSS class to resume animations
        body.classList.remove('animations-paused');
        spinner.classList.remove('paused');
        toggleText.textContent = 'Pause';
    }
    
    console.log('Animations', isAnimationsPaused ? 'paused' : 'resumed');
    incrementCounter();
}

/**
 * Function controlling CARD FLIP ANIMATION
 * Demonstrates 3D CSS transforms controlled by JavaScript
 */
function flipCard() {
    isCardFlipped = !isCardFlipped;
    const flipCard = document.getElementById('flip-card');
    
    if (isCardFlipped) {
        flipCard.classList.add('flipped');
    } else {
        flipCard.classList.remove('flipped');
    }
    
    // Trigger pulse effect on the card
    triggerPulseAnimation('flip-card');
    
    console.log('Card', isCardFlipped ? 'flipped' : 'unflipped');
}

/**
 * Function controlling MODAL ANIMATIONS
 * Demonstrates slide-in/fade-out effects with JavaScript timing
 */
function toggleModal() {
    isModalOpen = !isModalOpen;
    const modalOverlay = document.getElementById('modal-overlay');
    const modalButtonText = document.getElementById('modal-button-text');
    
    if (isModalOpen) {
        modalOverlay.classList.add('show');
        modalButtonText.textContent = 'Close';
        // LOCAL SCOPE - prevent body scrolling
        document.body.style.overflow = 'hidden';
    } else {
        // Hide modal with CSS animation
        modalOverlay.classList.remove('show');
        modalButtonText.textContent = 'Open';
        
        // LOCAL SCOPE - restore body scrolling
        document.body.style.overflow = 'auto';
    }
    
    console.log('Modal', isModalOpen ? 'opened' : 'closed');
    incrementCounter();
}

/**
 * Function that RESETS ALL ANIMATIONS and GLOBAL STATE
*/
function resetAllAnimations() {
    // RESET GLOBAL VARIABLES
    currentThemeIndex = 0;
    animationCounter = 0;
    isAnimationsPaused = false;
    isModalOpen = false;
    isCardFlipped = false;
    
    // LOCAL SCOPE VARIABLES for DOM manipulation
    const body = document.body;
    const flipCard = document.getElementById('flip-card');
    const modalOverlay = document.getElementById('modal-overlay');
    const spinner = document.getElementById('control-spinner');
    
    // Reset all CSS classes
    body.className = ''; // Remove all classes
    body.classList.add('bg-theme-1'); // Add default theme
    
    flipCard.classList.remove('flipped');
    modalOverlay.classList.remove('show');
    spinner.classList.remove('paused');
    body.classList.remove('animations-paused');
    
    // Reset display values
    document.getElementById('animation-counter').textContent = '0';
    document.getElementById('current-theme').textContent = '1';
    document.getElementById('calculated-delay').textContent = '0.6s';
    document.getElementById('toggle-text').textContent = 'Pause';
    document.getElementById('modal-button-text').textContent = 'Open';
    
    // Reset color preview
    document.getElementById('color-preview').style.backgroundColor = '#4ECDC4';
    
    // LOCAL SCOPE - restart animations on shapes
    const animatedShapes = document.querySelectorAll('.animated-shape');
    animatedShapes.forEach((shape, index) => {
        // Remove and re-add animation classes to restart them
        const currentClasses = shape.className;
        shape.className = 'animated-shape'; // Reset to base class
        
        // LOCAL SCOPE - use setTimeout to re-add classes
        setTimeout(() => {
            shape.className = currentClasses; // Restore original classes
        }, 100);
    });
    
    console.log('All animations and state reset to defaults');
}


/* EVENT LISTENERS & INITIALIZATION         */
/**
 * Function that runs when page loads
 * Demonstrates initialization and setup
 */
function initializeApp() {
    console.log('Animation Playground Initialized!');
    console.log('Global variables available:');
    console.log('- globalAnimationSpeed:', globalAnimationSpeed);
    console.log('- globalColorThemes:', globalColorThemes);
    console.log('- currentThemeIndex:', currentThemeIndex);
    
    // LOCAL SCOPE - set initial theme
    document.body.classList.add(globalColorThemes[currentThemeIndex]);
    
    // LOCAL SCOPE - add click listener to modal overlay for closing
    const modalOverlay = document.getElementById('modal-overlay');
    modalOverlay.addEventListener('click', function(event) {
        // LOCAL SCOPE - only close if clicking the overlay, not the content
        if (event.target === modalOverlay) {
            if (isModalOpen) {
                toggleModal();
            }
        }
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeApp);