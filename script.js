// Get input elements
const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const resultContainer = document.getElementById('resultContainer');
const resultElement = document.getElementById('result');
const precisionInfoElement = document.getElementById('precisionInfo');

// Add input event listeners for real-time validation
num1Input.addEventListener('input', clearMessages);
num2Input.addEventListener('input', clearMessages);

function clearMessages() {
    // Reset to default state
    resultElement.textContent = '0';
    resultElement.classList.add('zero-result');
    resultElement.classList.remove('error-result');
    precisionInfoElement.style.display = 'none';
}

function calculate(operation) {
    const num1 = parseFloat(num1Input.value);
    const num2 = parseFloat(num2Input.value);

    // Validate inputs
    if (num1Input.value.trim() === '' || num2Input.value.trim() === '') {
        showError('input tidak valid. harap masukan angka yang benar');
        return;
    }

    if (isNaN(num1) || isNaN(num2)) {
        showError('input tidak valid. harap masukan angka yang benar');
        return;
    }

    let result;
    let operationSymbol;
    let isDivision = false;

    switch(operation) {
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
            isDivision = true;
            if (num2 === 0) {
                showError('Tidak bisa membagi dengan nol!');
                return;
            }
            
            // Handle division with higher precision
            result = num1 / num2;
            operationSymbol = '÷';
            break;
    }

    // Format result with appropriate precision
    let formattedResult;
    
    if (isDivision) {
        // For division, we want to show more precise results
        if (Number.isInteger(result)) {
            formattedResult = result.toString();
        } else if (result.toString().length > 12) {
            // For very long numbers, use scientific notation or limit decimal places
            if (Math.abs(result) > 1e10 || Math.abs(result) < 1e-10) {
                formattedResult = result.toExponential(8);
                precisionInfoElement.textContent = "Hasil dalam notasi ilmiah untuk akurasi";
                precisionInfoElement.style.display = 'block';
            } else {
                // For regular decimal numbers, show up to 10 decimal places
                formattedResult = parseFloat(result.toFixed(10)).toString();
                // Remove trailing zeros
                if (formattedResult.includes('.')) {
                    formattedResult = formattedResult.replace(/\.?0+$/, "");
                }
            }
        } else {
            // For reasonable length numbers, show as is
            formattedResult = result.toString();
        }
    } else {
        // For other operations, use simpler formatting
        formattedResult = Number.isInteger(result) ? result.toString() : parseFloat(result.toFixed(2)).toString();
        // Remove trailing zeros for non-division operations
        if (formattedResult.includes('.')) {
            formattedResult = formattedResult.replace(/\.?0+$/, "");
        }
    }
    
    // Display result
    resultElement.textContent = formattedResult;
    
    // Change color based on result value
    if (parseFloat(formattedResult) == 0) {
        resultElement.classList.add('zero-result');
    } else {
        resultElement.classList.remove('zero-result');
    }
    
    // Remove error class if present
    resultElement.classList.remove('error-result');

    // Add animation
    resultContainer.classList.remove('result-animation');
    void resultContainer.offsetWidth; // Trigger reflow
    resultContainer.classList.add('result-animation');
}

function showError(message) {
    // Display error message in result area
    resultElement.textContent = message;
    resultElement.classList.remove('zero-result');
    resultElement.classList.add('error-result');
    precisionInfoElement.style.display = 'none';
    
    // Add animation
    resultContainer.classList.remove('result-animation');
    void resultContainer.offsetWidth; // Trigger reflow
    resultContainer.classList.add('result-animation');
}