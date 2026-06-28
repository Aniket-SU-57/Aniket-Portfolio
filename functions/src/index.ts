import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

// Load local environment variables for emulator and local development
dotenv.config();

admin.initializeApp();
const db = admin.firestore();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

import { firestore as v1firestore } from 'firebase-functions/v1';

export const notifyNewContact = v1firestore
  .document('contacts/{contactId}')
  .onCreate(async (snapshot: any) => {
    const data = snapshot.data();
    if (!data) return null;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: 'New Portfolio Contact Request',
      text: `Name: ${data.name}\nEmail: ${data.email}\nMessage: ${data.message}\nTime: ${data.createdAt?.toDate ? data.createdAt.toDate() : data.createdAt}`,
    };

    await transporter.sendMail(mailOptions);
    await db.collection('contacts').doc(snapshot.id).update({ notificationSent: true });
    return null;
  });
