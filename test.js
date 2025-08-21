const greet = require('./app.js');

if (greet() === "Vanakam da mapula DevOpsla irunthu!") {
    console.log("pass pantada parama!");
    process.exit(0);
}
else {
    console.log("failana tharkuri payala!");
    process.exit(1);
}