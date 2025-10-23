import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { MongoClient } from 'mongodb';
import { GoogleGenerativeAI } from '@google/generative-ai';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import nodemailer from 'nodemailer';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// MongoDB connection with fallback to in-memory storage
let db;
let useMockData = false;
const mockDatabase = {
  users: new Map(),
  plans: new Map(),
  attendance: new Map(),
  bookings: new Map(),
  conversations: new Map(),
  messages: new Map()
};

const mongoClient = new MongoClient(process.env.MONGODB_URI || 'mongodb://localhost:27017/godzilla-gym');

mongoClient.connect()
  .then(client => {
    console.log('✅ Connected to MongoDB');
    db = client.db('godzilla-gym');
    useMockData = false;
  })
  .catch(err => {
    console.error('❌ MongoDB connection error:', err);
    console.log('⚠️  Using in-memory storage (mock data mode)');
    useMockData = true;
  });

// Gemini AI setup
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'demo-key');

// Email transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// ==================== ROUTES ====================

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Godzilla Gym API is running' });
});

// ==================== USER ROUTES ====================

// Get user profile
app.get('/api/users/:uid', async (req, res) => {
  try {
    if (useMockData) {
      const user = mockDatabase.users.get(req.params.uid);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      return res.json(user);
    }
    
    const user = await db.collection('users').findOne({ uid: req.params.uid });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create user profile
app.post('/api/users', async (req, res) => {
  try {
    const userData = {
      ...req.body,
      createdAt: new Date(),
      role: req.body.role || 'member'
    };
    
    if (useMockData) {
      mockDatabase.users.set(userData.uid, userData);
      console.log('✅ User created in mock storage:', userData.email, 'Role:', userData.role);
      return res.status(201).json({ id: userData.uid, ...userData });
    }
    
    const result = await db.collection('users').insertOne(userData);
    res.status(201).json({ id: result.insertedId, ...userData });
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ error: error.message });
  }
});

// Update user profile
app.put('/api/users/:uid', async (req, res) => {
  try {
    if (useMockData) {
      const user = mockDatabase.users.get(req.params.uid);
      if (user) {
        const updatedUser = { ...user, ...req.body, updatedAt: new Date() };
        mockDatabase.users.set(req.params.uid, updatedUser);
        return res.json({ success: true, modified: 1 });
      }
      return res.json({ success: false, modified: 0 });
    }
    
    const result = await db.collection('users').updateOne(
      { uid: req.params.uid },
      { $set: { ...req.body, updatedAt: new Date() } }
    );
    res.json({ success: true, modified: result.modifiedCount });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== AI ROUTES ====================

// Generate AI workout plan
app.post('/api/ai/generate-plan', async (req, res) => {
  try {
    const { goal, experience, age, weight, height, daysPerWeek, duration, equipment, dietaryPreference } = req.body;

    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `Create a comprehensive fitness plan for:
    - Goal: ${goal}
    - Experience: ${experience}
    - Age: ${age}, Weight: ${weight}kg, Height: ${height}cm
    - Training: ${daysPerWeek} days/week, ${duration} min sessions
    - Equipment: ${equipment.join(', ')}
    - Diet: ${dietaryPreference}

    Provide a structured JSON response with:
    1. Workout schedule (days, exercises with sets/reps/rest)
    2. Diet plan (daily calories, macros, 5 meals with items and calories)
    3. 5 practical tips

    Format as valid JSON.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Try to parse JSON from response
    let plan;
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      plan = jsonMatch ? JSON.parse(jsonMatch[0]) : null;
    } catch (e) {
      // Fallback to mock plan if parsing fails
      plan = generateMockPlan(req.body);
    }

    // Save plan to database
    await db.collection('plans').insertOne({
      userId: req.body.userId,
      plan,
      formData: req.body,
      createdAt: new Date()
    });

    res.json({ plan });
  } catch (error) {
    console.error('AI generation error:', error);
    // Return mock plan as fallback
    res.json({ plan: generateMockPlan(req.body) });
  }
});

// Generate AI insight
app.post('/api/ai/insight', async (req, res) => {
  try {
    const { userId, metrics } = req.body;

    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `Analyze this fitness data and provide a motivational weekly summary:
    - Weight: ${metrics.weight}kg
    - Workouts completed: ${metrics.workouts}
    - Sleep: ${metrics.sleep} hours
    
    Provide a 2-3 sentence personalized insight with encouragement and one actionable tip.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const insight = response.text();

    res.json({ insight });
  } catch (error) {
    console.error('AI insight error:', error);
    res.json({ 
      insight: 'Great progress this week! Your consistency is paying off. Consider increasing intensity by 10% in your next workout session.'
    });
  }
});

// Admin AI insights
app.post('/api/ai/admin-insight', async (req, res) => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `Analyze gym business metrics and provide insights:
    ${JSON.stringify(req.body)}
    
    Provide 2-3 key insights and recommendations.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const insights = response.text();

    res.json({ insights });
  } catch (error) {
    res.json({ 
      insights: 'Revenue trending positively. Member engagement is strong. Consider targeted retention campaigns for at-risk members.'
    });
  }
});

// ==================== PLAN ROUTES ====================

// Save plan
app.post('/api/plans/save', async (req, res) => {
  try {
    const result = await db.collection('plans').insertOne({
      ...req.body,
      savedAt: new Date()
    });
    res.json({ success: true, id: result.insertedId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user plans
app.get('/api/plans/:userId', async (req, res) => {
  try {
    const plans = await db.collection('plans')
      .find({ userId: req.params.userId })
      .sort({ createdAt: -1 })
      .toArray();
    res.json(plans);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== CONTACT ROUTE ====================

app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Save to database
    await db.collection('contacts').insertOne({
      name,
      email,
      subject,
      message,
      createdAt: new Date(),
      status: 'new'
    });

    // Send email (if configured)
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER,
        subject: `Contact Form: ${subject}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>From:</strong> ${name} (${email})</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
        `
      });
    }

    res.json({ success: true, message: 'Message received' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== HELPER FUNCTIONS ====================

function generateMockPlan(formData) {
  return {
    workout: {
      schedule: [
        {
          day: 'Monday',
          focus: 'Upper Body',
          exercises: [
            { name: 'Bench Press', sets: 4, reps: '8-10', rest: '90s' },
            { name: 'Rows', sets: 4, reps: '8-10', rest: '90s' },
            { name: 'Shoulder Press', sets: 3, reps: '10-12', rest: '60s' },
            { name: 'Bicep Curls', sets: 3, reps: '12-15', rest: '60s' }
          ]
        },
        {
          day: 'Wednesday',
          focus: 'Lower Body',
          exercises: [
            { name: 'Squats', sets: 4, reps: '8-10', rest: '120s' },
            { name: 'Deadlifts', sets: 4, reps: '6-8', rest: '120s' },
            { name: 'Lunges', sets: 3, reps: '12 each', rest: '60s' },
            { name: 'Calf Raises', sets: 3, reps: '15-20', rest: '45s' }
          ]
        },
        {
          day: 'Friday',
          focus: 'Full Body',
          exercises: [
            { name: 'Pull-ups', sets: 3, reps: '8-10', rest: '90s' },
            { name: 'Push-ups', sets: 3, reps: '15-20', rest: '60s' },
            { name: 'Plank', sets: 3, reps: '60s hold', rest: '60s' },
            { name: 'Burpees', sets: 3, reps: '10-15', rest: '90s' }
          ]
        }
      ]
    },
    diet: {
      dailyCalories: 2400,
      macros: { protein: '170g', carbs: '260g', fats: '70g' },
      meals: [
        {
          name: 'Breakfast',
          time: '7:00 AM',
          items: ['3 eggs', 'Oatmeal', 'Banana', 'Coffee'],
          calories: 550
        },
        {
          name: 'Lunch',
          time: '12:30 PM',
          items: ['Chicken breast', 'Rice', 'Vegetables', 'Olive oil'],
          calories: 700
        },
        {
          name: 'Snack',
          time: '3:30 PM',
          items: ['Protein shake', 'Apple', 'Almonds'],
          calories: 350
        },
        {
          name: 'Dinner',
          time: '7:00 PM',
          items: ['Fish', 'Sweet potato', 'Salad'],
          calories: 650
        },
        {
          name: 'Evening',
          time: '9:00 PM',
          items: ['Greek yogurt', 'Berries'],
          calories: 150
        }
      ]
    },
    tips: [
      'Stay hydrated - drink at least 3L of water daily',
      'Get 7-9 hours of quality sleep each night',
      'Progressive overload - increase weight by 2.5-5% weekly',
      'Track your workouts and nutrition consistently',
      'Listen to your body and take rest days when needed'
    ]
  };
}

// ==================== ATTENDANCE ROUTES ====================

// Get attendance records
app.get('/api/attendance/:uid', async (req, res) => {
  try {
    const { month, year } = req.query;
    const query = { uid: req.params.uid };
    
    if (month && year) {
      const startDate = new Date(year, month - 1, 1);
      const endDate = new Date(year, month, 0);
      query.date = { $gte: startDate.toISOString(), $lte: endDate.toISOString() };
    }
    
    const records = await db.collection('attendance').find(query).sort({ date: -1 }).toArray();
    
    // Calculate stats
    const stats = {
      totalDays: records.length,
      presentDays: records.filter(r => r.status === 'present').length,
      streak: calculateStreak(records),
      thisMonth: records.length
    };
    
    res.json({ records, stats });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Check-in
app.post('/api/attendance/checkin', async (req, res) => {
  try {
    const attendanceData = {
      ...req.body,
      createdAt: new Date()
    };
    const result = await db.collection('attendance').insertOne(attendanceData);
    res.status(201).json({ id: result.insertedId, ...attendanceData });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Check-out
app.post('/api/attendance/checkout', async (req, res) => {
  try {
    const { uid, date, checkOut } = req.body;
    const today = new Date(date).toDateString();
    
    const result = await db.collection('attendance').updateOne(
      { 
        uid,
        date: { 
          $gte: new Date(today).toISOString(),
          $lt: new Date(new Date(today).getTime() + 86400000).toISOString()
        }
      },
      { $set: { checkOut, updatedAt: new Date() } }
    );
    
    res.json({ success: true, modified: result.modifiedCount });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

function calculateStreak(records) {
  if (records.length === 0) return 0;
  
  let streak = 0;
  const sortedRecords = records.sort((a, b) => new Date(b.date) - new Date(a.date));
  const today = new Date().toDateString();
  
  for (let i = 0; i < sortedRecords.length; i++) {
    const recordDate = new Date(sortedRecords[i].date).toDateString();
    const expectedDate = new Date(Date.now() - i * 86400000).toDateString();
    
    if (recordDate === expectedDate) {
      streak++;
    } else {
      break;
    }
  }
  
  return streak;
}

// ==================== BOOKING ROUTES ====================

// Create booking
app.post('/api/bookings', async (req, res) => {
  try {
    const bookingData = {
      ...req.body,
      createdAt: new Date(),
      status: req.body.status || 'confirmed'
    };
    const result = await db.collection('bookings').insertOne(bookingData);
    res.status(201).json({ id: result.insertedId, ...bookingData });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user bookings
app.get('/api/bookings/:uid', async (req, res) => {
  try {
    const bookings = await db.collection('bookings')
      .find({ $or: [{ memberId: req.params.uid }, { trainerId: req.params.uid }] })
      .sort({ date: -1 })
      .toArray();
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== CHAT/MESSAGING ROUTES ====================

// Get conversations
app.get('/api/conversations/:uid', async (req, res) => {
  try {
    const conversations = await db.collection('conversations')
      .find({ participants: req.params.uid })
      .sort({ timestamp: -1 })
      .toArray();
    res.json(conversations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get messages
app.get('/api/messages/:chatId', async (req, res) => {
  try {
    const messages = await db.collection('messages')
      .find({ chatId: req.params.chatId })
      .sort({ timestamp: 1 })
      .toArray();
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Send message
app.post('/api/messages', async (req, res) => {
  try {
    const messageData = {
      ...req.body,
      createdAt: new Date(),
      read: false
    };
    const result = await db.collection('messages').insertOne(messageData);
    
    // Update conversation last message
    await db.collection('conversations').updateOne(
      { id: req.body.chatId },
      { 
        $set: { 
          lastMessage: req.body.text,
          timestamp: new Date()
        }
      }
    );
    
    res.status(201).json({ id: result.insertedId, ...messageData });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== START SERVER ====================

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 API available at http://localhost:${PORT}/api`);
});
