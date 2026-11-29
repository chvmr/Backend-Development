let promise = new Promise((resolve, reject) => {
    resolve("Login successful");
});

promise.then((result) => {
    console.log(result);
});