
require('dotenv').config();

const { ImapFlow } = require('imapflow');

async function testConnection() {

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
        console.log('Connecting to Gmail...');

        await client.connect();

        console.log('Gmail connection successful!');

        await client.logout();

        console.log('Connection closed successfully.');

    } catch (error) {
        console.error('Connection failed:', error.message);
        process.exitCode = 1;
    }
}

testConnection();
