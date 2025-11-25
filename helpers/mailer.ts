import nodemailer from "nodemailer";
import User from "@/models/userModel";

import bcrypt from "bcrypt";
import { getErrorMessage } from "./getErrorMessage";

type SendEmailArgs = {
  email: string;
  emailType: "VERIFY_EMAIL" | "RESET_PASSWORD" | string;
  userID: string;
};

export const sendEmail = async ({ email, emailType, userID }: SendEmailArgs) => {
 try {
    //create hashedToken
   const hashedToken=await bcrypt.hash(userID.toString(),10)
  if(emailType==="VERIFY_EMAIL"){
     await User.findByIdAndUpdate(userID,
    {
        verifyToken:hashedToken,
        verifyTokenExpiry:Date.now()+3600000
    }
   )
  }else if(emailType==="RESET_PASSWORD"){
     await User.findByIdAndUpdate(userID,
    {
        forgotPasswordToken:hashedToken,
        forgotPasswordTokenExpiry:Date.now()+3600000
    }
   )
  }

  // Looking to send emails in production? Check out our Email API/SMTP product!
const transport = nodemailer.createTransport({
  host: "sandbox.smtp.mailtrap.io",
  port: 2525,
  auth: {
    user: "064c1a60cf6088",
    pass: "3cd1d4d32c1ec1"
  }
});

const mailOptions={
    from:'prathameshchinchole8@gmail.com',
    to:email,
    subject:emailType==="VERIFY_EMAIL"?"Verify your email":"Reset your password",
    html:`<p>Click <a href="${process.env.domain}
    /verify-email?token=${hashedToken}">here</a> to
     ${emailType==="VERIFY_EMAIL"?"verify your email"
        :"reset your password"}
        or copy and paste the link below in your browser.
        <br>
        ${process.env.domain}/verifyemail?token=${hashedToken}</p>`
}
const mailResponse=await transport.sendMail(mailOptions);
return mailResponse;
 } catch (error) {
    console.log(getErrorMessage(error))
 }
}