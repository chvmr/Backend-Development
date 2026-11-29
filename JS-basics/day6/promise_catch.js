let promise = new Promise((resolve, reject) => {
    reject("Payment failed");
});

promise.catch((error) => {
    console.log(error);
});