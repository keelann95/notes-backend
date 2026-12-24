import crypto from "node:crypto";

//crypto.randomUUID === user id, order id, session id

const randomID = crypto.randomUUID();
console.log(randomID);

//crypto.randomBytes === password reset tokens, email verification, session secret,api keys
const resetToken = crypto.randomBytes(16).toString("hex");
console.log(`your reset token is ${resetToken}`);

//crypto.createHash === converts data to fixed length string

const text = "hello steve";
const hash = crypto.createHash("sha256").update(text).digest("hex");
console.log(hash);

//crypto.createHmac
const secretKey = "my-secret-key";
const message = "user_id=1";
const signature = crypto
  .createHmac("sha256", secretKey)
  .update(message)
  .digest("hex");
console.log(signature);

const verifySignature = crypto
  .createHmac("sha256", secretKey)
  .update(message)
  .digest("hex");

  if(signature === verifySignature){
    console.log("the signatures are matching", signature," ",verifySignature);
    
  }else console.error('error', message);
  ;
  
