let stack = [];

function push() {
    const inputValue = document.getElementById('inputValue').value;
    if (inputValue) {
        stack.push(inputValue);
        displayStack();
        document.getElementById('inputValue').value = '';
    }
}

function pop() {
    if (stack.length > 0) {
        stack.pop();
        displayStack();
    }
}

function reset() {
    stack = [];
    displayStack();
}

function displayStack() {
    const stackContainer = document.getElementById('stack');
    stackContainer.innerHTML = '';
    stack.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'stack-item';
        div.textContent = item;
        stackContainer.appendChild(div);

        // Show animation
        setTimeout(() => {
            div.classList.add('show');
        }, index * 100);
    });
}

// Add pop animation
function popAnimation() {
    const stackContainer = document.getElementById('stack');
    const stackItems = stackContainer.getElementsByClassName('stack-item');
    if (stackItems.length > 0) {
        const lastItem = stackItems[stackItems.length - 1];
        lastItem.classList.add('pop');
        setTimeout(() => {
            lastItem.remove();
        }, 300);
    }
}

// Update pop function to include animation
function pop() {
    if (stack.length > 0) {
        stack.pop();
        popAnimation();
    }
}
