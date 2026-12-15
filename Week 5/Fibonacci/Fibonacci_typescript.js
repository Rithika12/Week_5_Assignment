function fibonacci(n) {
    var first = 0;
    var second = 1;
    for (var i = 0; i < n; i++) {
        var next = first + second;
        first = second;
        second = next;
    }
    return first;
}
console.log(fibonacci(2));
console.log(fibonacci(3));
console.log(fibonacci(5));
