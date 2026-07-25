# 04 — Screen Flow

> Complete user journey flows for all major paths in the Midan application.

---

## 1. Onboarding & Authentication Flows

### 1.1 New User Registration Flow

```
Splash Screen
    │
    ▼
Onboarding 1 (Economy in Your Hands)
    │ (Next)
    ▼
Onboarding 2 (Build Your Network)
    │ (Next)
    ▼
Onboarding 3 (Invest Smarter)
    │ (Get Started)
    ▼
Language Select
    │ (Continue)
    ▼
Welcome Screen
    │ (Create Account)
    ▼
Register Screen
    │ (Fill form: name, email, password)
    ▼
Email Verification → Email Verified Screen
    │ (Continue)
    ▼
OTP Verification (4-digit code)
    │ (Verify)
    ▼
Profile Setup (Step 1: avatar, name, title, company, city)
    │ (Continue)
    ▼
Interests Selection (Step 2: pick 2+ topics)
    │ (Finish Setup)
    ▼
Account Created Screen
    │ (Explore Platform)
    ▼
Permissions Request (Location, Notifications, Camera, Data)
    │ (Allow all)
    ▼
Biometric Setup (optional)
    │ (Enable Now / Maybe Later)
    ▼
Home Feed ✅
```

**Branches:**
- Skip onboarding → Language Select
- Existing user → Login (from Welcome)
- Forgot password → Forgot Password → Reset Password → New Password → Biometric Setup

### 1.2 Login Flow

```
Welcome Screen
    │ (Sign In)
    ▼
Login Screen
    │ (Enter email + password)
    ├──→ Forgot Password (if clicked)
    │        │ (Send Code)
    │        ▼
    │    Reset Password
    │        │ (Verify OTP)
    │        ▼
    │    New Password
    │        │ (Update)
    │        ▼
    │    Biometric Setup → Home
    │
    ├──→ Google / Apple Sign In (social)
    │        │ (OAuth flow)
    │        ▼
    │    Home Feed ✅
    │
    └──→ Sign In (with credentials)
            │
            ▼
        Biometric Setup (if first time)
            │
            ▼
        Home Feed ✅
```

### 1.3 Returning User Flow

```
App Launch
    │
    ▼
Splash Screen (2s)
    │ (check auth token)
    ├──→ No token → Welcome Screen
    ├──→ Expired token → Login Screen
    └──→ Valid token → Biometric Prompt
                            │
                            ▼
                        Home Feed ✅
```

---

## 2. Home Feed Flow

### 2.1 Browse Feed

```
Home Feed
    │
    ├──→ Tap story → Story Viewer (full screen)
    │
    ├──→ Tap category chip → Filtered Feed
    │        ├── All (default)
    │        ├── News → News Feed
    │        ├── Jobs → Jobs Feed
    │        ├── Experts → Experts List
    │        ├── Investment → Investment List
    │        ├── Training → Training Courses
    │        ├── Events → Events List
    │        ├── Companies → Companies List
    │        ├── Market → Economic Dashboard
    │        └── Calendar → Economic Calendar
    │
    ├──→ Tap market snapshot → Economic Dashboard
    │
    ├──→ Tap feed card → Post Detail
    │        ├──→ Like → (toggle)
    │        ├──→ Comment → Comment input
    │        ├──→ Share → Share Sheet
    │        └──→ Save → (toggle saved)
    │
    ├──→ Tap job card → Job Details
    │
    ├──→ Tap article card → Article Detail
    │
    └──→ Pull to refresh → Loading Skeleton → Updated Feed
```

### 2.2 Create Post Flow

```
Home Feed
    │ (Tap FAB + button)
    ▼
Create Post Screen
    │
    ├──→ Select Post Type (8 types):
    │        ├── Economic News
    │        ├── Job
    │        ├── Research
    │        ├── Investment Opportunity
    │        ├── Article
    │        ├── Question
    │        ├── Poll
    │        └── Training Course
    │
    ├──→ Write text content
    │
    ├──→ Attach media:
    │        ├── Photo/Video (gallery)
    │        ├── PDF document
    │        ├── Chart (data viz)
    │        ├── Location
    │        ├── Tags (#hashtag)
    │        └── Schedule post
    │
    ├──→ Select category & tags
    │
    ├──→ Choose privacy (Public / Followers / Private)
    │
    └──→ Post (publish)
            │
            ▼
        Post Published Screen ✅
            │
            ├──→ Go to Home
            └──→ New Post (create another)
```

---

## 3. Search & Discovery Flow

### 3.1 Search Flow

```
Home Feed
    │ (Tap search icon)
    ▼
Search Screen
    │
    ├──→ Type query → Live results
    │
    ├──→ Tap trending tag → Tag Feed
    │
    ├──→ Tap recent search → Results
    │
    ├──→ Filter by tab:
    │        ├── All → Mixed results
    │        ├── People → User results
    │        ├── Companies → Company results
    │        ├── Jobs → Job results
    │        └── News → News results
    │
    ├──→ Tap person → User Profile
    ├──→ Tap company → Company Profile
    ├──→ Tap job → Job Details
    └──→ Tap news → News Article
```

### 3.2 Explore Flow

```
Home Feed
    │ (Tap Explore tab)
    ▼
Explore Screen
    │
    ├──→ Economic Dashboard → Market data
    ├──→ Trending → Trending topics
    ├──→ Experts → Experts list
    ├──→ Companies → Companies list
    ├──→ Investment → Investment opportunities
    ├──→ Training → Training courses
    ├──→ Events → Events list
    └──→ Economic Calendar → Upcoming events
```

---

## 4. Job Application Flow

### 4.1 Find & Apply

```
Jobs Feed (or Search)
    │ (Tap job card)
    ▼
Job Details Screen
    │ (Review: salary, location, skills, description)
    ├──→ Bookmark (save for later → Saved Jobs)
    ├──→ Share → Share Sheet
    └──→ Apply Now
            │
            ▼
        Apply to Job (4-step wizard)
            │
            Step 1: CV Upload
                ├──→ Upload existing CV
                └──→ Build new → Resume Builder
            │
            Step 2: Personal Info
                ├──→ Pre-filled from profile
                └──→ Edit if needed
            │
            Step 3: Screening Questions
                ├──→ Q1: Years of experience (radio)
                ├──→ Q2: CFA certification (radio)
                └──→ Q3: Additional questions
            │
            Step 4: Review & Submit
                └──→ Submit Application
                        │
                        ▼
                Application Submitted Screen ✅
                        │
                        ├──→ View My Applications
                        └──→ Continue Browsing Jobs
```

### 4.2 Application Tracking

```
Profile → My Applications
    │
    ├──→ Filter by status:
    │        ├── All
    │        ├── Under Review
    │        ├── Interview
    │        └── Offer / Rejected
    │
    └──→ Tap application → Application Details
            ├──→ View application status
            ├──→ View job details
            ├──→ Withdraw application
            └──→ Message employer
```

---

## 5. Expert Consultation Flow

### 5.1 Book Consultation

```
Experts List
    │ (Tap expert card)
    ▼
Expert Profile
    │ (Review: rating, reviews, specialties)
    ├──→ Follow expert
    ├──→ Message expert → Chat
    └──→ Book Session
            │
            ▼
        Book Consultation Screen
            │
            Step 1: Select Date (calendar)
            │
            Step 2: Select Time (available slots)
            │
            Step 3: Session Type
                ├──→ Video Call (60 min - $120)
                ├──→ Voice Call (45 min - $90)
                └──→ Text Chat (30 min - $60)
            │
            Step 4: Topic description
            │
            Step 5: Payment summary
                └──→ Pay & Confirm
                        │
                        ▼
                Booking Confirmed ✅
                        │
                        ▼
                Upcoming Consultations
```

### 5.2 Join Consultation

```
Upcoming Consultations (or Notification)
    │ (Tap "Join" 10 min before)
    ▼
Pre-call Check (camera, mic test)
    │
    ▼
Video Call Screen (or Voice Call)
    │
    ├──→ Mute / Unmute
    ├──→ Camera on/off
    ├──→ Chat (side panel)
    └──→ End Call
            │
            ▼
        Call Summary Screen
            │
            ├──→ Leave Review → Leave Review Screen
            └──→ View Notes → Consultation Detail
```

---

## 6. Messaging Flow

### 6.1 Start New Conversation

```
Messages List
    │ (Tap + button)
    ▼
New Message Screen
    │ (Search for person)
    ├──→ Tap person → Chat Detail
    └──→ Create Group → Select multiple → Group Info → Chat
```

### 6.2 Chat Flow

```
Chat Detail
    │
    ├──→ Type message → Send
    ├──→ Attach photo → Gallery
    ├──→ Attach file → File picker
    ├──→ Voice message → Hold to record
    ├──→ Tap voice message → Play
    ├──→ Tap video call icon → Video Call Screen
    ├──→ Tap voice call icon → Voice Call Screen
    ├──→ Tap group name → Group Info
    │        ├──→ View members
    │        ├──→ Add members
    │        ├──→ Pinned messages
    │        ├──→ Media & files
    │        └──→ Leave group
    └──→ Long press message → React / Reply / Forward / Delete
```

---

## 7. Profile Management Flow

### 7.1 View & Edit Profile

```
Profile Tab
    │
    ▼
Profile Screen
    │
    ├──→ Edit Profile → Edit Profile Screen
    │        ├──→ Change avatar
    │        ├──→ Edit name, title, company, bio
    │        ├──→ Manage skills (add/remove)
    │        └──→ Save
    │
    ├──→ View Followers → Followers List
    ├──→ View Following → Following List
    ├──→ My Posts → My Posts List
    ├──→ My Articles → My Articles List
    ├──→ Saved Posts → Saved List
    ├──→ Activity Log → Activity History
    ├──→ Endorsements → Skills endorsements
    ├──→ Recommendations → Given/Received
    ├──→ Profile Views → Analytics
    ├──→ Analytics → Detailed stats
    └──→ Settings → Settings Home
```

### 7.2 Verification Flow

```
Profile → Settings → Verification Request
    │
    ▼
Verification Request Screen
    │
    ├──→ View requirements
    ├──→ Select account type (Personal / Business / Expert)
    ├──→ Upload ID document
    └──→ Submit Request
            │
            ▼
        Verification Status Screen (Under Review)
            │ (3-5 business days)
            ▼
        Notification: Approved ✅ / Rejected
            │
            ▼
        Profile shows verified badge
```

---

## 8. Economic Dashboard Flow

### 8.1 Browse Market Data

```
Economic Dashboard
    │
    ├──→ ISX Index card → Stock Market
    │        └──→ Tap stock → Stock Detail
    │
    ├──→ Currency rates → Currency Detail
    │        ├──→ Quick convert
    │        └──→ Full converter → Currency Converter
    │
    ├──→ Commodities
    │        ├──→ Gold → Gold Prices
    │        ├──→ Oil → Oil Prices
    │        └──→ Crypto → Crypto Prices
    │
    ├──→ Economic Calendar → Calendar
    │        └──→ Tap event → Event details
    │
    └──→ Inflation data → Inflation Calculator
```

### 8.2 Investment Flow

```
Investment List
    │ (Tap opportunity)
    ▼
Investment Detail
    │ (Review: budget, ROI, duration, requirements)
    ├──→ Save / Share
    └──→ Invest Now
            │
            ▼
        Investment Confirmation
            ├──→ Choose amount
            ├──→ Payment method
            └──→ Confirm
                    │
                    ▼
            Portfolio Updated ✅
                    │
                    ▼
            My Portfolio
```

---

## 9. Wallet & Payments Flow

### 9.1 Wallet Management

```
Wallet Screen
    │
    ├──→ Add Funds
    │        ├──→ Enter amount
    │        ├──→ Select payment method
    │        └──→ Confirm → Wallet updated
    │
    ├──→ Withdraw
    │        ├──→ Enter amount
    │        ├──→ Select withdrawal method
    │        └──→ Confirm → Processing (2-3 days)
    │
    ├──→ Transaction history
    │        └──→ Tap transaction → Transaction Detail
    │
    └──→ Subscription (Midan Pro)
            ├──→ View plans
            ├──→ Subscribe → Payment
            └──→ Pro features unlocked
```

---

## 10. Settings Flow

### 10.1 Settings Navigation

```
Settings Home
    │
    ├──→ Account
    │        ├──→ Personal Info → Edit Profile
    │        ├──→ Security & Password → Security Settings
    │        ├──→ Notifications → Notification Settings
    │        ├──→ Privacy → Privacy Settings
    │        └──→ Blocked Users → Blocked Users List
    │
    ├──→ Preferences
    │        ├──→ Language → Language Settings
    │        ├──→ Appearance → Theme Settings
    │        └──→ Time Zone
    │
    ├──→ Support
    │        ├──→ Help Center → FAQ / Articles
    │        ├──→ Contact Support → Support form
    │        └──→ About Midan → App info
    │
    └──→ Logout
```

### 10.2 Privacy & Security Flow

```
Privacy Settings
    │
    ├──→ Profile visibility (Everyone / Followers / Private)
    ├──→ Who can follow / message you
    ├──→ Show activity status (toggle)
    ├──→ Show in search (toggle)
    ├──→ Download my data
    └──→ Delete Account
            │
            ▼
        Account Deletion Warning
            │
            ├──→ Deactivate (temporary)
            └──→ Delete (permanent)
                    │ (confirm)
                    ▼
                Login Screen
```

---

## 11. Event Registration Flow

```
Events List
    │ (Tap event)
    ▼
Event Detail
    │ (Review: date, location, speakers, agenda)
    ├──→ Add to calendar
    ├──→ Share
    └──→ Register Now
            │
            ▼
        Registration Confirmation
            │
            ▼
        Event Registered ✅
            │
            ▼
        My Events (upcoming)
            │
            ├──→ View ticket (QR code)
            └──→ Add to calendar
```

---

## 12. Course Enrollment Flow

```
Training Courses
    │ (Tap course)
    ▼
Course Detail
    │ (Review: instructor, curriculum, outcomes)
    ├──→ Preview lesson
    └──→ Enroll Now
            │
            ▼
        Payment (if paid)
            │
            ▼
        My Courses → Start Learning
            │
            ▼
        Lesson Player (video)
            │
            ├──→ Next lesson
            ├──→ Take quiz → Quiz Screen
            └──→ Complete course → Certificate ✅
```

---

## Flow Summary

| Flow | Screens | Steps | Estimated Time |
|------|---------|-------|----------------|
| Registration | 10 | 8 | 3-5 min |
| Login | 3-5 | 2-4 | 30 sec |
| Create Post | 2 | 5 | 1-3 min |
| Job Application | 4 | 6 | 5-10 min |
| Book Consultation | 4 | 5 | 2-3 min |
| Send Message | 2 | 2 | 30 sec |
| Edit Profile | 2 | 4 | 2-3 min |
| Investment | 3 | 4 | 3-5 min |
| Wallet Add Funds | 2 | 3 | 1 min |
| Event Registration | 3 | 3 | 1-2 min |
| Course Enrollment | 4 | 6 | 5+ min |

---

*All flows tested in Live Prototype · Last updated: July 2026*
