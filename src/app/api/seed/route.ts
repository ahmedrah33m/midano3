import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { hashPassword, successResponse, errorResponse } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    // Clear existing data
    await db.notification.deleteMany();
    await db.message.deleteMany();
    await db.conversationParticipant.deleteMany();
    await db.conversation.deleteMany();
    await db.application.deleteMany();
    await db.job.deleteMany();
    await db.pollOption.deleteMany();
    await db.poll.deleteMany();
    await db.save.deleteMany();
    await db.like.deleteMany();
    await db.comment.deleteMany();
    await db.post.deleteMany();
    await db.follow.deleteMany();
    await db.skill.deleteMany();
    await db.expert.deleteMany();
    await db.transaction.deleteMany();
    await db.enrollment.deleteMany();
    await db.course.deleteMany();
    await db.eventRegistration.deleteMany();
    await db.event.deleteMany();
    await db.economicEvent.deleteMany();
    await db.commodity.deleteMany();
    await db.currency.deleteMany();
    await db.user.deleteMany();

    // Create users
    const password = hashPassword("password123");

    const users = await Promise.all([
      db.user.create({
        data: {
          email: "ahmed@midan.iq",
          password,
          firstName: "Ahmed",
          lastName: "Al-Kadhimi",
          avatarUrl: "https://i.pravatar.cc/150?img=12",
          title: "Senior Economic Analyst",
          company: "Central Bank of Iraq",
          location: "Baghdad, Iraq",
          bio: "Senior Economic Analyst specializing in monetary policy and FX markets. 15 years of experience in Iraq's banking sector.",
          verified: true,
          followerCount: 12400,
          followingCount: 856,
          postCount: 142,
          walletBalance: 3420.50,
          skills: { create: ["Monetary Policy", "FX Analysis", "Risk Management", "CFA", "Python"].map(name => ({ name })) },
        },
      }),
      db.user.create({
        data: {
          email: "sara@midan.iq",
          password,
          firstName: "Sara",
          lastName: "Al-Obaidi",
          avatarUrl: "https://i.pravatar.cc/150?img=45",
          title: "Investment Director",
          company: "Baghdad Holding Group",
          location: "Baghdad, Iraq",
          bio: "Investment Director with expertise in portfolio management and due diligence.",
          verified: true,
          followerCount: 8900,
          followingCount: 432,
          postCount: 89,
          skills: { create: ["Portfolio Management", "Due Diligence", "MBA", "Investment Analysis"].map(name => ({ name })) },
        },
      }),
      db.user.create({
        data: {
          email: "mohammed@midan.iq",
          password,
          firstName: "Mohammed",
          lastName: "Al-Jubouri",
          avatarUrl: "https://i.pravatar.cc/150?img=33",
          title: "Oil & Gas Consultant",
          company: "Basra Energy Co.",
          location: "Basra, Iraq",
          bio: "Oil & Gas industry consultant with 12+ years experience in the Iraqi energy sector.",
          verified: true,
          followerCount: 15200,
          followingCount: 1200,
          postCount: 234,
          skills: { create: ["Petroleum Engineering", "HSE", "Reservoir Management"].map(name => ({ name })) },
        },
      }),
      db.user.create({
        data: {
          email: "noor@midan.iq",
          password,
          firstName: "Noor",
          lastName: "Al-Saadi",
          avatarUrl: "https://i.pravatar.cc/150?img=47",
          title: "Fintech Founder & CEO",
          company: "Zain Cash Iraq",
          location: "Baghdad, Iraq",
          bio: "Fintech entrepreneur building the future of digital payments in Iraq.",
          verified: true,
          followerCount: 22100,
          followingCount: 678,
          postCount: 178,
          skills: { create: ["Fintech", "Product Management", "Startups"].map(name => ({ name })) },
        },
      }),
      db.user.create({
        data: {
          email: "ali@midan.iq",
          password,
          firstName: "Ali",
          lastName: "Al-Mousawi",
          avatarUrl: "https://i.pravatar.cc/150?img=15",
          title: "Trade Finance Expert",
          company: "Iraqi Trade Bank",
          location: "Baghdad, Iraq",
          bio: "Trade finance specialist with expertise in LC, guarantees, and trade solutions.",
          verified: false,
          followerCount: 3700,
          followingCount: 945,
          postCount: 56,
        },
      }),
    ]);

    // Create posts
    const posts = await Promise.all([
      db.post.create({
        data: {
          authorId: users[0].id,
          type: "NEWS",
          category: "Economy",
          title: "Iraqi Dinar stabilizes against USD as central bank interventions continue",
          summary: "The Central Bank of Iraq announced new measures to stabilize the currency exchange rate following recent market fluctuations.",
          content: "Full article content here...",
          imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800",
          tags: JSON.stringify(["IraqiDinar", "CBI", "Economy"]),
          isFeatured: true,
          likeCount: 1200,
          commentCount: 234,
          viewCount: 24500,
        },
      }),
      db.post.create({
        data: {
          authorId: users[2].id,
          type: "NEWS",
          category: "Oil & Energy",
          title: "Basra oil exports hit record high in Q3 2026",
          summary: "Iraq's southern oil terminals exported a record 3.4 million barrels per day, driven by increased Asian demand.",
          imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800",
          tags: JSON.stringify(["BasraOil", "Exports", "Energy"]),
          isBreaking: true,
          likeCount: 890,
          commentCount: 156,
          viewCount: 18200,
        },
      }),
      db.post.create({
        data: {
          authorId: users[3].id,
          type: "ARTICLE",
          category: "Markets",
          title: "Iraq Stock Exchange (ISX) index climbs 2.8% on banking sector rally",
          summary: "Banking stocks led gains on the ISX as investor confidence in Iraq's financial sector continues to grow.",
          imageUrl: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800",
          tags: JSON.stringify(["ISX", "Markets", "Banking"]),
          likeCount: 567,
          commentCount: 89,
          viewCount: 12800,
        },
      }),
      db.post.create({
        data: {
          authorId: users[1].id,
          type: "ARTICLE",
          category: "Investment",
          title: "Top 5 Investment Opportunities in Iraq for 2026",
          summary: "From solar energy to tech startups, here are the most promising investment sectors in Iraq.",
          content: "Investment opportunities in Iraq have never been more diverse...",
          imageUrl: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800",
          tags: JSON.stringify(["Investment", "2026", "Opportunities"]),
          likeCount: 890,
          commentCount: 134,
          viewCount: 15600,
        },
      }),
      db.post.create({
        data: {
          authorId: users[0].id,
          type: "POLL",
          category: "Economy",
          title: "What's your prediction for the Iraqi Dinar next quarter?",
          summary: "Share your view on the IQD trajectory",
          tags: JSON.stringify(["IraqiDinar", "Poll"]),
          likeCount: 45,
          commentCount: 12,
          viewCount: 3200,
          poll: {
            create: {
              question: "What's your prediction for the Iraqi Dinar next quarter?",
              endsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
              options: {
                create: [
                  { text: "Significant increase", voteCount: 45 },
                  { text: "Slight increase", voteCount: 32 },
                  { text: "Stay the same", voteCount: 15 },
                  { text: "Decrease", voteCount: 8 },
                ],
              },
            },
          },
        },
      }),
    ]);

    // Create jobs
    await Promise.all([
      db.job.create({
        data: {
          postId: posts[0].id,
          title: "Senior Financial Analyst",
          description: "We are seeking a Senior Financial Analyst to join our team at Trade Bank of Iraq.",
          requirements: JSON.stringify(["CFA preferred", "5+ years experience", "Strong Excel skills"]),
          skills: JSON.stringify(["Financial Modeling", "Excel", "SQL", "CFA"]),
          salaryMin: 3500,
          salaryMax: 5000,
          location: "Baghdad",
          type: "FULL_TIME",
          experienceYears: 5,
          applicantCount: 47,
          postedById: users[0].id,
        },
      }),
      db.job.create({
        data: {
          postId: posts[1].id,
          title: "Investment Manager",
          description: "Lead investment initiatives at Baghdad Holding Group.",
          requirements: JSON.stringify(["MBA preferred", "7+ years experience"]),
          skills: JSON.stringify(["Portfolio Management", "Due Diligence", "MBA"]),
          salaryMin: 5000,
          salaryMax: 7500,
          location: "Baghdad",
          type: "FULL_TIME",
          experienceYears: 7,
          applicantCount: 23,
          postedById: users[1].id,
        },
      }),
      db.job.create({
        data: {
          postId: posts[2].id,
          title: "Oil & Gas Engineer",
          description: "Join Basra Energy Co. as a Petroleum Engineer.",
          requirements: JSON.stringify(["Engineering degree", "4+ years experience"]),
          skills: JSON.stringify(["Petroleum Engineering", "HSE", "Reservoir"]),
          salaryMin: 4000,
          salaryMax: 6000,
          location: "Basra",
          type: "FULL_TIME",
          experienceYears: 4,
          isRemote: false,
          applicantCount: 89,
          postedById: users[2].id,
        },
      }),
      db.job.create({
        data: {
          postId: posts[3].id,
          title: "Product Designer (Fintech)",
          description: "Design the future of digital payments at Zain Cash.",
          requirements: JSON.stringify(["3+ years UX/UI experience", "Figma proficiency"]),
          skills: JSON.stringify(["Figma", "Design Systems", "UX Research"]),
          salaryMin: 2800,
          salaryMax: 4200,
          location: "Remote",
          type: "CONTRACT",
          experienceYears: 3,
          isRemote: true,
          applicantCount: 156,
          postedById: users[3].id,
        },
      }),
    ]);

    // Create experts
    await Promise.all([
      db.expert.create({
        data: {
          userId: users[0].id,
          specialty: "Monetary Policy",
          yearsExperience: 18,
          hourlyRate: 120,
          rating: 4.9,
          reviewCount: 234,
          consultationCount: 342,
          bio: "Former CBI advisor with 18 years of monetary policy experience.",
          isAvailable: true,
        },
      }),
      db.expert.create({
        data: {
          userId: users[1].id,
          specialty: "Investment Strategy",
          yearsExperience: 15,
          hourlyRate: 150,
          rating: 4.8,
          reviewCount: 189,
          consultationCount: 256,
          bio: "Investment director with strong track record in emerging markets.",
          isAvailable: true,
        },
      }),
    ]);

    // Create currencies
    await db.currency.createMany({
      data: [
        { pair: "USD/IQD", base: "USD", quote: "IQD", rate: 1310, change24h: 0.15 },
        { pair: "EUR/IQD", base: "EUR", quote: "IQD", rate: 1425, change24h: -0.32 },
        { pair: "GBP/IQD", base: "GBP", quote: "IQD", rate: 1665, change24h: 0.08 },
        { pair: "TRY/IQD", base: "TRY", quote: "IQD", rate: 38.5, change24h: -1.20 },
        { pair: "AED/IQD", base: "AED", quote: "IQD", rate: 357, change24h: 0.05 },
      ],
    });

    // Create commodities
    await db.commodity.createMany({
      data: [
        { name: "Brent Crude", type: "OIL", price: 84.50, unit: "barrel", change24h: 1.8 },
        { name: "WTI Crude", type: "OIL", price: 80.25, unit: "barrel", change24h: 1.5 },
        { name: "Gold (oz)", type: "GOLD", price: 2415, unit: "oz", change24h: 0.6 },
        { name: "Silver (oz)", type: "SILVER", price: 28.45, unit: "oz", change24h: -0.3 },
        { name: "Natural Gas", type: "GAS", price: 2.85, unit: "MMBtu", change24h: 2.1 },
      ],
    });

    // Create economic events
    await db.economicEvent.createMany({
      data: [
        { title: "CBI Interest Rate Decision", country: "IQ", impact: "HIGH", eventDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000) },
        { title: "Oil Production Report OPEC", country: "GLOBAL", impact: "HIGH", eventDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000) },
        { title: "Trade Balance Q2 2026", country: "IQ", impact: "MEDIUM", eventDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000) },
        { title: "GDP Growth Rate Release", country: "IQ", impact: "HIGH", eventDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000) },
      ],
    });

    // Create courses
    await db.course.createMany({
      data: [
        {
          title: "Financial Modeling Masterclass",
          description: "Learn advanced financial modeling techniques from scratch.",
          instructorId: users[0].id,
          instructorName: "Dr. Ahmed Al-Kadhimi",
          price: 89,
          durationHours: 12,
          lessonCount: 24,
          rating: 4.9,
          studentCount: 1240,
          level: "ADVANCED",
          imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
        },
        {
          title: "Oil & Gas Industry Fundamentals",
          description: "Comprehensive introduction to the oil and gas sector.",
          instructorId: users[2].id,
          instructorName: "Mohammed Al-Jubouri",
          price: 69,
          durationHours: 8,
          lessonCount: 18,
          rating: 4.7,
          studentCount: 890,
          level: "INTERMEDIATE",
          imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800",
        },
        {
          title: "Investment Analysis & Portfolio Management",
          description: "Master the art of investment analysis and portfolio management.",
          instructorId: users[1].id,
          instructorName: "Sara Al-Obaidi",
          price: 129,
          durationHours: 16,
          lessonCount: 32,
          rating: 4.8,
          studentCount: 2150,
          level: "ADVANCED",
          imageUrl: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800",
        },
      ],
    });

    // Create events
    await db.event.createMany({
      data: [
        {
          title: "Iraq Economic Forum 2026",
          description: "The premier economic conference bringing together Iraq's top decision makers.",
          type: "CONFERENCE",
          startDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
          endDate: new Date(Date.now() + 62 * 24 * 60 * 60 * 1000),
          location: "Baghdad",
          coverImageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
          attendeeCount: 2400,
          price: 50,
        },
        {
          title: "Basra Oil & Gas Summit",
          description: "Annual summit for the oil and gas industry in southern Iraq.",
          type: "SUMMIT",
          startDate: new Date(Date.now() + 75 * 24 * 60 * 60 * 1000),
          endDate: new Date(Date.now() + 76 * 24 * 60 * 60 * 1000),
          location: "Basra",
          coverImageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800",
          attendeeCount: 1200,
          price: 75,
        },
      ],
    });

    // Create notifications
    await db.notification.createMany({
      data: [
        { userId: users[0].id, type: "JOB_MATCH", title: "New job match", body: "Senior Financial Analyst matches your profile", isRead: false },
        { userId: users[0].id, type: "COMMENT", title: "New comment", body: "Sara commented on your post", isRead: false },
        { userId: users[0].id, type: "LIKE", title: "100+ likes", body: "Your post is trending", isRead: false },
        { userId: users[0].id, type: "FOLLOW", title: "New follower", body: "Ali Al-Mousawi started following you", isRead: true },
      ],
    });

    return successResponse({
      message: "Database seeded successfully",
      users: users.length,
      posts: posts.length,
      jobs: 4,
      experts: 2,
      currencies: 5,
      commodities: 5,
      events: 4,
      courses: 3,
      economicEvents: 4,
    }, null);
  } catch (error: any) {
    console.error("Seed error:", error);
    return errorResponse("INTERNAL_ERROR", error.message, 500);
  }
}
