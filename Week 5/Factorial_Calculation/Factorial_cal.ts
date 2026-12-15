
function factorial(n: number): number {
    if (n < 0) {
        throw new Error("Negative numbers are not allowed");
    }
    let result: number = 1;
    for (let i = 2; i <= n; i++) {
        result = result * i;
    }

    return result;
}
console.log(factorial(2));
console.log(factorial(6));
console.log(factorial(9));
try {
    console.log(factorial(-2));
} catch (error) {
    console.log("Error: Negative numbers are not allowed");
}
