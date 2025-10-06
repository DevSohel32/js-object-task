let myObjects = {
    name: 'John Doe',
    age: 25,
    city: 'Example City',
    isStudent: true
};
for (const myObject in myObjects) {
    const key = myObject;
    const value = myObjects[myObject];
    const type = typeof (value);
    console.log(`key : ${key} | type : ${type}`)

}