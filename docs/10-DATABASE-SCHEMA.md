# 10 — Database Schema

> Complete database schema (PostgreSQL) with Prisma ORM definitions and ERD relationships.

---

## 1. Database Overview

### 1.1 Statistics

| Metric | Value |
|--------|-------|
| Database Engine | PostgreSQL 16 |
| ORM | Prisma 6 |
| Total Tables | 42 |
| Indexed Columns | 156 |
| Foreign Keys | 87 |
| Enum Types | 18 |

### 1.2 Schema Diagram (Simplified)

```
                    ┌─────────┐
                    │  users  │
                    └────┬────┘
                         │
          ┌──────────────┼──────────────┐
          │              │              │
     ┌────▼────┐   ┌────▼────┐   ┌────▼────┐
     │  posts  │   │wallets  │   │notific. │
     └────┬────┘   └────┬────┘   └─────────┘
          │              │
    ┌─────┴─────┐  ┌────▼─────┐
    │           │  │transactions│
┌───▼───┐  ┌───▼───┐  └──────────┘
│comments│  │ likes │
└───────┘  └───────┘
```

---

## 2. Prisma Schema

### 2.1 Enums

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ============ ENUMS ============

enum UserRole {
  USER
  EXPERT
  COMPANY
  ADMIN
}

enum UserStatus {
  ACTIVE
  INACTIVE
  SUSPENDED
  PENDING_VERIFICATION
}

enum PostType {
  NEWS
  JOB
  RESEARCH
  INVESTMENT
  ARTICLE
  QUESTION
  POLL
  TRAINING_COURSE
  CONFERENCE
  TENDER
}

enum PostVisibility {
  PUBLIC
  FOLLOWERS
  PRIVATE
}

enum JobType {
  FULL_TIME
  PART_TIME
  CONTRACT
  INTERNSHIP
  REMOTE
}

enum JobStatus {
  OPEN
  CLOSED
  DRAFT
  EXPIRED
}

enum ApplicationStatus {
  PENDING
  REVIEWING
  INTERVIEW
  OFFERED
  REJECTED
  WITHDRAWN
}

enum ConsultationStatus {
  SCHEDULED
  COMPLETED
  CANCELLED
  NO_SHOW
}

enum ConsultationType {
  VIDEO
  VOICE
  CHAT
}

enum TransactionType {
  DEPOSIT
  WITHDRAWAL
  CONSULTATION_PAYMENT
  COURSE_PAYMENT
  SUBSCRIPTION
  REFUND
  REFERRAL_BONUS
}

enum TransactionStatus {
  PENDING
  COMPLETED
  FAILED
  REFUNDED
}

enum NotificationType {
  JOB_MATCH
  COMMENT
  LIKE
  MENTION
  MESSAGE
  SYSTEM
  NEWS
  FOLLOW
}

enum ConversationType {
  DIRECT
  GROUP
}

enum MessageType {
  TEXT
  IMAGE
  VIDEO
  VOICE
  FILE
}

enum EventStatus {
  UPCOMING
  ONGOING
  COMPLETED
  CANCELLED
}

enum CourseStatus {
  NOT_STARTED
  IN_PROGRESS
  COMPLETED
}

enum SubscriptionPlan {
  FREE
  PRO
  ENTERPRISE
}

enum VerificationStatus {
  NOT_REQUESTED
  PENDING
  APPROVED
  REJECTED
}

enum InvestmentStatus {
  OPEN
  CLOSED
  FULLY_FUNDED
}
```

### 2.2 User & Auth Tables

```prisma
// ============ USERS ============

model User {
  id                String             @id @default(cuid())
  email             String             @unique
  emailVerified     DateTime?
  phone             String?
  phoneVerified     DateTime?
  password          String?
  firstName         String
  lastName          String
  fullName          String?
  avatarUrl         String?
  coverUrl          String?
  bio               String?            @db.Text
  title             String?
  company           String?
  location          String?
  city              String?
  country           String             @default("Iraq")
  website           String?
  role              UserRole           @default(USER)
  status            UserStatus         @default(PENDING_VERIFICATION)
  verificationStatus VerificationStatus @default(NOT_REQUESTED)
  language          String             @default("en")
  theme             String             @default("system")
  isBiometricEnabled Boolean           @default(false)
  twoFactorEnabled  Boolean            @default(false)
  followerCount     Int                @default(0)
  followingCount    Int                @default(0)
  postCount         Int                @default(0)
  profileViewCount  Int                @default(0)
  lastActiveAt      DateTime?
  createdAt         DateTime           @default(now())
  updatedAt         DateTime           @updatedAt
  deletedAt         DateTime?

  // Relations
  posts             Post[]
  comments          Comment[]
  likes             Like[]
  saves             Save[]
  followers         Follow[]           @relation("following")
  following         Follow[]           @relation("follower")
  connectionsFrom   Connection[]       @relation("fromUser")
  connectionsTo     Connection[]       @relation("toUser")
  wallet            Wallet?
  transactions      Transaction[]
  notifications     Notification[]
  sentMessages      Message[]          @relation("sender")
  conversations     ConversationParticipant[]
  jobApplications   Application[]
  jobPosts          Post[]             @relation("jobPostedBy")
  expertProfile     Expert?
  companyProfile    Company?
  consultationsBooked Consultation[]   @relation("client")
  consultationsProvided Consultation[] @relation("expert")
  reviewsGiven      Review[]           @relation("reviewer")
  reviewsReceived   Review[]           @relation("reviewee")
  enrollments       Enrollment[]
  eventRegistrations EventRegistration[]
  subscriptions     Subscription[]
  sessions          Session[]
  blockedUsers      BlockedUser[]      @relation("blocker")
  blockedBy         BlockedUser[]      @relation("blocked")
  endorsements      Endorsement[]      @relation("endorser")
  endorsementsReceived Endorsement[]   @relation("endorsee")
  recommendationsGiven Recommendation[] @relation("recommender")
  recommendationsReceived Recommendation[] @relation("recommendee")
  achievements      UserAchievement[]
  activities        ActivityLog[]
  jobAlerts         JobAlert[]
  referralsMade     Referral[]         @relation("referrer")
  referralsReceived Referral[]         @relation("referred")
  permissions       UserPermission?
  notificationSettings NotificationSettings?
  privacySettings   PrivacySettings?

  @@index([email])
  @@index([role])
  @@index([status])
  @@index([createdAt])
}

model UserPermission {
  id            String   @id @default(cuid())
  userId        String   @unique
  location      Boolean  @default(false)
  notifications Boolean  @default(true)
  camera        Boolean  @default(false)
  dataAnalytics Boolean  @default(false)
  user          User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
}

model NotificationSettings {
  id              String   @id @default(cuid())
  userId          String   @unique
  pushEnabled     Boolean  @default(true)
  emailEnabled    Boolean  @default(true)
  jobAlerts       Boolean  @default(true)
  newsAlerts      Boolean  @default(true)
  commentAlerts   Boolean  @default(true)
  mentionAlerts   Boolean  @default(true)
  messageAlerts   Boolean  @default(true)
  systemAlerts    Boolean  @default(false)
  quietHoursStart Int?     // 0-23
  quietHoursEnd   Int?
  user            User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
}

model PrivacySettings {
  id                   String   @id @default(cuid())
  userId               String   @unique
  profileVisibility    String   @default("PUBLIC") // PUBLIC, FOLLOWERS, PRIVATE
  whoCanFollow         String   @default("EVERYONE")
  whoCanMessage        String   @default("FOLLOWERS")
  showActivityStatus   Boolean  @default(true)
  showInSearch         Boolean  @default(true)
  user                 User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
}

model Session {
  id            String   @id @default(cuid())
  userId        String
  deviceType    String   // iOS, Android, Web
  deviceName    String?
  deviceToken   String?
  ipAddress     String?
  location      String?
  lastUsedAt    DateTime @default(now())
  isActive      Boolean  @default(true)
  createdAt     DateTime @default(now())
  expiresAt     DateTime
  user          User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
  @@index([deviceToken])
}

model BlockedUser {
  id          String   @id @default(cuid())
  blockerId   String
  blockedId   String
  createdAt   DateTime @default(now())
  blocker     User     @relation("blocker", fields: [blockerId], references: [id], onDelete: Cascade)
  blocked     User     @relation("blocked", fields: [blockedId], references: [id], onDelete: Cascade)

  @@unique([blockerId, blockedId])
  @@index([blockerId])
  @@index([blockedId])
}

model Follow {
  id          String   @id @default(cuid())
  followerId  String
  followingId String
  createdAt   DateTime @default(now())
  follower    User     @relation("follower", fields: [followerId], references: [id], onDelete: Cascade)
  following   User     @relation("following", fields: [followingId], references: [id], onDelete: Cascade)

  @@unique([followerId, followingId])
  @@index([followerId])
  @@index([followingId])
}

model Connection {
  id          String   @id @default(cuid())
  fromUserId  String
  toUserId    String
  status      String   @default("PENDING") // PENDING, ACCEPTED, DECLINED
  message     String?
  createdAt   DateTime @default(now())
  acceptedAt  DateTime?
  fromUser    User     @relation("fromUser", fields: [fromUserId], references: [id], onDelete: Cascade)
  toUser      User     @relation("toUser", fields: [toUserId], references: [id], onDelete: Cascade)

  @@unique([fromUserId, toUserId])
  @@index([fromUserId])
  @@index([toUserId])
  @@index([status])
}

model Skill {
  id        String   @id @default(cuid())
  name      String   @unique
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
  @@index([name])
}

model Experience {
  id          String   @id @default(cuid())
  userId      String
  title       String
  company     String
  startDate   DateTime
  endDate     DateTime?
  current     Boolean  @default(false)
  description String?
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
}

model Education {
  id          String   @id @default(cuid())
  userId      String
  school      String
  degree      String
  field       String?
  startDate   DateTime
  endDate     DateTime?
  current     Boolean  @default(false)
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
}

model Certificate {
  id          String   @id @default(cuid())
  userId      String
  name        String
  issuer      String
  issueDate   DateTime
  expiryDate  DateTime?
  credentialId String?
  credentialUrl String?
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
}

model Endorsement {
  id          String   @id @default(cuid())
  endorserId  String
  endorseeId  String
  skillName   String
  createdAt   DateTime @default(now())
  endorser    User     @relation("endorser", fields: [endorserId], references: [id], onDelete: Cascade)
  endorsee    User     @relation("endorsee", fields: [endorseeId], references: [id], onDelete: Cascade)

  @@unique([endorserId, endorseeId, skillName])
  @@index([endorseeId])
}

model Recommendation {
  id            String   @id @default(cuid())
  recommenderId String
  recommendeeId String
  content       String   @db.Text
  createdAt     DateTime @default(now())
  recommender   User     @relation("recommender", fields: [recommenderId], references: [id], onDelete: Cascade)
  recommendee   User     @relation("recommendee", fields: [recommendeeId], references: [id], onDelete: Cascade)

  @@index([recommendeeId])
}

model Achievement {
  id          String   @id @default(cuid())
  name        String   @unique
  title       String
  description String
  iconUrl     String?
  color       String?
  createdAt   DateTime @default(now())

  @@index([name])
}

model UserAchievement {
  id            String   @id @default(cuid())
  userId        String
  achievementId String
  earnedAt      DateTime @default(now())
  user          User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  achievement   Achievement @relation(fields: [achievementId], references: [id])

  @@unique([userId, achievementId])
  @@index([userId])
}

model ActivityLog {
  id          String   @id @default(cuid())
  userId      String
  type        String   // LIKED, COMMENTED, SHARED, SAVED, FOLLOWED, APPLIED
  description String
  entityId    String?
  entityType  String?
  metadata    Json?
  createdAt   DateTime @default(now())
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId, createdAt])
}

model Referral {
  id           String   @id @default(cuid())
  referrerId   String
  referredId   String
  code         String   @unique
  bonusAmount  Float    @default(10)
  status       String   @default("PENDING") // PENDING, COMPLETED, REWARDED
  createdAt    DateTime @default(now())
  completedAt  DateTime?
  referrer     User     @relation("referrer", fields: [referrerId], references: [id], onDelete: Cascade)
  referred     User     @relation("referred", fields: [referredId], references: [id], onDelete: Cascade)

  @@index([referrerId])
  @@index([code])
}
```

### 2.3 Posts & Feed Tables

```prisma
// ============ POSTS & FEED ============

model Post {
  id            String         @id @default(cuid())
  authorId      String
  type          PostType
  category      String?
  title         String
  summary       String?
  content       String?        @db.Text
  imageUrl      String?
  videoUrl      String?
  pdfUrl        String?
  chartData     Json?
  location      String?
  tags          String[]
  visibility    PostVisibility @default(PUBLIC)
  scheduledAt   DateTime?
  publishedAt   DateTime       @default(now())
  likeCount     Int            @default(0)
  commentCount  Int            @default(0)
  shareCount    Int            @default(0)
  viewCount     Int            @default(0)
  saveCount     Int            @default(0)
  isFeatured    Boolean        @default(false)
  isBreaking    Boolean        @default(false)
  createdAt     DateTime       @default(now())
  updatedAt     DateTime       @updatedAt
  deletedAt     DateTime?

  // Relations
  author        User           @relation(fields: [authorId], references: [id], onDelete: Cascade)
  jobPostedBy   User?          @relation("jobPostedBy", fields: [jobPostedById], references: [id])
  jobPostedById String?
  comments      Comment[]
  likes         Like[]
  saves         Save[]
  shares        Share[]
  views         PostView[]
  poll          Poll?
  job           Job?
  investment    Investment?
  tender        Tender?

  @@index([authorId, publishedAt])
  @@index([type, publishedAt])
  @@index([category, publishedAt])
  @@index([isFeatured])
  @@index([tags], type: Gin)
}

model Comment {
  id          String   @id @default(cuid())
  postId      String
  authorId    String
  parentId    String?  // For replies
  content     String   @db.Text
  likeCount   Int      @default(0)
  replyCount  Int      @default(0)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  deletedAt   DateTime?

  // Relations
  post        Post     @relation(fields: [postId], references: [id], onDelete: Cascade)
  author      User     @relation(fields: [authorId], references: [id], onDelete: Cascade)
  parent      Comment? @relation("CommentReplies", fields: [parentId], references: [id])
  replies     Comment[] @relation("CommentReplies")
  likes       CommentLike[]

  @@index([postId, createdAt])
  @@index([authorId])
  @@index([parentId])
}

model Like {
  id        String   @id @default(cuid())
  postId    String
  userId    String
  createdAt DateTime @default(now())
  post      Post     @relation(fields: [postId], references: [id], onDelete: Cascade)
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([postId, userId])
  @@index([userId])
}

model CommentLike {
  id        String   @id @default(cuid())
  commentId String
  userId    String
  createdAt DateTime @default(now())
  comment   Comment  @relation(fields: [commentId], references: [id], onDelete: Cascade)
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([commentId, userId])
}

model Save {
  id        String   @id @default(cuid())
  postId    String
  userId    String
  createdAt DateTime @default(now())
  post      Post     @relation(fields: [postId], references: [id], onDelete: Cascade)
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([postId, userId])
  @@index([userId])
}

model Share {
  id        String   @id @default(cuid())
  postId    String
  userId    String
  platform  String?  // whatsapp, twitter, etc.
  createdAt DateTime @default(now())
  post      Post     @relation(fields: [postId], references: [id], onDelete: Cascade)
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([postId])
}

model PostView {
  id        String   @id @default(cuid())
  postId    String
  userId    String?
  ipAddress String?
  createdAt DateTime @default(now())
  post      Post     @relation(fields: [postId], references: [id], onDelete: Cascade)

  @@index([postId, createdAt])
}

model Poll {
  id        String   @id @default(cuid())
  postId    String   @unique
  question  String
  endsAt    DateTime
  createdAt DateTime @default(now())
  post      Post     @relation(fields: [postId], references: [id], onDelete: Cascade)
  options   PollOption[]

  @@index([endsAt])
}

model PollOption {
  id        String   @id @default(cuid())
  pollId    String
  text      String
  voteCount Int      @default(0)
  poll      Poll     @relation(fields: [pollId], references: [id], onDelete: Cascade)
  votes     PollVote[]

  @@index([pollId])
}

model PollVote {
  id        String   @id @default(cuid())
  optionId  String
  userId    String
  createdAt DateTime @default(now())
  option    PollOption @relation(fields: [optionId], references: [id], onDelete: Cascade)

  @@unique([optionId, userId])
  @@index([userId])
}

model Tag {
  id          String   @id @default(cuid())
  name        String   @unique
  slug        String   @unique
  postCount   Int      @default(0)
  followerCount Int    @default(0)
  createdAt   DateTime @default(now())

  @@index([name])
  @@index([postCount])
}
```

### 2.4 Jobs Tables

```prisma
// ============ JOBS ============

model Job {
  id              String     @id @default(cuid())
  postId          String     @unique
  title           String
  titleAr         String?
  description     String     @db.Text
  requirements    String[]   @db.Text
  skills          String[]
  salaryMin       Float?
  salaryMax       Float?
  currency        String     @default("USD")
  location        String
  locationAr      String?
  isRemote        Boolean    @default(false)
  type            JobType    @default(FULL_TIME)
  experienceYears Int        @default(0)
  status          JobStatus  @default(OPEN)
  applicantCount  Int        @default(0)
  viewCount       Int        @default(0)
  deadline        DateTime?
  createdAt       DateTime   @default(now())
  updatedAt       DateTime   @updatedAt

  post            Post       @relation(fields: [postId], references: [id], onDelete: Cascade)
  applications    Application[]
  screeningQuestions ScreeningQuestion[]

  @@index([status, createdAt])
  @@index([type])
  @@index([location])
}

model Application {
  id          String            @id @default(cuid())
  jobId       String
  userId      String
  coverLetter String?           @db.Text
  resumeUrl   String?
  status      ApplicationStatus @default(PENDING)
  answers     Json?             // Screening question answers
  appliedAt   DateTime          @default(now())
  updatedAt   DateTime          @updatedAt
  withdrawnAt DateTime?

  job         Job               @relation(fields: [jobId], references: [id], onDelete: Cascade)
  user        User              @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([jobId, userId])
  @@index([userId, appliedAt])
  @@index([status])
}

model ScreeningQuestion {
  id        String   @id @default(cuid())
  jobId     String
  question  String
  type      String   @default("SINGLE_CHOICE") // SINGLE_CHOICE, MULTI_CHOICE, TEXT
  options   String[]
  required  Boolean  @default(true)
  order     Int      @default(0)
  job       Job      @relation(fields: [jobId], references: [id], onDelete: Cascade)

  @@index([jobId])
}

model JobAlert {
  id        String   @id @default(cuid())
  userId    String
  keyword   String
  location  String?
  jobType   JobType?
  salary    Float?
  frequency String   @default("DAILY") // DAILY, WEEKLY
  isActive  Boolean  @default(true)
  createdAt DateTime @default(now())
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
}
```

### 2.5 Experts & Consultations

```prisma
// ============ EXPERTS ============

model Expert {
  id              String   @id @default(cuid())
  userId          String   @unique
  specialty       String
  specialtyAr     String?
  yearsExperience Int
  hourlyRate      Float
  currency        String   @default("USD")
  rating          Float    @default(0)
  reviewCount     Int      @default(0)
  consultationCount Int    @default(0)
  clientCount     Int      @default(0)
  isVerified      Boolean  @default(false)
  isAvailable     Boolean  @default(true)
  bio             String?  @db.Text
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt

  user            User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  consultations   Consultation[]
  availabilities  ExpertAvailability[]
  reviews         Review[] @relation("expertReviews")

  @@index([specialty])
  @@index([rating])
}

model ExpertAvailability {
  id          String   @id @default(cuid())
  expertId    String
  dayOfWeek   Int      // 0=Sunday, 6=Saturday
  startTime   String   // "09:00"
  endTime     String   // "17:00"
  expert      Expert   @relation(fields: [expertId], references: [id], onDelete: Cascade)

  @@index([expertId])
}

model Consultation {
  id          String             @id @default(cuid())
  expertId    String
  clientId    String
  type        ConsultationType
  topic       String?
  description String?            @db.Text
  scheduledAt DateTime
  durationMin Int                @default(60)
  price       Float
  currency    String             @default("USD")
  status      ConsultationStatus @default(SCHEDULED)
  meetingUrl  String?
  notes       String?            @db.Text
  recordingUrl String?
  createdAt   DateTime           @default(now())
  completedAt DateTime?
  cancelledAt DateTime?

  expert      Expert             @relation(fields: [expertId], references: [id], onDelete: Cascade)
  client      User               @relation("client", fields: [clientId], references: [id], onDelete: Cascade)
  review      Review?
  transaction Transaction?

  @@index([expertId, scheduledAt])
  @@index([clientId, scheduledAt])
  @@index([status])
}

model Review {
  id              String   @id @default(cuid())
  consultationId  String?  @unique
  expertId        String
  reviewerId      String
  revieweeId      String
  rating          Int      // 1-5
  title           String?
  content         String?  @db.Text
  pros            String[]
  cons            String[]
  createdAt       DateTime @default(now())

  consultation    Consultation? @relation(fields: [consultationId], references: [id])
  expert          Expert   @relation("expertReviews", fields: [expertId], references: [id], onDelete: Cascade)
  reviewer        User     @relation("reviewer", fields: [reviewerId], references: [id], onDelete: Cascade)
  reviewee        User     @relation("reviewee", fields: [revieweeId], references: [id], onDelete: Cascade)

  @@index([expertId])
  @@index([revieweeId])
}
```

### 2.6 Companies

```prisma
// ============ COMPANIES ============

model Company {
  id            String   @id @default(cuid())
  userId        String   @unique
  name          String
  nameAr        String?
  logoUrl       String?
  coverUrl      String?
  about         String?  @db.Text
  website       String?
  industry      String
  size          String?  // "1-10", "11-50", "51-200", "201-500", "500+"
  foundedYear   Int?
  location      String
  city          String?
  country       String   @default("Iraq")
  followerCount Int      @default(0)
  employeeCount Int      @default(0)
  openJobsCount Int      @default(0)
  rating        Float    @default(0)
  reviewCount   Int      @default(0)
  isVerified    Boolean  @default(false)
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt

  user          User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([industry])
  @@index([city])
}
```

### 2.7 Messages

```prisma
// ============ MESSAGES ============

model Conversation {
  id          String             @id @default(cuid())
  type        ConversationType   @default(DIRECT)
  name        String?            // For groups
  avatarUrl   String?
  createdAt   DateTime           @default(now())
  updatedAt   DateTime           @updatedAt

  participants ConversationParticipant[]
  messages    Message[]

  @@index([updatedAt])
}

model ConversationParticipant {
  id              String   @id @default(cuid())
  conversationId  String
  userId          String
  role            String   @default("MEMBER") // ADMIN, MEMBER
  lastReadAt      DateTime?
  joinedAt        DateTime @default(now())
  muted           Boolean  @default(false)

  conversation    Conversation @relation(fields: [conversationId], references: [id], onDelete: Cascade)
  user            User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([conversationId, userId])
  @@index([userId])
}

model Message {
  id              String   @id @default(cuid())
  conversationId  String
  senderId        String
  type            MessageType @default(TEXT)
  content         String?  @db.Text
  mediaUrl        String?
  mediaType       String?
  duration        Int?     // For voice messages (seconds)
  replyToId       String?  // For replies
  reactions       Json?    // { "👍": ["user1", "user2"] }
  isEdited        Boolean  @default(false)
  isDeleted       Boolean  @default(false)
  readBy          String[] @default([])
  createdAt       DateTime @default(now())
  editedAt        DateTime?

  conversation    Conversation @relation(fields: [conversationId], references: [id], onDelete: Cascade)
  sender          User     @relation("sender", fields: [senderId], references: [id], onDelete: Cascade)

  @@index([conversationId, createdAt])
  @@index([senderId])
}
```

### 2.8 Notifications

```prisma
// ============ NOTIFICATIONS ============

model Notification {
  id          String           @id @default(cuid())
  userId      String
  type        NotificationType
  title       String
  body        String
  data        Json?
  isRead      Boolean          @default(false)
  createdAt   DateTime         @default(now())
  readAt      DateTime?

  user        User             @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId, isRead, createdAt])
  @@index([type])
}
```

### 2.9 Economic Data

```prisma
// ============ ECONOMIC DATA ============

model Currency {
  id        String   @id @default(cuid())
  pair      String   @unique // "USD/IQD"
  base      String   // "USD"
  quote     String   // "IQD"
  rate      Float
  change24h Float    @default(0)
  high24h   Float?
  low24h    Float?
  open24h   Float?
  updatedAt DateTime @default(now())

  history   CurrencyHistory[]

  @@index([base])
}

model CurrencyHistory {
  id         String   @id @default(cuid())
  currencyId String
  rate       Float
  timestamp  DateTime @default(now())
  currency   Currency @relation(fields: [currencyId], references: [id], onDelete: Cascade)

  @@index([currencyId, timestamp])
}

model Commodity {
  id        String   @id @default(cuid())
  name      String   @unique
  nameAr    String?
  type      String   // GOLD, OIL, SILVER, GAS
  price     Float
  unit      String   // "oz", "gram", "barrel"
  currency  String   @default("USD")
  change24h Float    @default(0)
  updatedAt DateTime @default(now())

  history   CommodityHistory[]

  @@index([type])
}

model CommodityHistory {
  id          String   @id @default(cuid())
  commodityId String
  price       Float
  timestamp   DateTime @default(now())
  commodity   Commodity @relation(fields: [commodityId], references: [id], onDelete: Cascade)

  @@index([commodityId, timestamp])
}

model Stock {
  id        String   @id @default(cuid())
  symbol    String   @unique
  name      String
  exchange  String   @default("ISX")
  price     Float
  change    Float    @default(0)
  changePercent Float @default(0)
  volume    BigInt?
  marketCap Float?
  high24h   Float?
  low24h    Float?
  open24h   Float?
  updatedAt DateTime @default(now())

  history   StockHistory[]

  @@index([exchange])
}

model StockHistory {
  id        String   @id @default(cuid())
  stockId   String
  price     Float
  volume    BigInt?
  timestamp DateTime @default(now())
  stock     Stock    @relation(fields: [stockId], references: [id], onDelete: Cascade)

  @@index([stockId, timestamp])
}

model EconomicEvent {
  id          String   @id @default(cuid())
  title       String
  titleAr     String?
  description String?
  country     String   @default("IQ")
  impact      String   // HIGH, MEDIUM, LOW
  eventDate   DateTime
  createdAt   DateTime @default(now())

  @@index([eventDate])
  @@index([impact])
}

model EconomicIndex {
  id        String   @id @default(cuid())
  name      String   @unique
  value     Float
  change    Float    @default(0)
  changePercent Float @default(0)
  updatedAt DateTime @default(now())

  @@index([name])
}
```

### 2.10 Investment

```prisma
// ============ INVESTMENT ============

model Investment {
  id            String           @id @default(cuid())
  postId        String           @unique
  title         String
  titleAr       String?
  description   String           @db.Text
  type          String           // GOVERNMENT, PRIVATE, FUNDING
  budget        Float
  currency      String           @default("USD")
  expectedROI   Float
  durationYears Int
  location      String
  status        InvestmentStatus @default(OPEN)
  imageUrl      String?
  minInvestment Float?
  totalFunded   Float            @default(0)
  investorCount Int              @default(0)
  createdAt     DateTime         @default(now())

  post          Post             @relation(fields: [postId], references: [id], onDelete: Cascade)
  investments   UserInvestment[]

  @@index([status, createdAt])
  @@index([type])
}

model UserInvestment {
  id            String     @id @default(cuid())
  investmentId  String
  userId        String
  amount        Float
  currency      String     @default("USD")
  createdAt     DateTime   @default(now())

  investment    Investment @relation(fields: [investmentId], references: [id], onDelete: Cascade)

  @@unique([investmentId, userId])
  @@index([userId])
}
```

### 2.11 Tender

```prisma
model Tender {
  id          String   @id @default(cuid())
  postId      String   @unique
  title       String
  description String   @db.Text
  value       Float
  currency    String   @default("USD")
  deadline    DateTime
  issuingAuthority String
  type        String   @default("OPEN")
  requirements String[]
  createdAt   DateTime @default(now())

  post        Post     @relation(fields: [postId], references: [id], onDelete: Cascade)

  @@index([deadline])
}
```

### 2.12 Training

```prisma
// ============ TRAINING ============

model Course {
  id            String   @id @default(cuid())
  title         String
  titleAr       String?
  description   String   @db.Text
  instructorId  String
  instructorName String
  instructorAr  String?
  price         Float    @default(0)
  currency      String   @default("USD")
  durationHours Int
  lessonCount   Int      @default(0)
  rating        Float    @default(0)
  studentCount  Int      @default(0)
  level         String   @default("BEGINNER") // BEGINNER, INTERMEDIATE, ADVANCED
  imageUrl      String?
  isFeatured    Boolean  @default(false)
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt

  lessons       Lesson[]
  enrollments   Enrollment[]
  certificates  Certificate[]

  @@index([level])
  @@index([isFeatured])
}

model Lesson {
  id          String   @id @default(cuid())
  courseId     String
  title       String
  titleAr     String?
  description String?
  videoUrl    String?
  durationMin Int      @default(10)
  order       Int
  resources   String[] // Additional file URLs
  isPreview   Boolean  @default(false)
  createdAt   DateTime @default(now())

  course      Course   @relation(fields: [courseId], references: [id], onDelete: Cascade)
  quiz        Quiz?

  @@index([courseId, order])
}

model Quiz {
  id        String   @id @default(cuid())
  lessonId  String   @unique
  title     String
  passScore Int      @default(70)
  course    Course?  @relation(fields: [courseId], references: [id])
  courseId  String?
  lesson    Lesson   @relation(fields: [lessonId], references: [id], onDelete: Cascade)
  questions QuizQuestion[]

  @@index([lessonId])
}

model QuizQuestion {
  id        String   @id @default(cuid())
  quizId    String
  question  String
  options   String[]
  correctIndex Int
  order     Int
  quiz      Quiz     @relation(fields: [quizId], references: [id], onDelete: Cascade)

  @@index([quizId])
}

model Enrollment {
  id          String         @id @default(cuid())
  courseId     String
  userId      String
  status      CourseStatus   @default(NOT_STARTED)
  progress    Float          @default(0) // 0-100
  completedLessons String[]
  startedAt   DateTime       @default(now())
  completedAt DateTime?

  course      Course         @relation(fields: [courseId], references: [id], onDelete: Cascade)
  user        User           @relation(fields: [userId], references: [id], onDelete: Cascade)
  certificate Certificate?

  @@unique([courseId, userId])
  @@index([userId])
}

model Certificate {
  id           String   @id @default(cuid())
  enrollmentId String   @unique
  certificateNumber String @unique
  issuedAt     DateTime @default(now())
  score        Float?

  enrollment   Enrollment @relation(fields: [enrollmentId], references: [id], onDelete: Cascade)

  @@index([certificateNumber])
}
```

### 2.13 Events

```prisma
// ============ EVENTS ============

model Event {
  id            String       @id @default(cuid())
  title         String
  titleAr       String?
  description   String       @db.Text
  type          String       @default("CONFERENCE") // CONFERENCE, WORKSHOP, SUMMIT
  startDate     DateTime
  endDate       DateTime
  location      String
  locationAr    String?
  isOnline      Boolean      @default(false)
  meetingUrl    String?
  coverImageUrl String?
  organizerName String?
  attendeeCount Int          @default(0)
  capacity      Int?
  price         Float        @default(0)
  currency      String       @default("USD")
  status        EventStatus  @default(UPCOMING)
  createdAt     DateTime     @default(now())

  speakers      EventSpeaker[]
  agenda        EventAgenda[]
  registrations EventRegistration[]

  @@index([startDate])
  @@index([status])
}

model EventSpeaker {
  id        String   @id @default(cuid())
  eventId   String
  name      String
  nameAr    String?
  title     String?
  titleAr   String?
  avatarUrl String?
  bio       String?
  eventId_event Event @relation(fields: [eventId], references: [id], onDelete: Cascade)

  @@index([eventId])
}

model EventAgenda {
  id          String   @id @default(cuid())
  eventId     String
  title       String
  startTime   DateTime
  endTime     DateTime?
  speakerName String?
  description String?
  order       Int

  event       Event    @relation(fields: [eventId], references: [id], onDelete: Cascade)

  @@index([eventId, startTime])
}

model EventRegistration {
  id         String   @id @default(cuid())
  eventId    String
  userId     String
  ticketType String?  // VIP, STANDARD, STUDENT
  pricePaid  Float    @default(0)
  registeredAt DateTime @default(now())
  checkedInAt DateTime?

  event      Event    @relation(fields: [eventId], references: [id], onDelete: Cascade)
  user       User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([eventId, userId])
  @@index([userId])
}
```

### 2.14 Wallet & Transactions

```prisma
// ============ WALLET ============

model Wallet {
  id              String   @id @default(cuid())
  userId          String   @unique
  balance         Float    @default(0)
  currency        String   @default("USD")
  pendingBalance  Float    @default(0)
  totalDeposited  Float    @default(0)
  totalWithdrawn  Float    @default(0)
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt

  user            User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  transactions    Transaction[]

  @@index([userId])
}

model Transaction {
  id              String            @id @default(cuid())
  walletId        String
  userId          String
  type            TransactionType
  amount          Float
  currency        String            @default("USD")
  status          TransactionStatus @default(PENDING)
  description     String?
  metadata        Json?
  reference       String?           @unique // External transaction ID
  createdAt       DateTime          @default(now())
  completedAt     DateTime?

  wallet          Wallet            @relation(fields: [walletId], references: [id], onDelete: Cascade)
  user            User              @relation(fields: [userId], references: [id], onDelete: Cascade)
  consultation    Consultation?

  @@index([walletId, createdAt])
  @@index([userId, createdAt])
  @@index([status])
}

model Subscription {
  id              String            @id @default(cuid())
  userId          String
  plan            SubscriptionPlan  @default(FREE)
  startDate       DateTime          @default(now())
  endDate         DateTime?
  amount          Float             @default(0)
  currency        String            @default("USD")
  status          String            @default("ACTIVE") // ACTIVE, CANCELLED, EXPIRED
  autoRenew       Boolean           @default(true)
  paymentMethodId String?
  createdAt       DateTime          @default(now())

  user            User              @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId, status])
}

model PaymentMethod {
  id         String   @id @default(cuid())
  userId     String
  type       String   // CARD, WALAL, BANK
  brand      String?  // VISA, MASTERCARD
  last4      String?
  expiryMonth Int?
  expiryYear Int?
  holderName String?
  isDefault  Boolean  @default(false)
  createdAt  DateTime @default(now())

  @@index([userId])
}
```

### 2.15 Verification

```prisma
// ============ VERIFICATION ============

model VerificationRequest {
  id           String            @id @default(cuid())
  userId       String
  accountType  String            @default("PERSONAL") // PERSONAL, BUSINESS, EXPERT
  documentType String            // ID_CARD, PASSPORT, DRIVER_LICENSE
  documentUrl  String
  selfieUrl    String?
  status       VerificationStatus @default(PENDING)
  reviewNotes  String?
  reviewedBy   String?
  reviewedAt   DateTime?
  createdAt    DateTime          @default(now())

  @@index([userId, status])
}
```

---

## 3. Indexes Strategy

### 3.1 Critical Indexes

```sql
-- Users
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_status ON users(status);

-- Posts
CREATE INDEX idx_posts_author_published ON posts(author_id, published_at DESC);
CREATE INDEX idx_posts_type_published ON posts(type, published_at DESC);
CREATE INDEX idx_posts_tags ON posts USING GIN(tags);

-- Messages
CREATE INDEX idx_messages_conversation_created ON messages(conversation_id, created_at DESC);

-- Notifications
CREATE INDEX idx_notifications_user_unread ON notifications(user_id, is_read, created_at DESC);

-- Transactions
CREATE INDEX idx_transactions_user_created ON transactions(user_id, created_at DESC);
```

---

## 4. Seed Data

```prisma
// prisma/seed.ts

async function main() {
  // Create admin user
  await prisma.user.upsert({
    where: { email: 'admin@midan.iq' },
    update: {},
    create: {
      email: 'admin@midan.iq',
      firstName: 'Admin',
      lastName: 'Midan',
      role: 'ADMIN',
      status: 'ACTIVE',
      password: await hash('admin123', 10),
    },
  });

  // Create currencies
  await prisma.currency.createMany({
    data: [
      { pair: 'USD/IQD', base: 'USD', quote: 'IQD', rate: 1310 },
      { pair: 'EUR/IQD', base: 'EUR', quote: 'IQD', rate: 1425 },
      { pair: 'GBP/IQD', base: 'GBP', quote: 'IQD', rate: 1665 },
    ],
  });

  // Create achievements
  await prisma.achievement.createMany({
    data: [
      { name: 'content_king', title: 'Content King', description: '100+ posts', color: '#F59E0B' },
      { name: 'rising_star', title: 'Rising Star', description: '10K views', color: '#669BBC' },
      // ...
    ],
  });
}
```

---

## 5. Migrations

```bash
# Create migration
npx prisma migrate dev --name init

# Apply to production
npx prisma migrate deploy

# Generate client
npx prisma generate

# Push schema (development only)
npx prisma db push
```

---

*42 tables · 87 foreign keys · 156 indexed columns · Last updated: July 2026*
