  
/* 
1.Create a TypeScript program to handle different payment methods using a Union Type.
- Create a function that accepts only specific payment methods.

- Create a type alias called PaymentMethod that allows only "UPI", "CreditCard", or "PayPal".

- Write a function makePayment that takes a parameter of type PaymentMethod and prints which payment
  method is chosen.

- Call the function with "UPI" and "CreditCard" as arguments.. */
//upi,bank transfer,digital wallet

type PaymentMethod = 'UPI' | 'Creditcard' | 'Digital wallet';

function makePayment(payment: PaymentMethod) {
    switch (payment) {
        case 'UPI':
            console.log("UPI payment selected");
            break;

        case 'Creditcard':
            console.log("Creditcard payment selected");
            break;

        case 'Digital wallet':
            console.log("Digital wallet payment selected");
            break;
    }
}

makePayment('UPI');
makePayment('Creditcard');

