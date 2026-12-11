async function permittedPassword() {
    let permitted = [];

    if(process.env.LOWERCASE_LETTERS === "true") {
        permitted.push(... "ABCDEFGHIJKLMNOPQRSTUVWXYZ");
    }

    if(process.env.UPPERCASE_LETTERS === "true") {
        permitted.push(... "abcdefghijklmnopqrstuvwxyz");
    }

    if(process.env.NUMBERS === "true") {
        permitted.push(... "0123456789");
    }

    if(process.env.SPECIAL_CHARACTERS === "true") {
        permitted.push(... "0!@#$%&*()-=[]{}?.,\/;_");
    }

    return permitted;
}

export default permittedPassword;