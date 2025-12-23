
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 8080;

// Mock data for the talks
const talks = [
  {
    "title": "The Future of AI: Trends and Predictions",
    "speakers": ["Dr. Evelyn Reed"],
    "category": ["AI", "Machine Learning", "Future Tech"],
    "duration": 60,
    "description": "A deep dive into the upcoming trends in Artificial Intelligence and Machine Learning. Dr. Reed will explore the potential impact of AI on various industries and our daily lives."
  },
  {
    "title": "Building Scalable Web Applications with Node.js",
    "speakers": ["John Doe", "Jane Smith"],
    "category": ["Web Development", "Node.js", "Backend"],
    "duration": 60,
    "description": "Join John and Jane as they discuss best practices for building scalable and efficient web applications using Node.js. They will cover topics like microservices, load balancing, and database optimization."
  },
  {
    "title": "The Rise of Quantum Computing",
    "speakers": ["Prof. Alan Turing"],
    "category": ["Quantum Computing", "Future Tech"],
    "duration": 60,
    "description": "An introduction to the fascinating world of quantum computing. Prof. Turing will explain the basic principles of quantum mechanics and how they can be applied to create powerful new computers."
  },
  {
    "title": "Cybersecurity in a Connected World",
    "speakers": ["Alice and Bob"],
    "category": ["Cybersecurity", "Security", "Networking"],
    "duration": 60,
    "description": "In this talk, Alice and Bob will discuss the latest threats and challenges in the world of cybersecurity. They will provide practical tips and strategies for protecting yourself and your organization from cyber attacks."
  },
  {
    "title": "The Art of UI/UX Design",
    "speakers": ["Carol"],
    "category": ["UI/UX", "Design", "Web Development"],
    "duration": 60,
    "description": "Carol will share her insights on creating beautiful and user-friendly interfaces. She will cover the principles of UI/UX design and provide a step-by-step guide to designing a great user experience."
  },
  {
    "title": "Blockchain Beyond Cryptocurrency",
    "speakers": ["Satoshi Nakamoto"],
    "category": ["Blockchain", "Future Tech", "Decentralization"],
    "duration": 60,
    "description": "This talk will explore the potential of blockchain technology beyond cryptocurrencies. Satoshi will discuss how blockchain can be used to create decentralized applications, secure supply chains, and more."
  }
];

// Serve static files from the "public" directory
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint to get the event schedule
app.get('/api/schedule', (req, res) => {
  const { category } = req.query;
  let schedule = [];
  let currentTime = new Date();
  currentTime.setHours(10, 0, 0, 0); // Event starts at 10:00 AM

  let filteredTalks = talks;
  if (category) {
    filteredTalks = talks.filter(talk => talk.category.some(cat => cat.toLowerCase().includes(category.toLowerCase())));
  }

  filteredTalks.forEach((talk, index) => {
    if (index === 3) {
      // Lunch Break after the 3rd talk
      const lunchStartTime = new Date(currentTime.getTime());
      const lunchEndTime = new Date(lunchStartTime.getTime() + 60 * 60 * 1000);
      schedule.push({
        title: "Lunch Break",
        speakers: [],
        category: ["Break"],
        description: "Time to refuel and network with other attendees.",
        startTime: lunchStartTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        endTime: lunchEndTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
      currentTime = lunchEndTime; // Update current time to after lunch
      
      // Add transition time after lunch
      currentTime.setMinutes(currentTime.getMinutes() + 10);
    }
    
    const startTime = new Date(currentTime.getTime());
    const endTime = new Date(startTime.getTime() + talk.duration * 60 * 1000);

    schedule.push({
      ...talk,
      startTime: startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      endTime: endTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });

    // Add transition time
    currentTime = new Date(endTime.getTime() + 10 * 60 * 1000);
  });

  res.json(schedule);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
