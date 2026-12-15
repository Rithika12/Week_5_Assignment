function fibonacci(n:number):number{
    let first:number=0
    let second:number=1
     for (let i = 0; i < n; i++) {
        let next: number = first + second;

        first = second;
        second = next;
    }
   return first;

}
console.log(fibonacci(2));
console.log(fibonacci(3));
console.log(fibonacci(5));
