
/* Debouncing:
is a technique that delays the execution of a function
until the user stops performing an action for a specified amount of time.

Autocomplete: Show suggestions after the user pauses typing
*/
function debounce(callback, delay) {
    let timer;

    return function(...args) {
        clearTimeout(timer);

        timer = setTimeout(() => {
            callback(...args);
        }, delay);
    };
}

const search = debounce((value) => {
    console.log("Searching:", value);
}, 500);

search("JavaScript");

