# Exploratory Testing – Defect Report

# BUG-001: Inconsistent OTP Verification Behaviour

Attribute & Details

i. Module || Signup- Email Verification 
ii. Proposed Severity || High 
iii. Proposed Priority || High 
iv. Environment || Windows, Chromium 
v. Status || Open - further investigation required 
vi. Reproducibility || Intermittent 

# Description

During registration testing, manually entering a received OTP resulted in an expiration error. Subsequently, copying and pasting a newly received OTP allowed verification to succeed.

# Steps to Investigate

1. Navigate to the signup page.
2. Complete valid account information.
3. Request a verification code.
4. Enter the received code manually.
5. Click Verify Code.
6. Observe the verification response.
7. Request a fresh verification code.
8. Copy and paste the received code.
9. Compare the verification outcome and elapsed time.

# Expected Result

A valid and unexpired OTP should be accepted regardless of whether it is entered manually or pasted.

# Observed Result

Manual entry produced an OTP expiration error. A later copy-paste attempt succeeded.

# Business Impact

Inconsistent verification behaviour may prevent legitimate users from completing registration and increase signup abandonment.

# Recommended Investigation

- Compare manual typing and paste input event handling.
- Validate server-side expiration calculations.
- Inspect verification request handling.
- Confirm that error messages accurately represent the underlying failure.

# Limitation

The underlying root cause has not been confirmed. Controlled reproduction is required before concluding that the input method causes the failure.

---

# BUG-002: Missing Recipient Name in Resent OTP Email

Attribute & Details 

i. Module - Email Notifications 
ii. Proposed Severity - Low 
iii. Proposed Priority - Low 
iv. Status - Observed 

# Expected Result

The verification email should display the recipient's name consistently.

# Observed Result

A resent verification email displayed an empty greeting instead of the recipient's name.

# Recommended Action

Review the email template and recipient-name parameter used by the resend verification process.