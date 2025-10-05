

// const express = require('express');
// const cors = require('cors');
// const bodyParser = require('body-parser');
// require('dotenv').config();
// const twilio = require('twilio');

import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import 'dotenv/config';
import twilio from 'twilio';
// import { sendOtp } from '../config/otp.js'; // Import the sendOtp function
import sgMail from '@sendgrid/mail'; // Import SendGrid for email sending
// const sgMail = require('@sendgrid/mail');
sgMail.setApiKey(process.env.SENDGRID_API_KEY);



const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);

export default async function sendOtp(x, recipient) {

  try {
    console.log("Sending OTP to:", recipient);
   let message = `message Thanks for believing in us, ${x} is your OTP for verification. Welcome to the codeDEV we believe your experience with our application will be good.`;
    
    // Send Email
  await sgMail.send({
  to: recipient, // dynamic recipient
  from: process.env.FROM_EMAIL, // now verified
  subject: 'OTP form codeDEV',
  text: `   Thanks for beliving in us, ${x} is your OTP for verification. 
            Welcome to the codeDEV we belive your experience with our application will good `,
            
  html: `<strong>${message}</strong>`,
});

    console.log('Email sent successfully');
    return true;
  } catch (error) {
    console.error('❌ Notification Error:', error.response?.body || error.message || error);
    return false;
  }
};