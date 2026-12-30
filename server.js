// incoming data from 3 diff users
const request1 = { userId : "nikhil_01", message : "      explain mern stack            "};
const request2 = { userId : "user_02", message : "    "}; // edge case : only space
const request3 = { userId : "user_03"}; // edge case : no msg
const request5 = {message: "hi"};
const request6 = {userId : "user_05", message : "a".repeat(205)}


// backend guard funcn before calling api
function prepareAIPrompt(payload) {
    // check for payload
    if (!payload) {
        return { success : false, error : "no payload detected"};
    } 
    
    // check for userId
    if ( typeof payload.userId !== "string" || payload.userId.trim().length <= 0 ) {
        return { success : false, error : "unauthorized: valid userId is required,"};
    }

    // check for message
    if (typeof payload.message !== "string") {
        return { success : false, error : "invalid request : message must be text."};
    }



    // remove accidental spaces from start and end
    const cleanText = payload.message.trim();

    // catch users which just pressed spacebar or too long
    if (cleanText.length == 0 || cleanText.length > 200) {
        return { success : false, error : "message can't be empty or too long."};
    }

    // if safe, return clean data ready for ai
    return {
        success : true,
        promptForAI : cleanText,
        charCount : cleanText.length
    };

}
// test all 6 cases

console.log("test 1:", prepareAIPrompt(request1));
console.log("test 2:", prepareAIPrompt(request2));
console.log("test 3:", prepareAIPrompt(request3));
console.log("test 4:", prepareAIPrompt());
console.log("test 5:", prepareAIPrompt(request5));
console.log("test 6:", prepareAIPrompt(request6));


// keep-in mind :
// 1. do not combine empty or too long error
// 2. use === instead of ==