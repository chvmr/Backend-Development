let promise = Promise.resolve(5);

promise
    .then((num) => {
        return num + 3;
    })
    .then((num) => {
        return num * 2;
    })
    .then((num) => {
        console.log(num);
    });