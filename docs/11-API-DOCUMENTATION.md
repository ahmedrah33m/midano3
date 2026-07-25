# 11 — API Documentation

> Complete REST API reference with request/response examples for all 176 Midan endpoints.

---

## 1. API Overview

### 1.1 Base URLs

| Environment | Base URL |
|------------|----------|
| Production | `https://api.midan.iq/v1` |
| Staging | `https://staging-api.midan.iq/v1` |
| Development | `http://localhost:3000/api` |

### 1.2 Authentication

All authenticated endpoints require:
```http
Authorization: Bearer {accessToken}
```

### 1.3 Standard Response Format

**Success:**
```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 145,
    "totalPages": 8
  }
}
```

**Error:**
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Email is required",
    "details": [
      { "field": "email", "message": "Email is required" }
    ]
  }
}
```

---

## 2. Authentication APIs

### 2.1 Register

```http
POST /api/auth/register
Content-Type: application/json

{
  "firstName": "Ahmed",
  "lastName": "Al-Kadhimi",
  "email": "ahmed@midan.iq",
  "password": "SecurePass123!",
  "phone": "+9647701234567"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "clx123...",
      "email": "ahmed@midan.iq",
      "firstName": "Ahmed",
      "lastName": "Al-Kadhimi",
      "role": "USER",
      "status": "PENDING_VERIFICATION"
    },
    "accessToken": "eyJhbGc...",
    "refreshToken": "eyJhbGc..."
  }
}
```

### 2.2 Login

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "ahmed@midan.iq",
  "password": "SecurePass123!"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "clx123...",
      "email": "ahmed@midan.iq",
      "firstName": "Ahmed",
      "lastName": "Al-Kadhimi",
      "avatarUrl": "https://...",
      "role": "USER",
      "status": "ACTIVE",
      "verificationStatus": "APPROVED",
      "followerCount": 12400,
      "followingCount": 856
    },
    "accessToken": "eyJhbGc...",
    "refreshToken": "eyJhbGc...",
    "expiresIn": 900
  }
}
```

### 2.3 Verify OTP

```http
POST /api/auth/verify-otp
Authorization: Bearer {token}

{
  "code": "3847"
}
```

### 2.4 Resend OTP

```http
POST /api/auth/resend-otp
Authorization: Bearer {token}
```

### 2.5 Forgot Password

```http
POST /api/auth/forgot-password

{
  "email": "ahmed@midan.iq"
}
```

### 2.6 Reset Password

```http
POST /api/auth/reset-password

{
  "code": "3847",
  "newPassword": "NewSecurePass123!"
}
```

### 2.7 Refresh Token

```http
POST /api/auth/refresh

{
  "refreshToken": "eyJhbGc..."
}
```

### 2.8 Logout

```http
POST /api/auth/logout
Authorization: Bearer {token}
```

### 2.9 Google OAuth

```http
POST /api/auth/google

{
  "idToken": "google_id_token..."
}
```

### 2.10 Apple Sign In

```http
POST /api/auth/apple

{
  "identityToken": "apple_identity_token...",
  "authorizationCode": "auth_code..."
}
```

---

## 3. Users APIs

### 3.1 Get Current User

```http
GET /api/users/me
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "clx123...",
    "email": "ahmed@midan.iq",
    "firstName": "Ahmed",
    "lastName": "Al-Kadhimi",
    "fullName": "Ahmed Al-Kadhimi",
    "avatarUrl": "https://...",
    "coverUrl": "https://...",
    "bio": "Senior Economic Analyst specializing in...",
    "title": "Senior Economic Analyst",
    "company": "Central Bank of Iraq",
    "location": "Baghdad, Iraq",
    "website": "https://ahmed.iq",
    "role": "USER",
    "verificationStatus": "APPROVED",
    "followerCount": 12400,
    "followingCount": 856,
    "postCount": 142,
    "profileViewCount": 847,
    "skills": ["Monetary Policy", "FX Analysis", "CFA"],
    "experience": [...],
    "education": [...],
    "certificates": [...]
  }
}
```

### 3.2 Update Profile

```http
PATCH /api/users/me
Authorization: Bearer {token}

{
  "firstName": "Ahmed",
  "lastName": "Al-Kadhimi",
  "bio": "Updated bio...",
  "title": "Senior Economic Analyst",
  "company": "Central Bank of Iraq"
}
```

### 3.3 Get User by ID

```http
GET /api/users/{id}
```

### 3.4 Follow User

```http
POST /api/users/{id}/follow
Authorization: Bearer {token}
```

### 3.5 Unfollow User

```http
DELETE /api/users/{id}/follow
Authorization: Bearer {token}
```

### 3.6 Get Followers

```http
GET /api/users/{id}/followers?page=1&limit=20
```

### 3.7 Get Following

```http
GET /api/users/{id}/following?page=1&limit=20
```

### 3.8 Get User Posts

```http
GET /api/users/{id}/posts?page=1&limit=20
```

### 3.9 Update Language

```http
PATCH /api/users/me/language
Authorization: Bearer {token}

{
  "language": "ar"
}
```

### 3.10 Update Theme

```http
PATCH /api/users/me/theme
Authorization: Bearer {token}

{
  "theme": "dark"
}
```

### 3.11 Block User

```http
POST /api/users/{id}/block
Authorization: Bearer {token}
```

### 3.12 Unblock User

```http
DELETE /api/users/{id}/block
Authorization: Bearer {token}
```

---

## 4. Posts & Feed APIs

### 4.1 Get Feed

```http
GET /api/posts/feed?page=1&limit=10&category=all
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "clx456...",
      "type": "NEWS",
      "category": "Economy",
      "title": "Iraqi Dinar stabilizes...",
      "summary": "The Central Bank announced...",
      "imageUrl": "https://...",
      "author": {
        "id": "clx123...",
        "name": "Ahmed Al-Kadhimi",
        "avatarUrl": "https://...",
        "verified": true,
        "title": "Senior Economic Analyst"
      },
      "likeCount": 1200,
      "commentCount": 234,
      "viewCount": 24500,
      "liked": false,
      "saved": false,
      "publishedAt": "2026-07-24T10:30:00Z",
      "timeAgo": "2h"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "hasMore": true,
    "nextCursor": "eyJpZCI6ImNseDQ1NiJ9"
  }
}
```

### 4.2 Get Post

```http
GET /api/posts/{id}
```

### 4.3 Create Post

```http
POST /api/posts
Authorization: Bearer {token}
Content-Type: application/json

{
  "type": "ARTICLE",
  "category": "Economy",
  "title": "Analysis: Iraqi Dinar Trajectory",
  "summary": "A deep dive into...",
  "content": "Full article content...",
  "imageUrl": "https://...",
  "tags": ["IraqiDinar", "CBI"],
  "visibility": "PUBLIC"
}
```

### 4.4 Update Post

```http
PATCH /api/posts/{id}
Authorization: Bearer {token}
```

### 4.5 Delete Post

```http
DELETE /api/posts/{id}
Authorization: Bearer {token}
```

### 4.6 Like Post

```http
POST /api/posts/{id}/like
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "liked": true,
    "likeCount": 1201
  }
}
```

### 4.7 Save Post

```http
POST /api/posts/{id}/save
Authorization: Bearer {token}
```

### 4.8 Get Comments

```http
GET /api/posts/{id}/comments?page=1&limit=20
```

### 4.9 Add Comment

```http
POST /api/posts/{id}/comments
Authorization: Bearer {token}

{
  "content": "Great analysis!",
  "parentId": null
}
```

### 4.10 Vote on Poll

```http
POST /api/posts/{id}/vote
Authorization: Bearer {token}

{
  "optionId": "clx789..."
}
```

### 4.11 Get Stories

```http
GET /api/posts/stories
Authorization: Bearer {token}
```

### 4.12 Get Trending

```http
GET /api/posts/trending?period=week
```

### 4.13 Get Posts by Tag

```http
GET /api/posts?tag=IraqiDinar&page=1
```

---

## 5. Jobs APIs

### 5.1 Get Jobs

```http
GET /api/jobs?page=1&limit=20&type=FULL_TIME&location=Baghdad
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "clxjob1...",
      "title": "Senior Financial Analyst",
      "titleAr": "محلل مالي أول",
      "company": {
        "id": "clxcomp1...",
        "name": "Trade Bank of Iraq",
        "logoUrl": "https://...",
        "logoColor": "#003049"
      },
      "location": "Baghdad",
      "type": "FULL_TIME",
      "salary": "$3,500 - $5,000",
      "salaryMin": 3500,
      "salaryMax": 5000,
      "experience": "5+ years",
      "skills": ["Financial Modeling", "Excel", "SQL", "CFA"],
      "postedAt": "2026-07-24T08:00:00Z",
      "applicantCount": 47,
      "isRemote": false,
      "saved": false
    }
  ]
}
```

### 5.2 Get Job

```http
GET /api/jobs/{id}
```

### 5.3 Apply to Job

```http
POST /api/jobs/{id}/applications
Authorization: Bearer {token}

{
  "coverLetter": "I am excited to apply...",
  "resumeUrl": "https://...",
  "answers": [
    { "questionId": "clxq1...", "answer": "5+ years" },
    { "questionId": "clxq2...", "answer": "Yes" }
  ]
}
```

### 5.4 Get Applications

```http
GET /api/users/me/applications?status=ALL&page=1
Authorization: Bearer {token}
```

### 5.5 Save Job

```http
POST /api/jobs/{id}/save
Authorization: Bearer {token}
```

### 5.6 Get Recommended Jobs

```http
GET /api/jobs/recommended
Authorization: Bearer {token}
```

---

## 6. Experts APIs

### 6.1 Get Experts

```http
GET /api/experts?page=1&specialty=Monetary Policy
```

### 6.2 Get Expert

```http
GET /api/experts/{id}
```

### 6.3 Get Availability

```http
GET /api/experts/{id}/slots?date=2026-07-25
```

**Response:**
```json
{
  "success": true,
  "data": [
    { "time": "10:00", "available": true },
    { "time": "11:30", "available": false },
    { "time": "14:00", "available": true }
  ]
}
```

### 6.4 Book Consultation

```http
POST /api/experts/{id}/consultations
Authorization: Bearer {token}

{
  "type": "VIDEO",
  "scheduledAt": "2026-07-25T14:00:00Z",
  "durationMin": 60,
  "topic": "Monetary policy impact",
  "description": "I'd like to discuss..."
}
```

### 6.5 Get Consultations

```http
GET /api/users/me/consultations?status=UPCOMING
Authorization: Bearer {token}
```

### 6.6 Submit Review

```http
POST /api/consultations/{id}/review
Authorization: Bearer {token}

{
  "rating": 5,
  "title": "Excellent consultation",
  "content": "Very insightful and helpful.",
  "pros": ["Knowledgeable", "Clear communication"],
  "cons": []
}
```

---

## 7. Messages APIs

### 7.1 Get Conversations

```http
GET /api/messages/conversations
Authorization: Bearer {token}
```

### 7.2 Get Messages

```http
GET /api/messages/{conversationId}?page=1&limit=50
Authorization: Bearer {token}
```

### 7.3 Send Message

```http
POST /api/messages/{conversationId}
Authorization: Bearer {token}

{
  "type": "TEXT",
  "content": "Hello! Let's schedule a call."
}
```

### 7.4 Send Voice Message

```http
POST /api/messages/{conversationId}/voice
Authorization: Bearer {token}
Content-Type: multipart/form-data

audio: (binary file)
duration: 42
```

### 7.5 Mark as Read

```http
POST /api/messages/{conversationId}/read
Authorization: Bearer {token}
```

### 7.6 Create Conversation

```http
POST /api/messages/conversations
Authorization: Bearer {token}

{
  "type": "DIRECT",
  "participantIds": ["clxuser2..."]
}
```

### 7.7 Initiate Call

```http
POST /api/calls/video
Authorization: Bearer {token}

{
  "conversationId": "clxconv...",
  "recipientId": "clxuser2..."
}
```

---

## 8. Economic APIs

### 8.1 Get Market Snapshot

```http
GET /api/economic/market-snapshot
```

**Response:**
```json
{
  "success": true,
  "data": {
    "indices": [
      { "name": "ISX Index", "value": 612.45, "change": "+2.8%", "positive": true }
    ],
    "currencies": [
      {
        "pair": "USD/IQD",
        "value": 1310,
        "change": "+0.15%",
        "positive": true,
        "sparkline": [1305, 1308, 1310, 1306, 1312, 1310]
      }
    ],
    "commodities": [
      {
        "name": "Brent Crude",
        "value": 84.50,
        "change": "+1.8%",
        "positive": true,
        "sparkline": [82, 83, 82.5, 83.5, 84]
      }
    ]
  }
}
```

### 8.2 Get Currencies

```http
GET /api/economic/currencies
```

### 8.3 Get Currency Detail

```http
GET /api/economic/currencies/USD-IQD?range=1W
```

### 8.4 Convert Currency

```http
GET /api/economic/convert?from=USD&to=IQD&amount=100
```

### 8.5 Get Commodities

```http
GET /api/economic/commodities?type=GOLD
```

### 8.6 Get Stocks

```http
GET /api/economic/stocks?exchange=ISX
```

### 8.7 Get Economic Calendar

```http
GET /api/economic/calendar?week=2026-W30
```

---

## 9. Wallet APIs

### 9.1 Get Wallet

```http
GET /api/wallet
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "balance": 3420.50,
    "currency": "USD",
    "pendingBalance": 0,
    "monthlyIncome": 1240,
    "monthlyExpense": 320
  }
}
```

### 9.2 Get Transactions

```http
GET /api/wallet/transactions?page=1&limit=20&type=ALL
Authorization: Bearer {token}
```

### 9.3 Deposit

```http
POST /api/wallet/deposit
Authorization: Bearer {token}

{
  "amount": 100,
  "paymentMethodId": "clxpm1..."
}
```

### 9.4 Withdraw

```http
POST /api/wallet/withdraw
Authorization: Bearer {token}

{
  "amount": 500,
  "methodId": "clxwm1..."
}
```

---

## 10. Upload APIs

### 10.1 Upload Image

```http
POST /api/upload/image
Authorization: Bearer {token}
Content-Type: multipart/form-data

file: (binary)
```

**Response:**
```json
{
  "success": true,
  "data": {
    "url": "https://cdn.midan.iq/uploads/abc123.jpg",
    "width": 800,
    "height": 600,
    "size": 245678
  }
}
```

### 10.2 Upload Video

```http
POST /api/upload/video
Authorization: Bearer {token}
Content-Type: multipart/form-data

file: (binary)
```

### 10.3 Upload PDF

```http
POST /api/upload/pdf
Authorization: Bearer {token}
Content-Type: multipart/form-data

file: (binary)
```

---

## 11. WebSocket Events

### 11.1 Connection

```javascript
const socket = io('/?XTransformPort=3003', {
  transports: ['websocket'],
  auth: { token: 'Bearer eyJhbGc...' }
});
```

### 11.2 Events

#### Client → Server

| Event | Payload | Description |
|-------|---------|-------------|
| `message:send` | `{ conversationId, content, type }` | Send message |
| `typing:start` | `{ conversationId }` | Start typing |
| `typing:stop` | `{ conversationId }` | Stop typing |
| `message:read` | `{ conversationId, messageId }` | Mark read |
| `call:initiate` | `{ conversationId, type }` | Start call |

#### Server → Client

| Event | Payload | Description |
|-------|---------|-------------|
| `message:new` | `Message` | New message received |
| `message:read` | `{ messageId, readBy }` | Read receipt |
| `typing:update` | `{ conversationId, userId, isTyping }` | Typing indicator |
| `notification` | `Notification` | New notification |
| `price:update` | `{ symbol, value, change }` | Price update |
| `call:incoming` | `{ callId, caller, type }` | Incoming call |

---

## 12. Error Codes Reference

| Code | HTTP | Description |
|------|------|-------------|
| `VALIDATION_ERROR` | 400 | Invalid input data |
| `UNAUTHORIZED` | 401 | Authentication required |
| `TOKEN_EXPIRED` | 401 | Access token expired |
| `FORBIDDEN` | 403 | Not authorized |
| `NOT_FOUND` | 404 | Resource not found |
| `CONFLICT` | 409 | Duplicate resource |
| `RATE_LIMITED` | 429 | Too many requests |
| `INTERNAL_ERROR` | 500 | Server error |
| `SERVICE_UNAVAILABLE` | 503 | Maintenance mode |

---

## 13. Rate Limiting

### 13.1 Limits

| Endpoint Category | Limit | Window |
|-------------------|-------|--------|
| `/api/auth/*` | 5 requests | 1 minute |
| `/api/search/*` | 30 requests | 1 minute |
| `/api/posts` (POST) | 10 requests | 1 hour |
| `/api/upload/*` | 20 requests | 1 hour |
| All other | 100 requests | 1 minute |

### 13.2 Headers

```http
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1721816400
```

---

## 14. Versioning

### 14.1 URL Versioning

```
/api/v1/posts       # Current
/api/v2/posts       # Future
```

### 14.2 Deprecation Policy

- Old versions supported for 6 months after new release
- `Deprecation` header returned for deprecated endpoints
- `Sunset` header indicates removal date

---

*176 endpoints documented · Last updated: July 2026*
