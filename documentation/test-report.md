# QA Test Execution Report

# 1. Test Summary

Attribute & Details

i. Application - The Authorized Partner 
ii. Module - Signup and Registration 
iii. Test Date - December 19, 2026 
iv. Framework - Playwright 
v. Browser - Chromium 
vi. Operating System - Windows 
vii. Testing Approach - Automation and exploratory testing 

# 2. Automated Execution Results

Test Scenario & Result 

i. Website navigation - Pass 
ii. Terms and conditions acceptance - Pass 
iii. Account information entry - Pass 
iv. Email verification  Pass 
v. Agency details - Pass 
vi. Professional experience - Pass 
vii. Country and institution preferences - Pass 
viii. Business document uploads - Pass 
ix. Final registration submission - Pass 
x. Profile URL validation - Pass 

# 3. Execution Statistics

Metric & Result 

i. Live end-to-end tests executed - 1 
ii. Passed - 1 
iii. Failed - 0
iv. Execution duration - 47.0 seconds 
v. Execution mode - Headed Chromium 
vi. Manual intervention - Email OTP verification 

The execution duration includes manual verification and investigation of intermittent OTP errors.

# 4. Additional Test Coverage

ID, Scenario, Result & Method

|| TC-002 || Duplicate email registration  || Pass || Exploratory ||
|| TC-003 || Duplicate mobile registration || Pass || Exploratory ||
|| TC-004 || Valid simulated OTP           || Pass || Automated local test ||
|| TC-005 || Invalid simulated OTP         || Pass || Automated local test ||

# 5. Defect Observations

i. OTP verification intermittently returned an expiration error during manual entry.
ii. Copy-pasting a newly received OTP subsequently resulted in successful verification.
iii. A resent verification email displayed an empty recipient name.

# 6. Conclusion

The signup workflow successfully completed across all four registration stages, including document uploads and final profile URL verification.

The current implementation requires manual email verification. Therefore, fully unattended execution has not yet been demonstrated.