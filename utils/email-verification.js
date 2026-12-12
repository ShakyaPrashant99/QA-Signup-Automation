
require('dotenv').config();

const { ImapFlow } = require('imapflow');

async function checkVerificationEmail() {

    const client = new ImapFlow({
        host: 'imap.gmail.com',
        port: 993,
        secure: true,
        auth: {
            user: process.env.GMAIL_USER,
            pass: process.env.GMAIL_APP_PASSWORD
        },
        logger: false
    });

    try {
        await client.connect();

        console.log('Connected to Gmail.');

        const lock = await client.getMailboxLock('INBOX');

        try {
            const messages = await client.search({
                from: process.env.OTP_SENDER,
                subject: process.env.OTP_SUBJECT
            });

            console.log('Matching emails:', messages.length);

            if (messages.length > 0) {
                console.log('Verification email found.');
            } else {
                console.log('No matching email found.');
            }

        } finally {
            lock.release();
        }

    } catch (error) {
        console.error('Error:', error.message);
        process.exitCode = 1;
    } finally {
        if (client.usable) {
            await client.logout();
        }
    }
}

checkVerificationEmail();
