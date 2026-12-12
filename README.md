# Authorized Partner – Signup Automation

# Project Overview

This project tests the multi-stage registration process of The Authorized Partner (TAP) platform using Playwright and JavaScript.

*Application:* https://authorized-partner.vercel.app/

# Test Scope

i. Terms and conditions acceptance
ii. Account registration
iii. Email verification
iv. Agency details
v. Professional experience
vi. Verification and preferences
vii. Business document uploads
viii. Final registration submission
ix. Profile URL validation

# Technology Stack

Technology & Their Versions 

i. Operating System - Windows 
ii. Node.js - v26.15.0 
iii.  npm - 11.21.3 
iv. Git - 2.45.2 
v. Language - JavaScript 
vi. Automation Framework - Playwright 
vii. Browser - Chromium 
viii. dotenv - 18.0.10 
ix. imapflow - 2.12.2 
x. mailparser - 3.15.4 
xi. Playwright - 1.65.2


# Installation

Install the project dependencies:

npm ci
npx playwright install chromium

Create a `.env` file using `.env.example` as a reference. Configure authorized test credentials.

# Test Execution

npx playwright test signup-cleaned.spec.js --project=chromium --headed --workers=1

The current implementation pauses at email verification. Enter the fresh verification code, complete verification and resume execution using Playwright Inspector.

# Test Report

npx playwright show-report

# Test Data

Fictional agency and professional information is used for registration testing. Account credentials are stored separately in environment variables.

Upload fixtures are located in the `test-data` directory.

Each registration attempt requires an available email address and mobile number.

# Additional QA Coverage

i. Duplicate email validation
ii. Duplicate mobile number validation
iii. Exploratory testing of OTP input behaviour
iv. Positive and negative simulated OTP tests

# Execution Results

The live signup test passed with manual email verification. All subsequent registration stages, document uploads and final profile URL validation completed automatically.

# Known Limitations

i. Unattended OTP verification is not yet implemented.
ii. Registration requires unique account information.
iii. Intermittent OTP verification errors were observed during testing.

# Security Practices

i. Credentials are managed using environment variables.
ii. Private configuration files are excluded from Git.
iii. Gmail authentication credentials are not published.
iv. Raw recordings and potentially sensitive test evidence are excluded from the public repository.

## Demonstration and Test Evidence

- [Demonstration Video](documentation/demo-video.webm)
- [Test Execution Report](documentation/test-report.md)
- [Exploratory Bug Report](documentation/bug-report.md)

Latest execution result: 1 passed (1.0 minute).