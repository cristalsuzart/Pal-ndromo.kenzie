function isPalindrome(str){
    let clean = str.toLowerCase().split(' ').join('');

    let start = 0;
    let end = clean.length - 1;

    while (start < end) {
        if (clean[start] !== clean[end]) {
            return false;
        }
        start++;
        end--;
    }

    return true;
}

function arrayMaxMin(arr){
    let min = 0;
    let max = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
        if (min === 0 || arr[i] < min) {
            min = arr[i];
        }
    }

    return [min, max];
}