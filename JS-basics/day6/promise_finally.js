let promise = new Promise((resolve, reject) => {
    reject("Order failed");
});

promise
    .catch((error) => {
        console.log(error);
    })
    .finally(() => {
        console.log("Process ended");
    });