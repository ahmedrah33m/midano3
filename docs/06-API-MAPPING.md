# 06 — API Mapping

> Maps every Midan screen to the API endpoints it requires. Essential for backend development and frontend integration.

---

## 1. API Endpoint Categories

| Category | Count | Base Path |
|----------|-------|-----------|
| Authentication | 12 | `/api/auth` |
| Users | 15 | `/api/users` |
| Posts & Feed | 18 | `/api/posts` |
| Jobs | 14 | `/api/jobs` |
| Experts & Consultations | 12 | `/api/experts` |
| Companies | 8 | `/api/companies` |
| Messages | 10 | `/api/messages` |
| Notifications | 6 | `/api/notifications` |
| Economic Data | 20 | `/api/economic` |
| Investment | 8 | `/api/investment` |
| Training | 10 | `/api/training` |
| Events | 8 | `/api/events` |
| Wallet | 12 | `/api/wallet` |
| Search | 4 | `/api/search` |
| Upload | 4 | `/api/upload` |
| Admin | 15 | `/api/admin` |
| **Total** | **176** | |

---

## 2. Screen-to-API Mapping

### 2.1 Onboarding & Auth Screens

| Screen | API Endpoints | Method | Description |
|--------|--------------|--------|-------------|
| `splash` | `GET /api/auth/me` | GET | Check session validity |
| `onboarding-*` | - | - | No API (static content) |
| `language` | `PATCH /api/users/me/language` | PATCH | Save language preference |
| `welcome` | - | - | No API |
| `permissions` | `PATCH /api/users/me/permissions` | PATCH | Save permission grants |
| `login` | `POST /api/auth/login` | POST | Email + password login |
| | `POST /api/auth/google` | POST | Google OAuth |
| | `POST /api/auth/apple` | POST | Apple Sign In |
| `register` | `POST /api/auth/register` | POST | Create new account |
| | `POST /api/upload/avatar` | POST | Upload profile picture |
| `otp` | `POST /api/auth/verify-otp` | POST | Verify OTP code |
| | `POST /api/auth/resend-otp` | POST | Resend OTP |
| `forgot-password` | `POST /api/auth/forgot-password` | POST | Send reset email |
| `reset-password` | `POST /api/auth/verify-reset-code` | POST | Verify reset code |
| `new-password` | `POST /api/auth/reset-password` | POST | Set new password |
| `biometric-setup` | `POST /api/auth/biometric/enroll` | POST | Enable biometric |
| `profile-setup` | `PATCH /api/users/me` | PATCH | Update profile |
| `interests` | `PUT /api/users/me/interests` | PUT | Save selected interests |
| `email-verified` | `GET /api/users/me/verification-status` | GET | Check verification |
| `account-created` | - | - | No API (success screen) |

### 2.2 Home Feed Screens

| Screen | API Endpoints | Method | Description |
|--------|--------------|--------|-------------|
| `home` | `GET /api/posts/feed?page=1&limit=10` | GET | Paginated feed |
| | `GET /api/posts/stories` | GET | Active stories |
| | `GET /api/posts/categories` | GET | Available categories |
| | `GET /api/economic/market-snapshot` | GET | Quick market prices |
| | `GET /api/notifications/unread-count` | GET | Unread count |
| `news` | `GET /api/posts?type=news&page=1` | GET | News feed |
| `jobs` | `GET /api/jobs?page=1&filters=...` | GET | Job listings |
| | `GET /api/jobs/recommended` | GET | Recommended jobs |
| `experts` | `GET /api/experts?page=1&specialty=...` | GET | Expert list |
| `companies` | `GET /api/companies?page=1` | GET | Company list |
| `trending` | `GET /api/posts/trending` | GET | Trending topics |
| `loading` | - | - | No API (skeleton) |
| `post-detail` | `GET /api/posts/{id}` | GET | Post details |
| | `GET /api/posts/{id}/comments?page=1` | GET | Comments |
| | `POST /api/posts/{id}/like` | POST | Like/unlike |
| | `POST /api/posts/{id}/comments` | POST | Add comment |
| | `POST /api/posts/{id}/save` | POST | Save/unsave |
| | `POST /api/posts/{id}/share` | POST | Track share |
| | `POST /api/posts/{id}/view` | POST | Track view |
| `article-detail` | `GET /api/posts/{id}` | GET | Article content |
| | `GET /api/posts/{id}/related` | GET | Related articles |
| `video-post` | `GET /api/posts/{id}` | GET | Video post |
| | `POST /api/posts/{id}/view` | POST | Track view |
| `poll-detail` | `GET /api/posts/{id}` | GET | Poll data |
| | `POST /api/posts/{id}/vote` | POST | Submit vote |
| `question-detail` | `GET /api/posts/{id}` | GET | Question |
| | `GET /api/posts/{id}/answers` | GET | Answers |
| | `POST /api/posts/{id}/answers` | POST | Submit answer |
| `research-detail` | `GET /api/posts/{id}` | GET | Research paper |
| | `GET /api/posts/{id}/download` | GET | Download PDF |
| `tender-detail` | `GET /api/posts/{id}` | GET | Tender details |
| | `POST /api/tenders/{id}/bid` | POST | Submit bid |
| `tag-feed` | `GET /api/posts?tag={tag}&page=1` | GET | Posts by tag |
| | `POST /api/tags/{tag}/follow` | POST | Follow tag |

### 2.3 Search & Discovery Screens

| Screen | API Endpoints | Method | Description |
|--------|--------------|--------|-------------|
| `search` | `GET /api/search?q={query}&type=all` | GET | Global search |
| | `GET /api/search/trending` | GET | Trending searches |
| | `GET /api/search/recent` | GET | User's recent searches |
| | `DELETE /api/search/recent/{id}` | DELETE | Clear recent search |
| `search-results` | `GET /api/search?q={query}&type=people` | GET | Filtered results |
| | `GET /api/search/people?q={query}` | GET | People results |
| | `GET /api/search/companies?q={query}` | GET | Company results |
| | `GET /api/search/jobs?q={query}` | GET | Job results |
| | `GET /api/search/news?q={query}` | GET | News results |
| `create-post` | `POST /api/posts` | POST | Create post |
| | `POST /api/upload/image` | POST | Upload image |
| | `POST /api/upload/video` | POST | Upload video |
| | `POST /api/upload/pdf` | POST | Upload PDF |
| | `POST /api/posts/schedule` | POST | Schedule post |
| `post-published` | `GET /api/posts/{id}` | GET | Verify published |
| `empty` | - | - | No API |
| `explore` | `GET /api/explore/categories` | GET | Categories |

### 2.4 Messages Screens

| Screen | API Endpoints | Method | Description |
|--------|--------------|--------|-------------|
| `messages` | `GET /api/messages/conversations` | GET | Chat list |
| | `GET /api/messages/unread-count` | GET | Unread count |
| | `WS /ws/messages` | WS | Real-time messages |
| `chat` | `GET /api/messages/{conversationId}?page=1` | GET | Message history |
| | `POST /api/messages/{conversationId}` | POST | Send message |
| | `POST /api/messages/{conversationId}/read` | POST | Mark read |
| | `POST /api/messages/upload` | POST | Upload attachment |
| | `POST /api/messages/{conversationId}/voice` | POST | Send voice |
| `new-message` | `GET /api/users/connections` | GET | Connections list |
| | `POST /api/messages/conversations` | POST | Create conversation |
| `group-info` | `GET /api/messages/conversations/{id}/info` | GET | Group info |
| | `GET /api/messages/conversations/{id}/members` | GET | Members |
| | `POST /api/messages/conversations/{id}/members` | POST | Add member |
| | `DELETE /api/messages/conversations/{id}/members/{userId}` | DELETE | Remove member |
| | `GET /api/messages/conversations/{id}/media` | GET | Shared media |
| `voice-call` | `POST /api/calls/voice` | POST | Initiate call |
| | `POST /api/calls/{id}/end` | POST | End call |
| `video-call` | `POST /api/calls/video` | POST | Initiate call |
| | `POST /api/calls/{id}/end` | POST | End call |
| `connections` | `GET /api/users/connections/requests` | GET | Pending requests |
| | `POST /api/users/connections/{userId}/accept` | POST | Accept |
| | `POST /api/users/connections/{userId}/decline` | POST | Decline |
| `share-sheet` | `POST /api/posts/{id}/share` | POST | Track share |

### 2.5 Notifications Screen

| Screen | API Endpoints | Method | Description |
|--------|--------------|--------|-------------|
| `notifications` | `GET /api/notifications?page=1&type=...` | GET | Paginated list |
| | `POST /api/notifications/read-all` | POST | Mark all read |
| | `POST /api/notifications/{id}/read` | POST | Mark one read |
| | `DELETE /api/notifications/{id}` | DELETE | Delete |
| | `WS /ws/notifications` | WS | Real-time push |

### 2.6 Profile Screens

| Screen | API Endpoints | Method | Description |
|--------|--------------|--------|-------------|
| `profile` | `GET /api/users/me` | GET | Current user |
| | `GET /api/users/me/stats` | GET | Profile stats |
| | `GET /api/users/me/skills` | GET | Skills |
| | `GET /api/users/me/experience` | GET | Work experience |
| | `GET /api/users/me/education` | GET | Education |
| | `GET /api/users/me/certificates` | GET | Certificates |
| | `GET /api/users/me/achievements` | GET | Achievements |
| `edit-profile` | `PATCH /api/users/me` | PATCH | Update profile |
| | `POST /api/upload/avatar` | POST | Upload avatar |
| | `PUT /api/users/me/skills` | PUT | Update skills |
| | `PUT /api/users/me/experience` | PUT | Update experience |
| `company-profile` | `GET /api/companies/{id}` | GET | Company details |
| | `GET /api/companies/{id}/jobs` | GET | Open jobs |
| | `GET /api/companies/{id}/employees` | GET | Employees |
| | `POST /api/companies/{id}/follow` | POST | Follow/unfollow |
| `saved` | `GET /api/users/me/saved-posts` | GET | Saved posts |
| `followers` | `GET /api/users/me/followers` | GET | Followers list |
| | `GET /api/users/me/following` | GET | Following list |
| | `POST /api/users/{id}/follow` | POST | Follow/unfollow |
| `activity-log` | `GET /api/users/me/activity` | GET | Activity log |
| `my-posts` | `GET /api/users/me/posts` | GET | User's posts |
| `my-articles` | `GET /api/users/me/articles` | GET | User's articles |
| `endorsements` | `GET /api/users/me/endorsements` | GET | Endorsements |
| | `POST /api/users/{userId}/endorse/{skill}` | POST | Endorse skill |
| `recommendations` | `GET /api/users/me/recommendations` | GET | Recommendations |
| | `POST /api/users/{userId}/recommend` | POST | Give recommendation |
| `profile-views` | `GET /api/users/me/profile-views` | GET | Who viewed |
| `analytics` | `GET /api/users/me/analytics?period=7d` | GET | Analytics data |

### 2.7 Jobs & Experts Screens

| Screen | API Endpoints | Method | Description |
|--------|--------------|--------|-------------|
| `job-details` | `GET /api/jobs/{id}` | GET | Job details |
| | `GET /api/jobs/{id}/applicants-count` | GET | Applicant count |
| | `POST /api/jobs/{id}/save` | POST | Save job |
| `apply-job` | `POST /api/jobs/{id}/applications` | POST | Submit application |
| | `POST /api/upload/resume` | POST | Upload CV |
| | `GET /api/jobs/{id}/screening-questions` | GET | Questions |
| `application-submitted` | `GET /api/applications/{id}` | GET | Application status |
| `my-applications` | `GET /api/users/me/applications` | GET | User's applications |
| | `DELETE /api/applications/{id}/withdraw` | DELETE | Withdraw |
| `saved-jobs` | `GET /api/users/me/saved-jobs` | GET | Saved jobs |
| `job-alerts` | `GET /api/users/me/job-alerts` | GET | Alert list |
| | `POST /api/users/me/job-alerts` | POST | Create alert |
| | `PATCH /api/job-alerts/{id}` | PATCH | Update alert |
| `salary-calculator` | `GET /api/jobs/salary-data?role=...&exp=...` | GET | Salary data |
| `resume-builder` | `GET /api/users/me/resume` | GET | Get resume data |
| | `POST /api/users/me/resume/export` | POST | Export PDF |
| `expert-profile` | `GET /api/experts/{id}` | GET | Expert details |
| | `GET /api/experts/{id}/reviews` | GET | Reviews |
| | `GET /api/experts/{id}/availability` | GET | Availability |
| | `POST /api/experts/{id}/follow` | POST | Follow |
| `book-consult` | `GET /api/experts/{id}/slots?date=...` | GET | Available slots |
| | `POST /api/experts/{id}/consultations` | POST | Book consultation |
| | `POST /api/wallet/charge` | POST | Pay for consultation |
| `consultation-history` | `GET /api/users/me/consultations` | GET | Past consultations |
| `upcoming-consults` | `GET /api/users/me/consultations/upcoming` | GET | Upcoming |
| `consultation-detail` | `GET /api/consultations/{id}` | GET | Consultation details |
| | `GET /api/consultations/{id}/notes` | GET | Notes |
| | `GET /api/consultations/{id}/recording` | GET | Recording |
| `leave-review` | `POST /api/consultations/{id}/review` | POST | Submit review |
| `company-reviews` | `GET /api/companies/{id}/reviews` | GET | Reviews |
| | `POST /api/companies/{id}/reviews` | POST | Add review |
| `company-jobs` | `GET /api/companies/{id}/jobs` | GET | Company jobs |

### 2.8 Economic Screens

| Screen | API Endpoints | Method | Description |
|--------|--------------|--------|-------------|
| `dashboard` | `GET /api/economic/indices` | GET | Market indices |
| | `GET /api/economic/currencies` | GET | Exchange rates |
| | `GET /api/economic/commodities` | GET | Gold, oil, etc. |
| | `WS /ws/economic` | WS | Real-time prices |
| `calendar` | `GET /api/economic/calendar?week=...` | GET | Economic events |
| `currency-detail` | `GET /api/economic/currencies/{pair}` | GET | Currency detail |
| | `GET /api/economic/currencies/{pair}/history?range=1D` | GET | Price history |
| `currency-converter` | `GET /api/economic/convert?from=USD&to=IQD&amount=100` | GET | Convert |
| `gold-prices` | `GET /api/economic/commodities/gold` | GET | Gold prices |
| `oil-prices` | `GET /api/economic/commodities/oil` | GET | Oil prices |
| `stock-market` | `GET /api/economic/stocks` | GET | Stock list |
| `stock-detail` | `GET /api/economic/stocks/{symbol}` | GET | Stock detail |
| | `GET /api/economic/stocks/{symbol}/history` | GET | Price history |
| `crypto-prices` | `GET /api/economic/crypto` | GET | Crypto prices |
| `inflation-calculator` | `GET /api/economic/inflation-rate` | GET | Inflation data |
| | `POST /api/economic/inflation/calculate` | POST | Calculate |

### 2.9 Investment Screens

| Screen | API Endpoints | Method | Description |
|--------|--------------|--------|-------------|
| `investment` | `GET /api/investment/opportunities` | GET | Opportunities |
| | `GET /api/investment/stats` | GET | Market stats |
| `investment-detail` | `GET /api/investment/{id}` | GET | Opportunity detail |
| | `POST /api/investment/{id}/save` | POST | Save |
| | `POST /api/investment/{id}/invest` | POST | Invest |
| `portfolio` | `GET /api/users/me/portfolio` | GET | User portfolio |
| | `GET /api/users/me/portfolio/performance` | GET | Performance |
| `roi-calculator` | `POST /api/economic/roi/calculate` | POST | Calculate ROI |

### 2.10 Training Screens

| Screen | API Endpoints | Method | Description |
|--------|--------------|--------|-------------|
| `training` | `GET /api/training/courses` | GET | Course list |
| | `GET /api/training/featured` | GET | Featured |
| `course-detail` | `GET /api/training/courses/{id}` | GET | Course detail |
| | `GET /api/training/courses/{id}/curriculum` | GET | Lessons |
| | `POST /api/training/courses/{id}/enroll` | POST | Enroll |
| `lesson-player` | `GET /api/training/lessons/{id}` | GET | Lesson content |
| | `POST /api/training/lessons/{id}/progress` | POST | Update progress |
| | `GET /api/training/lessons/{id}/resources` | GET | Resources |
| `quiz` | `GET /api/training/quizzes/{id}` | GET | Quiz questions |
| | `POST /api/training/quizzes/{id}/submit` | POST | Submit answers |
| `certificate` | `GET /api/training/certificates/{id}` | GET | Certificate |
| | `POST /api/training/certificates/{id}/download` | POST | Download PDF |
| `my-courses` | `GET /api/users/me/courses` | GET | Enrolled courses |
| | `GET /api/users/me/courses/progress` | GET | Progress |

### 2.11 Events Screens

| Screen | API Endpoints | Method | Description |
|--------|--------------|--------|-------------|
| `events` | `GET /api/events` | GET | Event list |
| | `GET /api/events/featured` | GET | Featured |
| `event-detail` | `GET /api/events/{id}` | GET | Event detail |
| | `GET /api/events/{id}/speakers` | GET | Speakers |
| | `GET /api/events/{id}/agenda` | GET | Agenda |
| | `POST /api/events/{id}/register` | POST | Register |
| `event-map` | `GET /api/events/map` | GET | Map locations |
| `my-events` | `GET /api/users/me/events` | GET | Registered events |
| `event-registered` | `GET /api/events/registrations/{id}` | GET | Registration |

### 2.12 Wallet Screens

| Screen | API Endpoints | Method | Description |
|--------|--------------|--------|-------------|
| `wallet` | `GET /api/wallet/balance` | GET | Balance |
| | `GET /api/wallet/transactions` | GET | Transaction history |
| | `GET /api/wallet/stats` | GET | Monthly stats |
| `add-funds` | `POST /api/wallet/deposit` | POST | Add funds |
| | `GET /api/wallet/payment-methods` | GET | Payment methods |
| | `POST /api/wallet/payment-methods` | POST | Add payment method |
| `withdraw` | `POST /api/wallet/withdraw` | POST | Withdraw |
| | `GET /api/wallet/withdraw/methods` | GET | Withdrawal methods |
| `transaction-detail` | `GET /api/wallet/transactions/{id}` | GET | Transaction detail |
| | `GET /api/wallet/transactions/{id}/receipt` | GET | Download receipt |
| `subscription` | `GET /api/subscription/plans` | GET | Available plans |
| | `POST /api/subscription/subscribe` | POST | Subscribe |
| | `GET /api/users/me/subscription` | GET | Current subscription |
| `payment-methods` | `GET /api/users/me/payment-methods` | GET | List |
| | `POST /api/users/me/payment-methods` | POST | Add |
| | `DELETE /api/users/me/payment-methods/{id}` | DELETE | Remove |

### 2.13 Settings Screens

| Screen | API Endpoints | Method | Description |
|--------|--------------|--------|-------------|
| `settings` | `GET /api/users/me` | GET | User data |
| | `GET /api/users/me/preferences` | GET | Preferences |
| `language-settings` | `PATCH /api/users/me/language` | PATCH | Update language |
| `theme-settings` | `PATCH /api/users/me/theme` | PATCH | Update theme |
| `notification-settings` | `GET /api/users/me/notification-settings` | GET | Settings |
| | `PUT /api/users/me/notification-settings` | PUT | Update |
| `privacy-settings` | `GET /api/users/me/privacy` | GET | Privacy settings |
| | `PUT /api/users/me/privacy` | PUT | Update |
| | `GET /api/users/me/sessions` | GET | Active sessions |
| | `DELETE /api/users/me/sessions/{id}` | DELETE | End session |
| | `POST /api/users/me/data-export` | POST | Request data export |
| `security-settings` | `GET /api/users/me/security` | GET | Security info |
| | `POST /api/auth/change-password` | POST | Change password |
| | `POST /api/auth/2fa/enable` | POST | Enable 2FA |
| | `POST /api/auth/biometric/toggle` | POST | Toggle biometric |
| `blocked-users` | `GET /api/users/me/blocked` | GET | Blocked list |
| | `DELETE /api/users/me/blocked/{userId}` | DELETE | Unblock |
| `help-center` | `GET /api/help/topics` | GET | Help topics |
| `faq` | `GET /api/help/faq?topic=...` | GET | FAQ articles |
| `contact-support` | `POST /api/support/tickets` | POST | Create ticket |
| | `POST /api/upload/attachment` | POST | Upload attachment |
| `about` | `GET /api/app/info` | GET | App info |
| `account-deletion` | `DELETE /api/users/me` | DELETE | Delete account |
| | `POST /api/users/me/deactivate` | POST | Deactivate |

### 2.14 Misc Screens

| Screen | API Endpoints | Method | Description |
|--------|--------------|--------|-------------|
| `verification-request` | `POST /api/verification/requests` | POST | Submit request |
| | `POST /api/upload/verification-doc` | POST | Upload ID |
| `verification-status` | `GET /api/users/me/verification` | GET | Status |
| `become-expert` | `POST /api/experts/applications` | POST | Apply |
| `refer-friends` | `GET /api/users/me/referrals` | GET | Referral data |
| | `GET /api/users/me/referral-code` | GET | Get code |
| `achievements` | `GET /api/users/me/achievements` | GET | Achievements |

---

## 3. WebSocket Events

### 3.1 Real-time Channels

| Channel | Event | Payload |
|---------|-------|---------|
| `user:{userId}` | `notification` | Notification object |
| | `message` | New message |
| | `mention` | @ mention |
| `conversation:{id}` | `message:new` | Message object |
| | `message:read` | Read receipt |
| | `typing:start` | User typing |
| | `typing:stop` | User stopped |
| `economic` | `price:update` | Updated price |
| | `index:update` | Index value |
| `post:{id}` | `like` | Like count |
| | `comment` | New comment |

### 3.2 Flutter Socket.io Implementation

```dart
final socket = io('/?XTransformPort=3003', {
  'transports': ['websocket'],
  'auth': {'token': authToken},
});

socket.on('notification', (data) {
  // Show notification
});

socket.on('message:new', (data) {
  // Add message to chat
});
```

---

## 4. Authentication

### 4.1 Token Strategy

- **Access Token**: JWT, expires in 15 minutes
- **Refresh Token**: HttpOnly cookie, expires in 7 days
- **Biometric**: Stored locally, validates against server token

### 4.2 Auth Headers

```http
Authorization: Bearer {accessToken}
X-Refresh-Token: {refreshToken}
```

### 4.3 Token Refresh Flow

```
1. API call returns 401
2. Client calls POST /api/auth/refresh
3. New access token returned
4. Original request retried with new token
```

---

## 5. Pagination Strategy

### 5.1 Cursor-based Pagination

```http
GET /api/posts/feed?cursor=eyJpZCI6IjEyMyJ9&limit=10
```

Response:
```json
{
  "data": [...],
  "nextCursor": "eyJpZCI6IjEzMyc=",
  "hasMore": true
}
```

### 5.2 Page-based (for simple lists)

```http
GET /api/jobs?page=1&limit=20
```

Response:
```json
{
  "data": [...],
  "page": 1,
  "limit": 20,
  "total": 145,
  "totalPages": 8
}
```

---

## 6. Error Handling

### 6.1 Error Response Format

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Email is required",
    "details": [
      { "field": "email", "message": "Email is required" }
    ]
  }
}
```

### 6.2 Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| `VALIDATION_ERROR` | 400 | Invalid input |
| `UNAUTHORIZED` | 401 | Not authenticated |
| `FORBIDDEN` | 403 | Not authorized |
| `NOT_FOUND` | 404 | Resource not found |
| `CONFLICT` | 409 | Duplicate resource |
| `RATE_LIMITED` | 429 | Too many requests |
| `INTERNAL_ERROR` | 500 | Server error |

---

## 7. Rate Limiting

| Endpoint Type | Limit | Window |
|---------------|-------|--------|
| Auth endpoints | 5 requests | 1 minute |
| Search | 30 requests | 1 minute |
| Create post | 10 requests | 1 hour |
| Upload file | 20 requests | 1 hour |
| General API | 100 requests | 1 minute |

---

*Total: 176 API endpoints mapped to 121 screens · Last updated: July 2026*
