import prompt from "prompt";
import promptSchemaMain from "./prompts-schema/prompt-main.js"
import createQrCode from "./services/qrcode/create.js";
import createPassword from "./services/password/create.js";


async function main() {
    prompt.get(promptSchemaMain, async (err,choose) => {
        if(choose.select == 1) {
            await createQrCode();
        } else {
            await createPassword();
        }
    });
}

main();
