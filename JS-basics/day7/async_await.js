function getAge() {
    return new Promise((resolve, reject) => {
        resolve(20);
    });
}

async function displayAge() {
    let age = await getAge();
    console.log("Age:", age);
}

displayAge();