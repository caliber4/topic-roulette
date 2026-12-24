(function (global) {
  'use strict';

  const CATEGORIES = [
    {
      "id": "all",
      "label": "All Topics",
      "shortLabel": "All"
    },
    {
      "id": "warmup",
      "label": "Warm-Up",
      "shortLabel": "Warm-Up"
    },
    {
      "id": "daily",
      "label": "Daily Life",
      "shortLabel": "Daily Life"
    },
    {
      "id": "food",
      "label": "Food & Cooking",
      "shortLabel": "Food"
    },
    {
      "id": "travel",
      "label": "Travel & Places",
      "shortLabel": "Travel"
    },
    {
      "id": "culture",
      "label": "Culture & Traditions",
      "shortLabel": "Culture"
    },
    {
      "id": "movies",
      "label": "Movies & TV",
      "shortLabel": "Movies"
    },
    {
      "id": "music",
      "label": "Music & Audio",
      "shortLabel": "Music"
    },
    {
      "id": "books",
      "label": "Books & Reading",
      "shortLabel": "Books"
    },
    {
      "id": "hobbies",
      "label": "Hobbies & Free Time",
      "shortLabel": "Hobbies"
    },
    {
      "id": "games",
      "label": "Games & Fun",
      "shortLabel": "Games"
    },
    {
      "id": "sports",
      "label": "Sports & Health",
      "shortLabel": "Sports"
    },
    {
      "id": "nature",
      "label": "Nature & Outdoors",
      "shortLabel": "Nature"
    },
    {
      "id": "tech",
      "label": "Tech & Internet",
      "shortLabel": "Tech"
    },
    {
      "id": "work",
      "label": "Work & Study",
      "shortLabel": "Work"
    },
    {
      "id": "friends",
      "label": "Friends & Social",
      "shortLabel": "Friends"
    },
    {
      "id": "family",
      "label": "Family & Home",
      "shortLabel": "Family"
    },
    {
      "id": "opinions",
      "label": "Opinions & Ideas",
      "shortLabel": "Opinions"
    },
    {
      "id": "dreams",
      "label": "Goals & Dreams",
      "shortLabel": "Goals"
    },
    {
      "id": "wouldyourather",
      "label": "Would You Rather",
      "shortLabel": "Would You Rather"
    },
    {
      "id": "ielts",
      "label": "IELTS Speaking",
      "shortLabel": "IELTS"
    }
  ];

  const CATEGORY_MAP = {
    "warmup": "Warm-Up",
    "daily": "Daily Life",
    "food": "Food & Cooking",
    "travel": "Travel & Places",
    "culture": "Culture & Traditions",
    "movies": "Movies & TV",
    "music": "Music & Audio",
    "books": "Books & Reading",
    "hobbies": "Hobbies & Free Time",
    "games": "Games & Fun",
    "sports": "Sports & Health",
    "nature": "Nature & Outdoors",
    "tech": "Tech & Internet",
    "work": "Work & Study",
    "friends": "Friends & Social",
    "family": "Family & Home",
    "opinions": "Opinions & Ideas",
    "dreams": "Goals & Dreams",
    "wouldyourather": "Would You Rather",
    "ielts": "IELTS Speaking"
  };

  const MOODS = [
    {
      "id": "all",
      "label": "All Moods",
      "shortLabel": "All"
    },
    {
      "id": "fun",
      "label": "Fun & Playful",
      "shortLabel": "Fun"
    },
    {
      "id": "chill",
      "label": "Chill & Casual",
      "shortLabel": "Chill"
    },
    {
      "id": "deep",
      "label": "Deep & Thoughtful",
      "shortLabel": "Deep"
    }
  ];

  const MOOD_MAP = {
    "fun": "Fun",
    "chill": "Chill",
    "deep": "Deep"
  };

  const LEVELS = [
    {
      "id": "all",
      "label": "All Levels",
      "shortLabel": "All Levels"
    },
    {
      "id": "beginner",
      "label": "Beginner",
      "shortLabel": "Basic"
    },
    {
      "id": "intermediate",
      "label": "Intermediate",
      "shortLabel": "Mid"
    },
    {
      "id": "advanced",
      "label": "Advanced",
      "shortLabel": "Adv"
    }
  ];

  const LEVEL_MAP = {
    "beginner": "Beginner",
    "intermediate": "Intermediate",
    "advanced": "Advanced"
  };

  const TOPICS = [
    {
      "id": "wu-001",
      "category": "warmup",
      "mood": "chill",
      "level": "beginner",
      "text": "How is your day going so far?"
    },
    {
      "id": "wu-002",
      "category": "warmup",
      "mood": "chill",
      "level": "beginner",
      "text": "Where are you joining this call from today?"
    },
    {
      "id": "wu-003",
      "category": "warmup",
      "mood": "chill",
      "level": "beginner",
      "text": "What time is it where you live right now?"
    },
    {
      "id": "wu-004",
      "category": "warmup",
      "mood": "fun",
      "level": "beginner",
      "text": "What is one small thing that made you smile today?"
    },
    {
      "id": "wu-005",
      "category": "warmup",
      "mood": "chill",
      "level": "beginner",
      "text": "What did you have for breakfast or lunch today?"
    },
    {
      "id": "wu-006",
      "category": "warmup",
      "mood": "chill",
      "level": "beginner",
      "text": "How is the weather in your city today?"
    },
    {
      "id": "wu-007",
      "category": "warmup",
      "mood": "fun",
      "level": "beginner",
      "text": "Are you more of a morning person or a night person?"
    },
    {
      "id": "wu-008",
      "category": "warmup",
      "mood": "chill",
      "level": "beginner",
      "text": "What do you usually do to relax after a long day?"
    },
    {
      "id": "wu-009",
      "category": "warmup",
      "mood": "fun",
      "level": "beginner",
      "text": "What is your favorite season of the year?"
    },
    {
      "id": "wu-010",
      "category": "warmup",
      "mood": "chill",
      "level": "beginner",
      "text": "What are your plans for this weekend?"
    },
    {
      "id": "wu-011",
      "category": "warmup",
      "mood": "chill",
      "level": "beginner",
      "text": "What is something good that happened to you this week?"
    },
    {
      "id": "wu-012",
      "category": "warmup",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a drink you enjoy having every day?"
    },
    {
      "id": "wu-013",
      "category": "warmup",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you prefer staying indoors or going outside on free days?"
    },
    {
      "id": "wu-014",
      "category": "warmup",
      "mood": "fun",
      "level": "beginner",
      "text": "What color do you like wearing the most?"
    },
    {
      "id": "wu-015",
      "category": "warmup",
      "mood": "chill",
      "level": "beginner",
      "text": "What kind of music do you like to listen to when you relax?"
    },
    {
      "id": "wu-016",
      "category": "warmup",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a snack you can eat anytime?"
    },
    {
      "id": "wu-017",
      "category": "warmup",
      "mood": "chill",
      "level": "beginner",
      "text": "How do you usually start your morning?"
    },
    {
      "id": "wu-018",
      "category": "warmup",
      "mood": "fun",
      "level": "beginner",
      "text": "What is your favorite day of the week, and why?"
    },
    {
      "id": "wu-019",
      "category": "warmup",
      "mood": "chill",
      "level": "beginner",
      "text": "What is one thing you are looking forward to this month?"
    },
    {
      "id": "wu-020",
      "category": "warmup",
      "mood": "fun",
      "level": "beginner",
      "text": "If you had a free afternoon today, how would you spend it?"
    },
    {
      "id": "wu-021",
      "category": "warmup",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is a nice memory from last weekend?"
    },
    {
      "id": "wu-022",
      "category": "warmup",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is the most interesting thing you learned recently?"
    },
    {
      "id": "wu-023",
      "category": "warmup",
      "mood": "chill",
      "level": "intermediate",
      "text": "What kind of places help you feel calm and refreshed?"
    },
    {
      "id": "wu-024",
      "category": "warmup",
      "mood": "fun",
      "level": "intermediate",
      "text": "If you could visit any city tomorrow, where would you go first?"
    },
    {
      "id": "wu-025",
      "category": "warmup",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is a small habit that improves your mood quickly?"
    },
    {
      "id": "wu-026",
      "category": "warmup",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is something you used to dislike, but enjoy now?"
    },
    {
      "id": "wu-027",
      "category": "warmup",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you usually spend a rainy afternoon?"
    },
    {
      "id": "wu-028",
      "category": "warmup",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a new skill or hobby you would like to try this year?"
    },
    {
      "id": "wu-029",
      "category": "warmup",
      "mood": "chill",
      "level": "intermediate",
      "text": "What makes a group conversation enjoyable for you?"
    },
    {
      "id": "wu-030",
      "category": "warmup",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is the last video, movie, or show you really enjoyed?"
    },
    {
      "id": "wu-031",
      "category": "warmup",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is something about your hometown that you like?"
    },
    {
      "id": "wu-032",
      "category": "warmup",
      "mood": "fun",
      "level": "intermediate",
      "text": "What kind of surprise always makes you happy?"
    },
    {
      "id": "wu-033",
      "category": "warmup",
      "mood": "chill",
      "level": "intermediate",
      "text": "How long have you been practicing English, and what keeps you going?"
    },
    {
      "id": "wu-034",
      "category": "warmup",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is one food from your country you would recommend to everyone here?"
    },
    {
      "id": "wu-035",
      "category": "warmup",
      "mood": "chill",
      "level": "intermediate",
      "text": "What do you like to do when you have ten quiet minutes alone?"
    },
    {
      "id": "wu-036",
      "category": "warmup",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a funny or random thing you saw this week?"
    },
    {
      "id": "wu-037",
      "category": "warmup",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is one goal you are working toward right now?"
    },
    {
      "id": "wu-038",
      "category": "warmup",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a word or phrase in your language that you really like?"
    },
    {
      "id": "wu-039",
      "category": "warmup",
      "mood": "chill",
      "level": "intermediate",
      "text": "Who is someone you enjoy chatting with regularly?"
    },
    {
      "id": "wu-040",
      "category": "warmup",
      "mood": "fun",
      "level": "intermediate",
      "text": "If today had a theme song, what kind of song would it be?"
    },
    {
      "id": "wu-041",
      "category": "warmup",
      "mood": "deep",
      "level": "advanced",
      "text": "What kind of energy or atmosphere makes you feel most comfortable around new people?"
    },
    {
      "id": "wu-042",
      "category": "warmup",
      "mood": "deep",
      "level": "advanced",
      "text": "How has your daily routine changed over the past few years?"
    },
    {
      "id": "wu-043",
      "category": "warmup",
      "mood": "deep",
      "level": "advanced",
      "text": "What is a small compliment you received that you still remember?"
    },
    {
      "id": "wu-044",
      "category": "warmup",
      "mood": "deep",
      "level": "advanced",
      "text": "When you meet someone for the first time, what do you usually notice first?"
    },
    {
      "id": "wu-045",
      "category": "warmup",
      "mood": "deep",
      "level": "advanced",
      "text": "What helps you open up and feel confident when speaking in a new language?"
    },
    {
      "id": "wu-046",
      "category": "warmup",
      "mood": "deep",
      "level": "advanced",
      "text": "How do you balance being busy with taking time to just enjoy the present?"
    },
    {
      "id": "wu-047",
      "category": "warmup",
      "mood": "deep",
      "level": "advanced",
      "text": "What is a recent change in your life that turned out better than expected?"
    },
    {
      "id": "wu-048",
      "category": "warmup",
      "mood": "deep",
      "level": "advanced",
      "text": "What do you think makes a conversation feel meaningful rather than just small talk?"
    },
    {
      "id": "wu-049",
      "category": "warmup",
      "mood": "deep",
      "level": "advanced",
      "text": "What is something simple in life that you appreciate more as you get older?"
    },
    {
      "id": "wu-050",
      "category": "warmup",
      "mood": "deep",
      "level": "advanced",
      "text": "If you could give your future self one friendly reminder today, what would it be?"
    },
    {
      "id": "dl-001",
      "category": "daily",
      "mood": "chill",
      "level": "beginner",
      "text": "What is the first thing you usually do after waking up?"
    },
    {
      "id": "dl-002",
      "category": "daily",
      "mood": "chill",
      "level": "beginner",
      "text": "What time do you normally go to sleep?"
    },
    {
      "id": "dl-003",
      "category": "daily",
      "mood": "chill",
      "level": "beginner",
      "text": "How do you usually get to work, school, or around town?"
    },
    {
      "id": "dl-004",
      "category": "daily",
      "mood": "chill",
      "level": "beginner",
      "text": "What does a typical Saturday look like for you?"
    },
    {
      "id": "dl-005",
      "category": "daily",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you usually eat breakfast at home or skip it?"
    },
    {
      "id": "dl-006",
      "category": "daily",
      "mood": "chill",
      "level": "beginner",
      "text": "What is your favorite room in your home, and why?"
    },
    {
      "id": "dl-007",
      "category": "daily",
      "mood": "chill",
      "level": "beginner",
      "text": "How often do you go grocery shopping?"
    },
    {
      "id": "dl-008",
      "category": "daily",
      "mood": "fun",
      "level": "beginner",
      "text": "Are you a tidy person or a little messy?"
    },
    {
      "id": "dl-009",
      "category": "daily",
      "mood": "chill",
      "level": "beginner",
      "text": "What chore around the house do you dislike the most?"
    },
    {
      "id": "dl-010",
      "category": "daily",
      "mood": "chill",
      "level": "beginner",
      "text": "What chore do you actually find relaxing?"
    },
    {
      "id": "dl-011",
      "category": "daily",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer taking a shower in the morning or at night?"
    },
    {
      "id": "dl-012",
      "category": "daily",
      "mood": "chill",
      "level": "beginner",
      "text": "What do you usually wear on a lazy day at home?"
    },
    {
      "id": "dl-013",
      "category": "daily",
      "mood": "chill",
      "level": "beginner",
      "text": "How do you remember important tasks or appointments?"
    },
    {
      "id": "dl-014",
      "category": "daily",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer shopping online or going to stores?"
    },
    {
      "id": "dl-015",
      "category": "daily",
      "mood": "chill",
      "level": "beginner",
      "text": "What is the best time of day for you to focus?"
    },
    {
      "id": "dl-016",
      "category": "daily",
      "mood": "chill",
      "level": "beginner",
      "text": "How often do you spend time with your neighbors?"
    },
    {
      "id": "dl-017",
      "category": "daily",
      "mood": "fun",
      "level": "beginner",
      "text": "What is one thing you always carry in your bag or pocket?"
    },
    {
      "id": "dl-018",
      "category": "daily",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you like cooking at home during the week?"
    },
    {
      "id": "dl-019",
      "category": "daily",
      "mood": "chill",
      "level": "beginner",
      "text": "What helps you fall asleep when you are wide awake?"
    },
    {
      "id": "dl-020",
      "category": "daily",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer coffee, tea, or just water in the morning?"
    },
    {
      "id": "dl-021",
      "category": "daily",
      "mood": "chill",
      "level": "intermediate",
      "text": "How does your weekday routine differ from your weekend routine?"
    },
    {
      "id": "dl-022",
      "category": "daily",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is one daily habit you are really glad you built?"
    },
    {
      "id": "dl-023",
      "category": "daily",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a small inconvenience that annoys you during the week?"
    },
    {
      "id": "dl-024",
      "category": "daily",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you organize your home or desk so you feel comfortable?"
    },
    {
      "id": "dl-025",
      "category": "daily",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is the hardest part of the day for you to stay productive?"
    },
    {
      "id": "dl-026",
      "category": "daily",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is something you always end up doing when you are bored at home?"
    },
    {
      "id": "dl-027",
      "category": "daily",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you usually spend your lunch break?"
    },
    {
      "id": "dl-028",
      "category": "daily",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is a simple upgrade that made your everyday life easier?"
    },
    {
      "id": "dl-029",
      "category": "daily",
      "mood": "fun",
      "level": "intermediate",
      "text": "How do you decide what to wear each morning?"
    },
    {
      "id": "dl-030",
      "category": "daily",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you prefer planning your day in advance or going with the flow?"
    },
    {
      "id": "dl-031",
      "category": "daily",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is a quiet moment in your daily routine that you really protect?"
    },
    {
      "id": "dl-032",
      "category": "daily",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is one thing on your phone that actually saves you time?"
    },
    {
      "id": "dl-033",
      "category": "daily",
      "mood": "chill",
      "level": "intermediate",
      "text": "How has your sleep schedule changed over time?"
    },
    {
      "id": "dl-034",
      "category": "daily",
      "mood": "chill",
      "level": "intermediate",
      "text": "What do you usually listen to while commuting or doing chores?"
    },
    {
      "id": "dl-035",
      "category": "daily",
      "mood": "fun",
      "level": "intermediate",
      "text": "When you have unexpected free time, how do you usually use it?"
    },
    {
      "id": "dl-036",
      "category": "daily",
      "mood": "chill",
      "level": "intermediate",
      "text": "What makes a Sunday evening feel peaceful instead of stressful?"
    },
    {
      "id": "dl-037",
      "category": "daily",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you handle a day when nothing goes as planned?"
    },
    {
      "id": "dl-038",
      "category": "daily",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is one item in your home you use way more than you expected?"
    },
    {
      "id": "dl-039",
      "category": "daily",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you prefer doing errands alone or with someone else?"
    },
    {
      "id": "dl-040",
      "category": "daily",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you unwind before bed without looking at a screen?"
    },
    {
      "id": "dl-041",
      "category": "daily",
      "mood": "deep",
      "level": "advanced",
      "text": "What does a well-balanced day look like for you personally?"
    },
    {
      "id": "dl-042",
      "category": "daily",
      "mood": "deep",
      "level": "advanced",
      "text": "Why do you think people often find it hard to change even small daily habits?"
    },
    {
      "id": "dl-043",
      "category": "daily",
      "mood": "deep",
      "level": "advanced",
      "text": "How much does your living environment affect your mood and energy?"
    },
    {
      "id": "dl-044",
      "category": "daily",
      "mood": "deep",
      "level": "advanced",
      "text": "What is a part of modern daily life that you wish were slower?"
    },
    {
      "id": "dl-045",
      "category": "daily",
      "mood": "deep",
      "level": "advanced",
      "text": "How do you decide which tasks genuinely matter versus which ones just feel urgent?"
    },
    {
      "id": "dl-046",
      "category": "daily",
      "mood": "deep",
      "level": "advanced",
      "text": "What daily tradition or routine gives you a sense of comfort?"
    },
    {
      "id": "dl-047",
      "category": "daily",
      "mood": "deep",
      "level": "advanced",
      "text": "In what ways does your city shape how people spend their everyday time?"
    },
    {
      "id": "dl-048",
      "category": "daily",
      "mood": "deep",
      "level": "advanced",
      "text": "Do you think having a strict routine helps creativity, or limits it?"
    },
    {
      "id": "dl-049",
      "category": "daily",
      "mood": "deep",
      "level": "advanced",
      "text": "What is one habit you dropped that made your life noticeably lighter?"
    },
    {
      "id": "dl-050",
      "category": "daily",
      "mood": "deep",
      "level": "advanced",
      "text": "If you could redesign your ideal weekday from morning to night, what would change?"
    },
    {
      "id": "fd-001",
      "category": "food",
      "mood": "fun",
      "level": "beginner",
      "text": "What is your favorite food to eat on a happy day?"
    },
    {
      "id": "fd-002",
      "category": "food",
      "mood": "chill",
      "level": "beginner",
      "text": "What is your favorite comfort food when you are tired?"
    },
    {
      "id": "fd-003",
      "category": "food",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer sweet snacks or salty snacks?"
    },
    {
      "id": "fd-004",
      "category": "food",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a dish you know how to cook very well?"
    },
    {
      "id": "fd-005",
      "category": "food",
      "mood": "fun",
      "level": "beginner",
      "text": "What is your favorite fruit, and how do you like to eat it?"
    },
    {
      "id": "fd-006",
      "category": "food",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you prefer spicy food or mild food?"
    },
    {
      "id": "fd-007",
      "category": "food",
      "mood": "fun",
      "level": "beginner",
      "text": "What is the best dessert you can think of?"
    },
    {
      "id": "fd-008",
      "category": "food",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a popular breakfast food in your country?"
    },
    {
      "id": "fd-009",
      "category": "food",
      "mood": "fun",
      "level": "beginner",
      "text": "What pizza toppings do you like the most?"
    },
    {
      "id": "fd-010",
      "category": "food",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you prefer eating at home or going to a restaurant?"
    },
    {
      "id": "fd-011",
      "category": "food",
      "mood": "fun",
      "level": "beginner",
      "text": "What is your favorite kind of soup or noodle dish?"
    },
    {
      "id": "fd-012",
      "category": "food",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a vegetable you actually really enjoy?"
    },
    {
      "id": "fd-013",
      "category": "food",
      "mood": "fun",
      "level": "beginner",
      "text": "What is your go-to late-night snack?"
    },
    {
      "id": "fd-014",
      "category": "food",
      "mood": "chill",
      "level": "beginner",
      "text": "How often do you cook for yourself?"
    },
    {
      "id": "fd-015",
      "category": "food",
      "mood": "fun",
      "level": "beginner",
      "text": "What is your favorite flavor of ice cream?"
    },
    {
      "id": "fd-016",
      "category": "food",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you like trying street food when you go out?"
    },
    {
      "id": "fd-017",
      "category": "food",
      "mood": "fun",
      "level": "beginner",
      "text": "What food reminds you of your childhood?"
    },
    {
      "id": "fd-018",
      "category": "food",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a drink that goes well with almost any meal?"
    },
    {
      "id": "fd-019",
      "category": "food",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer rice, bread, pasta, or potatoes?"
    },
    {
      "id": "fd-020",
      "category": "food",
      "mood": "chill",
      "level": "beginner",
      "text": "What is the easiest meal you make when you are in a hurry?"
    },
    {
      "id": "fd-021",
      "category": "food",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a food from another country that you tried and loved?"
    },
    {
      "id": "fd-022",
      "category": "food",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is the best meal you have had in the last few months?"
    },
    {
      "id": "fd-023",
      "category": "food",
      "mood": "fun",
      "level": "intermediate",
      "text": "If you had to eat one type of cuisine for a month, which would you pick?"
    },
    {
      "id": "fd-024",
      "category": "food",
      "mood": "chill",
      "level": "intermediate",
      "text": "How did you learn to cook the dishes you know?"
    },
    {
      "id": "fd-025",
      "category": "food",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a popular food that you think is overrated?"
    },
    {
      "id": "fd-026",
      "category": "food",
      "mood": "chill",
      "level": "intermediate",
      "text": "What makes a restaurant feel special enough to go back to?"
    },
    {
      "id": "fd-027",
      "category": "food",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a food combination that sounds strange but tastes great?"
    },
    {
      "id": "fd-028",
      "category": "food",
      "mood": "chill",
      "level": "intermediate",
      "text": "What dish represents your hometown or region the best?"
    },
    {
      "id": "fd-029",
      "category": "food",
      "mood": "fun",
      "level": "intermediate",
      "text": "Do you follow recipes closely or just guess and taste as you go?"
    },
    {
      "id": "fd-030",
      "category": "food",
      "mood": "chill",
      "level": "intermediate",
      "text": "What meal brings your family or friends together most often?"
    },
    {
      "id": "fd-031",
      "category": "food",
      "mood": "fun",
      "level": "intermediate",
      "text": "If you could open a small cafe, what would you serve?"
    },
    {
      "id": "fd-032",
      "category": "food",
      "mood": "chill",
      "level": "intermediate",
      "text": "How has your taste in food changed since you were a kid?"
    },
    {
      "id": "fd-033",
      "category": "food",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is the most memorable street food experience you have had?"
    },
    {
      "id": "fd-034",
      "category": "food",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you prefer sitting down for a slow meal or grabbing something quick?"
    },
    {
      "id": "fd-035",
      "category": "food",
      "mood": "fun",
      "level": "intermediate",
      "text": "What kitchen tool or appliance do you think is worth owning?"
    },
    {
      "id": "fd-036",
      "category": "food",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is a traditional holiday dish in your family?"
    },
    {
      "id": "fd-037",
      "category": "food",
      "mood": "fun",
      "level": "intermediate",
      "text": "How do you usually choose where to eat when you are with friends?"
    },
    {
      "id": "fd-038",
      "category": "food",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is a healthy meal that you genuinely look forward to eating?"
    },
    {
      "id": "fd-039",
      "category": "food",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a food you are still hoping to try someday?"
    },
    {
      "id": "fd-040",
      "category": "food",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you enjoy baking, or do you prefer cooking savory food?"
    },
    {
      "id": "fd-041",
      "category": "food",
      "mood": "deep",
      "level": "advanced",
      "text": "Why do you think sharing a meal makes it easier for people to connect?"
    },
    {
      "id": "fd-042",
      "category": "food",
      "mood": "deep",
      "level": "advanced",
      "text": "How does food help people stay connected to their culture when they live abroad?"
    },
    {
      "id": "fd-043",
      "category": "food",
      "mood": "deep",
      "level": "advanced",
      "text": "In what ways have food delivery apps changed how people eat today?"
    },
    {
      "id": "fd-044",
      "category": "food",
      "mood": "deep",
      "level": "advanced",
      "text": "Why do certain smells or tastes bring back childhood memories so strongly?"
    },
    {
      "id": "fd-045",
      "category": "food",
      "mood": "deep",
      "level": "advanced",
      "text": "Do you think home cooking will stay popular, or become rarer in the future?"
    },
    {
      "id": "fd-046",
      "category": "food",
      "mood": "deep",
      "level": "advanced",
      "text": "What does the way a country treats mealtime say about its lifestyle?"
    },
    {
      "id": "fd-047",
      "category": "food",
      "mood": "deep",
      "level": "advanced",
      "text": "How do you balance enjoying tasty comfort food with eating in a healthy way?"
    },
    {
      "id": "fd-048",
      "category": "food",
      "mood": "deep",
      "level": "advanced",
      "text": "Why do you think cooking shows and food videos are so popular around the world?"
    },
    {
      "id": "fd-049",
      "category": "food",
      "mood": "deep",
      "level": "advanced",
      "text": "What is one dish with a meaningful story behind it in your life?"
    },
    {
      "id": "fd-050",
      "category": "food",
      "mood": "deep",
      "level": "advanced",
      "text": "How do local markets differ from big supermarkets in the way they feel?"
    },
    {
      "id": "tr-001",
      "category": "travel",
      "mood": "chill",
      "level": "beginner",
      "text": "What is the best place you have ever visited?"
    },
    {
      "id": "tr-002",
      "category": "travel",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer the beach, the mountains, or a big city?"
    },
    {
      "id": "tr-003",
      "category": "travel",
      "mood": "chill",
      "level": "beginner",
      "text": "What country would you love to visit someday?"
    },
    {
      "id": "tr-004",
      "category": "travel",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer traveling by train, plane, or car?"
    },
    {
      "id": "tr-005",
      "category": "travel",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a nice place to visit in your own city?"
    },
    {
      "id": "tr-006",
      "category": "travel",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you like sitting by the window or the aisle on a plane?"
    },
    {
      "id": "tr-007",
      "category": "travel",
      "mood": "chill",
      "level": "beginner",
      "text": "What do you always make sure to pack for a trip?"
    },
    {
      "id": "tr-008",
      "category": "travel",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer hot sunny trips or cool winter trips?"
    },
    {
      "id": "tr-009",
      "category": "travel",
      "mood": "chill",
      "level": "beginner",
      "text": "What kind of souvenir do you like to buy when traveling?"
    },
    {
      "id": "tr-010",
      "category": "travel",
      "mood": "fun",
      "level": "beginner",
      "text": "Would you rather stay in a hotel or a cozy cabin?"
    },
    {
      "id": "tr-011",
      "category": "travel",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you prefer traveling with friends, family, or alone?"
    },
    {
      "id": "tr-012",
      "category": "travel",
      "mood": "fun",
      "level": "beginner",
      "text": "What is the longest trip you have ever taken?"
    },
    {
      "id": "tr-013",
      "category": "travel",
      "mood": "chill",
      "level": "beginner",
      "text": "What do you enjoy doing on your first evening in a new city?"
    },
    {
      "id": "tr-014",
      "category": "travel",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you like taking lots of photos on trips, or just looking around?"
    },
    {
      "id": "tr-015",
      "category": "travel",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a famous landmark you want to see in person?"
    },
    {
      "id": "tr-016",
      "category": "travel",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer short weekend trips or long vacations?"
    },
    {
      "id": "tr-017",
      "category": "travel",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a great road trip snack?"
    },
    {
      "id": "tr-018",
      "category": "travel",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you like visiting museums when you travel?"
    },
    {
      "id": "tr-019",
      "category": "travel",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a place near your home that makes a good day trip?"
    },
    {
      "id": "tr-020",
      "category": "travel",
      "mood": "fun",
      "level": "beginner",
      "text": "What kind of view makes a trip feel worth it?"
    },
    {
      "id": "tr-021",
      "category": "travel",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you usually plan a trip before you leave?"
    },
    {
      "id": "tr-022",
      "category": "travel",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is the most unexpected thing that happened to you while traveling?"
    },
    {
      "id": "tr-023",
      "category": "travel",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is a place that completely surprised you in a good way?"
    },
    {
      "id": "tr-024",
      "category": "travel",
      "mood": "fun",
      "level": "intermediate",
      "text": "Do you prefer visiting famous tourist spots or quiet local neighborhoods?"
    },
    {
      "id": "tr-025",
      "category": "travel",
      "mood": "chill",
      "level": "intermediate",
      "text": "What makes a trip feel relaxing instead of tiring?"
    },
    {
      "id": "tr-026",
      "category": "travel",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a travel mistake you made once and learned from?"
    },
    {
      "id": "tr-027",
      "category": "travel",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you like to find good places to eat in a new city?"
    },
    {
      "id": "tr-028",
      "category": "travel",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is the most beautiful sunrise or sunset you have ever seen?"
    },
    {
      "id": "tr-029",
      "category": "travel",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you prefer moving to a new city every few days, or staying in one place?"
    },
    {
      "id": "tr-030",
      "category": "travel",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a local custom you noticed while visiting somewhere new?"
    },
    {
      "id": "tr-031",
      "category": "travel",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you keep yourself entertained during a long flight or train ride?"
    },
    {
      "id": "tr-032",
      "category": "travel",
      "mood": "fun",
      "level": "intermediate",
      "text": "If you could live in another country for six months, which would you choose?"
    },
    {
      "id": "tr-033",
      "category": "travel",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is one thing you always miss about home when you are away?"
    },
    {
      "id": "tr-034",
      "category": "travel",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a city you think everyone should walk around at least once?"
    },
    {
      "id": "tr-035",
      "category": "travel",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you pack light without forgetting important things?"
    },
    {
      "id": "tr-036",
      "category": "travel",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is the friendliest town or city you have visited?"
    },
    {
      "id": "tr-037",
      "category": "travel",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you prefer guided tours or exploring with a map on your own?"
    },
    {
      "id": "tr-038",
      "category": "travel",
      "mood": "fun",
      "level": "intermediate",
      "text": "What kind of weather makes a trip hardest for you to enjoy?"
    },
    {
      "id": "tr-039",
      "category": "travel",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is a place from a movie or photo that you would love to see?"
    },
    {
      "id": "tr-040",
      "category": "travel",
      "mood": "fun",
      "level": "intermediate",
      "text": "When you come back from a trip, what is the first thing you like to do?"
    },
    {
      "id": "tr-041",
      "category": "travel",
      "mood": "deep",
      "level": "advanced",
      "text": "How does traveling to a new place change the way you look at your own home?"
    },
    {
      "id": "tr-042",
      "category": "travel",
      "mood": "deep",
      "level": "advanced",
      "text": "What is the difference between being a tourist and really experiencing a place?"
    },
    {
      "id": "tr-043",
      "category": "travel",
      "mood": "deep",
      "level": "advanced",
      "text": "Do you think travel changes who you are, or mostly just gives you good memories?"
    },
    {
      "id": "tr-044",
      "category": "travel",
      "mood": "deep",
      "level": "advanced",
      "text": "How has social media changed the way people pick travel destinations?"
    },
    {
      "id": "tr-045",
      "category": "travel",
      "mood": "deep",
      "level": "advanced",
      "text": "What makes a place feel welcoming to outsiders right away?"
    },
    {
      "id": "tr-046",
      "category": "travel",
      "mood": "deep",
      "level": "advanced",
      "text": "How can travelers be respectful toward local communities they visit?"
    },
    {
      "id": "tr-047",
      "category": "travel",
      "mood": "deep",
      "level": "advanced",
      "text": "Is it better to revisit a favorite place you love or always explore somewhere new?"
    },
    {
      "id": "tr-048",
      "category": "travel",
      "mood": "deep",
      "level": "advanced",
      "text": "What is one lesson you learned while being far outside your comfort zone?"
    },
    {
      "id": "tr-049",
      "category": "travel",
      "mood": "deep",
      "level": "advanced",
      "text": "How do language barriers sometimes create funny or memorable moments?"
    },
    {
      "id": "tr-050",
      "category": "travel",
      "mood": "deep",
      "level": "advanced",
      "text": "What kind of travel do you think people need most in a busy modern world?"
    },
    {
      "id": "cu-001",
      "category": "culture",
      "mood": "chill",
      "level": "beginner",
      "text": "What is your favorite holiday in your country?"
    },
    {
      "id": "cu-002",
      "category": "culture",
      "mood": "chill",
      "level": "beginner",
      "text": "How do people usually greet each other where you live?"
    },
    {
      "id": "cu-003",
      "category": "culture",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a festival or celebration you always enjoy?"
    },
    {
      "id": "cu-004",
      "category": "culture",
      "mood": "chill",
      "level": "beginner",
      "text": "What is something polite visitors should know about your country?"
    },
    {
      "id": "cu-005",
      "category": "culture",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a traditional piece of clothing from your culture?"
    },
    {
      "id": "cu-006",
      "category": "culture",
      "mood": "chill",
      "level": "beginner",
      "text": "How do people usually celebrate birthdays where you are from?"
    },
    {
      "id": "cu-007",
      "category": "culture",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a fun tradition your family follows every year?"
    },
    {
      "id": "cu-008",
      "category": "culture",
      "mood": "chill",
      "level": "beginner",
      "text": "Do people in your country usually eat dinner early or late?"
    },
    {
      "id": "cu-009",
      "category": "culture",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a popular gift to bring when visiting someone at home?"
    },
    {
      "id": "cu-010",
      "category": "culture",
      "mood": "chill",
      "level": "beginner",
      "text": "What languages are commonly spoken in your country?"
    },
    {
      "id": "cu-011",
      "category": "culture",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a famous song or dance from your culture?"
    },
    {
      "id": "cu-012",
      "category": "culture",
      "mood": "chill",
      "level": "beginner",
      "text": "How do people usually spend Sundays where you live?"
    },
    {
      "id": "cu-013",
      "category": "culture",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a cute or interesting superstition people talk about in your country?"
    },
    {
      "id": "cu-014",
      "category": "culture",
      "mood": "chill",
      "level": "beginner",
      "text": "How do people in your culture welcome guests?"
    },
    {
      "id": "cu-015",
      "category": "culture",
      "mood": "fun",
      "level": "beginner",
      "text": "What is another country whose culture you find very interesting?"
    },
    {
      "id": "cu-016",
      "category": "culture",
      "mood": "chill",
      "level": "beginner",
      "text": "Do people usually take their shoes off indoors where you live?"
    },
    {
      "id": "cu-017",
      "category": "culture",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a common gesture people use where you are from?"
    },
    {
      "id": "cu-018",
      "category": "culture",
      "mood": "chill",
      "level": "beginner",
      "text": "What is the biggest celebration of the year in your hometown?"
    },
    {
      "id": "cu-019",
      "category": "culture",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a traditional game kids play in your country?"
    },
    {
      "id": "cu-020",
      "category": "culture",
      "mood": "chill",
      "level": "beginner",
      "text": "What time of year is the nicest to experience your culture?"
    },
    {
      "id": "cu-021",
      "category": "culture",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is a stereotype about your country that is not really true?"
    },
    {
      "id": "cu-022",
      "category": "culture",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a cultural habit from another country that you admire?"
    },
    {
      "id": "cu-023",
      "category": "culture",
      "mood": "chill",
      "level": "intermediate",
      "text": "How are weddings usually celebrated where you are from?"
    },
    {
      "id": "cu-024",
      "category": "culture",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is something normal in your country that surprises foreigners?"
    },
    {
      "id": "cu-025",
      "category": "culture",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do different regions inside your country differ from each other?"
    },
    {
      "id": "cu-026",
      "category": "culture",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a proverb or saying from your language, and what does it mean?"
    },
    {
      "id": "cu-027",
      "category": "culture",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do people in your culture usually show appreciation or thanks?"
    },
    {
      "id": "cu-028",
      "category": "culture",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a street market or local tradition you wish more visitors saw?"
    },
    {
      "id": "cu-029",
      "category": "culture",
      "mood": "chill",
      "level": "intermediate",
      "text": "How important is being on time in your culture?"
    },
    {
      "id": "cu-030",
      "category": "culture",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is an untranslatable word from your language that describes a great feeling?"
    },
    {
      "id": "cu-031",
      "category": "culture",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do older and younger generations celebrate holidays differently now?"
    },
    {
      "id": "cu-032",
      "category": "culture",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a funny misunderstanding you had with someone from another culture?"
    },
    {
      "id": "cu-033",
      "category": "culture",
      "mood": "chill",
      "level": "intermediate",
      "text": "How is tea or coffee part of social life where you live?"
    },
    {
      "id": "cu-034",
      "category": "culture",
      "mood": "fun",
      "level": "intermediate",
      "text": "What foreign holiday or event has become popular in your country?"
    },
    {
      "id": "cu-035",
      "category": "culture",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do people usually start conversations with strangers where you live?"
    },
    {
      "id": "cu-036",
      "category": "culture",
      "mood": "fun",
      "level": "intermediate",
      "text": "What traditional craft or art form from your region do you like?"
    },
    {
      "id": "cu-037",
      "category": "culture",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do seasons affect the way people socialize in your country?"
    },
    {
      "id": "cu-038",
      "category": "culture",
      "mood": "fun",
      "level": "intermediate",
      "text": "If you hosted a cultural night for friends, what three things would you share?"
    },
    {
      "id": "cu-039",
      "category": "culture",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is a respectful rule in your culture that you are really proud of?"
    },
    {
      "id": "cu-040",
      "category": "culture",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a piece of global pop culture that everyone in your country knows?"
    },
    {
      "id": "cu-041",
      "category": "culture",
      "mood": "deep",
      "level": "advanced",
      "text": "How do you think learning a new language helps you understand another culture?"
    },
    {
      "id": "cu-042",
      "category": "culture",
      "mood": "deep",
      "level": "advanced",
      "text": "Which old traditions from your culture do you think are most important to keep alive?"
    },
    {
      "id": "cu-043",
      "category": "culture",
      "mood": "deep",
      "level": "advanced",
      "text": "How do different ideas of personal space affect friendships across cultures?"
    },
    {
      "id": "cu-044",
      "category": "culture",
      "mood": "deep",
      "level": "advanced",
      "text": "What happens to local traditions when cities become more global and modern?"
    },
    {
      "id": "cu-045",
      "category": "culture",
      "mood": "deep",
      "level": "advanced",
      "text": "How does humor change from one language or culture to another?"
    },
    {
      "id": "cu-046",
      "category": "culture",
      "mood": "deep",
      "level": "advanced",
      "text": "What cultural value from your upbringing still guides your choices today?"
    },
    {
      "id": "cu-047",
      "category": "culture",
      "mood": "deep",
      "level": "advanced",
      "text": "In what ways do people from different backgrounds still have more in common than they expect?"
    },
    {
      "id": "cu-048",
      "category": "culture",
      "mood": "deep",
      "level": "advanced",
      "text": "How do you handle a situation where your customs differ from someone else’s?"
    },
    {
      "id": "cu-049",
      "category": "culture",
      "mood": "deep",
      "level": "advanced",
      "text": "Why do you think hospitality looks so different around the world yet feels similar?"
    },
    {
      "id": "cu-050",
      "category": "culture",
      "mood": "deep",
      "level": "advanced",
      "text": "What is one cultural idea you adopted after talking with people from other countries?"
    },
    {
      "id": "mv-001",
      "category": "movies",
      "mood": "fun",
      "level": "beginner",
      "text": "What is your favorite movie of all time?"
    },
    {
      "id": "mv-002",
      "category": "movies",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you prefer watching movies or TV series?"
    },
    {
      "id": "mv-003",
      "category": "movies",
      "mood": "fun",
      "level": "beginner",
      "text": "What kind of movie do you enjoy most, like comedy, action, or drama?"
    },
    {
      "id": "mv-004",
      "category": "movies",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you prefer watching movies at home or in a cinema?"
    },
    {
      "id": "mv-005",
      "category": "movies",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a movie you have watched more than once?"
    },
    {
      "id": "mv-006",
      "category": "movies",
      "mood": "chill",
      "level": "beginner",
      "text": "What TV show are you watching right now?"
    },
    {
      "id": "mv-007",
      "category": "movies",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you like animated movies?"
    },
    {
      "id": "mv-008",
      "category": "movies",
      "mood": "chill",
      "level": "beginner",
      "text": "What snacks do you like to have when watching a movie?"
    },
    {
      "id": "mv-009",
      "category": "movies",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer funny movies or serious stories?"
    },
    {
      "id": "mv-010",
      "category": "movies",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a good movie to watch on a rainy Sunday?"
    },
    {
      "id": "mv-011",
      "category": "movies",
      "mood": "fun",
      "level": "beginner",
      "text": "Who is an actor or actress you always enjoy watching?"
    },
    {
      "id": "mv-012",
      "category": "movies",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you like watching documentaries?"
    },
    {
      "id": "mv-013",
      "category": "movies",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer watching alone or with friends?"
    },
    {
      "id": "mv-014",
      "category": "movies",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a cartoon or show you loved as a kid?"
    },
    {
      "id": "mv-015",
      "category": "movies",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you like happy endings or surprise endings?"
    },
    {
      "id": "mv-016",
      "category": "movies",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you watch movies with subtitles or dubbed in your language?"
    },
    {
      "id": "mv-017",
      "category": "movies",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a movie from your country you would recommend?"
    },
    {
      "id": "mv-018",
      "category": "movies",
      "mood": "chill",
      "level": "beginner",
      "text": "What is the last movie you watched in a theater?"
    },
    {
      "id": "mv-019",
      "category": "movies",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer short episodes or long movies?"
    },
    {
      "id": "mv-020",
      "category": "movies",
      "mood": "chill",
      "level": "beginner",
      "text": "What makes you stop watching a show halfway through?"
    },
    {
      "id": "mv-021",
      "category": "movies",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a TV show that hooked you from the very first episode?"
    },
    {
      "id": "mv-022",
      "category": "movies",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is a movie that always puts you in a better mood?"
    },
    {
      "id": "mv-023",
      "category": "movies",
      "mood": "fun",
      "level": "intermediate",
      "text": "Who is a movie villain who was actually really interesting to watch?"
    },
    {
      "id": "mv-024",
      "category": "movies",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you usually pick what to watch when you have so many options?"
    },
    {
      "id": "mv-025",
      "category": "movies",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a book-to-movie adaptation that you actually enjoyed?"
    },
    {
      "id": "mv-026",
      "category": "movies",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is a show you think had a really satisfying ending?"
    },
    {
      "id": "mv-027",
      "category": "movies",
      "mood": "fun",
      "level": "intermediate",
      "text": "Do you like binge-watching a whole season or watching one episode a week?"
    },
    {
      "id": "mv-028",
      "category": "movies",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is a movie soundtrack you still remember well?"
    },
    {
      "id": "mv-029",
      "category": "movies",
      "mood": "fun",
      "level": "intermediate",
      "text": "What movie quote do you find yourself using in real life?"
    },
    {
      "id": "mv-030",
      "category": "movies",
      "mood": "chill",
      "level": "intermediate",
      "text": "Have foreign films or series helped you learn about other cultures?"
    },
    {
      "id": "mv-031",
      "category": "movies",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a popular movie that you did not enjoy as much as others did?"
    },
    {
      "id": "mv-032",
      "category": "movies",
      "mood": "chill",
      "level": "intermediate",
      "text": "Which movie character reminds you a little bit of yourself?"
    },
    {
      "id": "mv-033",
      "category": "movies",
      "mood": "fun",
      "level": "intermediate",
      "text": "Do you care about movie reviews before watching, or avoid them?"
    },
    {
      "id": "mv-034",
      "category": "movies",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is a fictional world from a movie or show you would visit for a day?"
    },
    {
      "id": "mv-035",
      "category": "movies",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a comedy show or sitcom you can always rewatch for laughs?"
    },
    {
      "id": "mv-036",
      "category": "movies",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you notice cinematography and lighting, or focus mostly on the story?"
    },
    {
      "id": "mv-037",
      "category": "movies",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a movie trailer that tricked you into expecting something different?"
    },
    {
      "id": "mv-038",
      "category": "movies",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you feel about spoilers before watching a big release?"
    },
    {
      "id": "mv-039",
      "category": "movies",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a classic old movie that you think still holds up today?"
    },
    {
      "id": "mv-040",
      "category": "movies",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you like watching behind-the-scenes clips after finishing a show?"
    },
    {
      "id": "mv-041",
      "category": "movies",
      "mood": "deep",
      "level": "advanced",
      "text": "What makes a fictional character feel genuinely human and believable to you?"
    },
    {
      "id": "mv-042",
      "category": "movies",
      "mood": "deep",
      "level": "advanced",
      "text": "Why do you think people enjoy rewatching comfort shows they already know by heart?"
    },
    {
      "id": "mv-043",
      "category": "movies",
      "mood": "deep",
      "level": "advanced",
      "text": "How has streaming changed the way people talk about movies and TV together?"
    },
    {
      "id": "mv-044",
      "category": "movies",
      "mood": "deep",
      "level": "advanced",
      "text": "What is a movie that made you think differently about an everyday topic?"
    },
    {
      "id": "mv-045",
      "category": "movies",
      "mood": "deep",
      "level": "advanced",
      "text": "Do you think good stories should offer hope, or simply reflect real life honestly?"
    },
    {
      "id": "mv-046",
      "category": "movies",
      "mood": "deep",
      "level": "advanced",
      "text": "Why are mysteries and thrillers so effective at holding our attention?"
    },
    {
      "id": "mv-047",
      "category": "movies",
      "mood": "deep",
      "level": "advanced",
      "text": "How important is pacing when it comes to making a film memorable?"
    },
    {
      "id": "mv-048",
      "category": "movies",
      "mood": "deep",
      "level": "advanced",
      "text": "What do you think separates a timeless movie from one that just follows trends?"
    },
    {
      "id": "mv-049",
      "category": "movies",
      "mood": "deep",
      "level": "advanced",
      "text": "How do movies and shows influence the way people view other countries?"
    },
    {
      "id": "mv-050",
      "category": "movies",
      "mood": "deep",
      "level": "advanced",
      "text": "What is a scene from a film that stayed in your mind long after the credits rolled?"
    },
    {
      "id": "mu-001",
      "category": "music",
      "mood": "chill",
      "level": "beginner",
      "text": "What kind of music do you listen to the most?"
    },
    {
      "id": "mu-002",
      "category": "music",
      "mood": "fun",
      "level": "beginner",
      "text": "Who is a singer or band you really like right now?"
    },
    {
      "id": "mu-003",
      "category": "music",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you prefer listening to music with headphones or speakers?"
    },
    {
      "id": "mu-004",
      "category": "music",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a song that always makes you want to move or dance?"
    },
    {
      "id": "mu-005",
      "category": "music",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you listen to music while studying or working?"
    },
    {
      "id": "mu-006",
      "category": "music",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you like singing along to songs in the car or at home?"
    },
    {
      "id": "mu-007",
      "category": "music",
      "mood": "chill",
      "level": "beginner",
      "text": "What kind of music helps you relax at night?"
    },
    {
      "id": "mu-008",
      "category": "music",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a song that everyone in your country seems to know?"
    },
    {
      "id": "mu-009",
      "category": "music",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you play any musical instruments?"
    },
    {
      "id": "mu-010",
      "category": "music",
      "mood": "fun",
      "level": "beginner",
      "text": "Would you rather go to a big concert or a small live show?"
    },
    {
      "id": "mu-011",
      "category": "music",
      "mood": "chill",
      "level": "beginner",
      "text": "What instrument do you think sounds the nicest?"
    },
    {
      "id": "mu-012",
      "category": "music",
      "mood": "fun",
      "level": "beginner",
      "text": "What song do you like playing on a sunny morning?"
    },
    {
      "id": "mu-013",
      "category": "music",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you listen to podcasts or audiobooks as well as music?"
    },
    {
      "id": "mu-014",
      "category": "music",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer fast upbeat songs or slow calm songs?"
    },
    {
      "id": "mu-015",
      "category": "music",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you listen to songs in languages you do not understand?"
    },
    {
      "id": "mu-016",
      "category": "music",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a classic song from the past that you still love?"
    },
    {
      "id": "mu-017",
      "category": "music",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you make your own playlists or let apps choose for you?"
    },
    {
      "id": "mu-018",
      "category": "music",
      "mood": "fun",
      "level": "beginner",
      "text": "What kind of music makes a long walk or drive better?"
    },
    {
      "id": "mu-019",
      "category": "music",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a song that feels like winter or summer to you?"
    },
    {
      "id": "mu-020",
      "category": "music",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you like movie or video game music?"
    },
    {
      "id": "mu-021",
      "category": "music",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you usually discover new songs or artists?"
    },
    {
      "id": "mu-022",
      "category": "music",
      "mood": "fun",
      "level": "intermediate",
      "text": "What was the first album or song you remember being obsessed with?"
    },
    {
      "id": "mu-023",
      "category": "music",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you pay more attention to lyrics or to the melody and beat?"
    },
    {
      "id": "mu-024",
      "category": "music",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is the best live concert or performance you have ever seen?"
    },
    {
      "id": "mu-025",
      "category": "music",
      "mood": "chill",
      "level": "intermediate",
      "text": "How does your music taste change depending on your mood?"
    },
    {
      "id": "mu-026",
      "category": "music",
      "mood": "fun",
      "level": "intermediate",
      "text": "If you could learn any instrument instantly, which one would you pick?"
    },
    {
      "id": "mu-027",
      "category": "music",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is a song that reminds you of a specific trip or season in your life?"
    },
    {
      "id": "mu-028",
      "category": "music",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a genre of music you never expected to like, but enjoy now?"
    },
    {
      "id": "mu-029",
      "category": "music",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you think listening to English songs helps with learning the language?"
    },
    {
      "id": "mu-030",
      "category": "music",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a podcast topic you could listen to for an hour?"
    },
    {
      "id": "mu-031",
      "category": "music",
      "mood": "chill",
      "level": "intermediate",
      "text": "How has your favorite genre of music changed since you were a teenager?"
    },
    {
      "id": "mu-032",
      "category": "music",
      "mood": "fun",
      "level": "intermediate",
      "text": "If you had to share one song from your country right now, which would it be?"
    },
    {
      "id": "mu-033",
      "category": "music",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you prefer silence when you think, or gentle background music?"
    },
    {
      "id": "mu-034",
      "category": "music",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a song that always gives you energy during a workout or chore?"
    },
    {
      "id": "mu-035",
      "category": "music",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you enjoy instrumental music without any singing?"
    },
    {
      "id": "mu-036",
      "category": "music",
      "mood": "fun",
      "level": "intermediate",
      "text": "How do you feel about cover songs compared to the original versions?"
    },
    {
      "id": "mu-037",
      "category": "music",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is an artist whose style feels completely unique to you?"
    },
    {
      "id": "mu-038",
      "category": "music",
      "mood": "fun",
      "level": "intermediate",
      "text": "Do you ever repeat one single song twenty times in a row?"
    },
    {
      "id": "mu-039",
      "category": "music",
      "mood": "chill",
      "level": "intermediate",
      "text": "What role does music play in celebrations in your culture?"
    },
    {
      "id": "mu-040",
      "category": "music",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a good ambient sound, like rain, cafe noise, or ocean waves?"
    },
    {
      "id": "mu-041",
      "category": "music",
      "mood": "deep",
      "level": "advanced",
      "text": "Why do you think a single song can bring back emotions from years ago so clearly?"
    },
    {
      "id": "mu-042",
      "category": "music",
      "mood": "deep",
      "level": "advanced",
      "text": "How has streaming changed the way people value albums versus individual songs?"
    },
    {
      "id": "mu-043",
      "category": "music",
      "mood": "deep",
      "level": "advanced",
      "text": "What makes music feel universal even when listeners cannot understand the lyrics?"
    },
    {
      "id": "mu-044",
      "category": "music",
      "mood": "deep",
      "level": "advanced",
      "text": "How do artists balance making music they love with pleasing a wide audience?"
    },
    {
      "id": "mu-045",
      "category": "music",
      "mood": "deep",
      "level": "advanced",
      "text": "Do you think live music creates a different connection than recorded music?"
    },
    {
      "id": "mu-046",
      "category": "music",
      "mood": "deep",
      "level": "advanced",
      "text": "Why do people often turn to sad music when they are already feeling down?"
    },
    {
      "id": "mu-047",
      "category": "music",
      "mood": "deep",
      "level": "advanced",
      "text": "How does sharing a favorite song feel a bit like introducing someone to yourself?"
    },
    {
      "id": "mu-048",
      "category": "music",
      "mood": "deep",
      "level": "advanced",
      "text": "What is a lyric from a song that has stayed with you as good life advice?"
    },
    {
      "id": "mu-049",
      "category": "music",
      "mood": "deep",
      "level": "advanced",
      "text": "In what ways does AI music make you curious or concerned about creativity?"
    },
    {
      "id": "mu-050",
      "category": "music",
      "mood": "deep",
      "level": "advanced",
      "text": "How do sounds and silence shape our mood throughout a normal day?"
    },
    {
      "id": "bk-001",
      "category": "books",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you like reading books, or do you prefer other hobbies?"
    },
    {
      "id": "bk-002",
      "category": "books",
      "mood": "chill",
      "level": "beginner",
      "text": "What is the last book you read or started reading?"
    },
    {
      "id": "bk-003",
      "category": "books",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer paper books, e-books, or audiobooks?"
    },
    {
      "id": "bk-004",
      "category": "books",
      "mood": "chill",
      "level": "beginner",
      "text": "What kind of books do you enjoy most, like fiction, mystery, or biography?"
    },
    {
      "id": "bk-005",
      "category": "books",
      "mood": "fun",
      "level": "beginner",
      "text": "Where is your favorite spot to sit and read?"
    },
    {
      "id": "bk-006",
      "category": "books",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a book you loved when you were younger?"
    },
    {
      "id": "bk-007",
      "category": "books",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you like reading comics, manga, or graphic novels?"
    },
    {
      "id": "bk-008",
      "category": "books",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you prefer short stories or long novels?"
    },
    {
      "id": "bk-009",
      "category": "books",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you like borrowing books from a library or buying your own?"
    },
    {
      "id": "bk-010",
      "category": "books",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you like reading in the morning, afternoon, or before bed?"
    },
    {
      "id": "bk-011",
      "category": "books",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a book cover style that always catches your eye?"
    },
    {
      "id": "bk-012",
      "category": "books",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you prefer reading in your native language or in English?"
    },
    {
      "id": "bk-013",
      "category": "books",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you use a bookmark or fold the corner of the page?"
    },
    {
      "id": "bk-014",
      "category": "books",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a famous author from your country?"
    },
    {
      "id": "bk-015",
      "category": "books",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you like reading magazines or short articles online?"
    },
    {
      "id": "bk-016",
      "category": "books",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a book you would recommend to a friend?"
    },
    {
      "id": "bk-017",
      "category": "books",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you like books about real history or made-up worlds?"
    },
    {
      "id": "bk-018",
      "category": "books",
      "mood": "chill",
      "level": "beginner",
      "text": "How often do you visit a bookstore?"
    },
    {
      "id": "bk-019",
      "category": "books",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you judge a book by its first chapter?"
    },
    {
      "id": "bk-020",
      "category": "books",
      "mood": "chill",
      "level": "beginner",
      "text": "What helps you focus when reading in a busy place?"
    },
    {
      "id": "bk-021",
      "category": "books",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you usually decide which book to read next?"
    },
    {
      "id": "bk-022",
      "category": "books",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a fictional book world you would love to step into for a week?"
    },
    {
      "id": "bk-023",
      "category": "books",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you finish every book you start, or stop if you lose interest?"
    },
    {
      "id": "bk-024",
      "category": "books",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a book that made you stay up way too late reading?"
    },
    {
      "id": "bk-025",
      "category": "books",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is a nonfiction book that taught you something genuinely useful?"
    },
    {
      "id": "bk-026",
      "category": "books",
      "mood": "fun",
      "level": "intermediate",
      "text": "Do you prefer stories with lots of action or slow character development?"
    },
    {
      "id": "bk-027",
      "category": "books",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you remember the best ideas from books you read?"
    },
    {
      "id": "bk-028",
      "category": "books",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a book you think everyone should read at least once?"
    },
    {
      "id": "bk-029",
      "category": "books",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you enjoy talking about books with others, or keeping thoughts to yourself?"
    },
    {
      "id": "bk-030",
      "category": "books",
      "mood": "fun",
      "level": "intermediate",
      "text": "Do you ever read a book after seeing its movie adaptation?"
    },
    {
      "id": "bk-031",
      "category": "books",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is a cozy cafe or library memory you have?"
    },
    {
      "id": "bk-032",
      "category": "books",
      "mood": "fun",
      "level": "intermediate",
      "text": "What makes a villain or rival in a book feel really memorable?"
    },
    {
      "id": "bk-033",
      "category": "books",
      "mood": "chill",
      "level": "intermediate",
      "text": "How has reading changed for you compared to when you were in school?"
    },
    {
      "id": "bk-034",
      "category": "books",
      "mood": "fun",
      "level": "intermediate",
      "text": "Do you enjoy reading more than one book at the same time?"
    },
    {
      "id": "bk-035",
      "category": "books",
      "mood": "chill",
      "level": "intermediate",
      "text": "What kind of story helps you escape when life feels stressful?"
    },
    {
      "id": "bk-036",
      "category": "books",
      "mood": "fun",
      "level": "intermediate",
      "text": "If you wrote a book about a topic you know well, what would it be about?"
    },
    {
      "id": "bk-037",
      "category": "books",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you like highlighting sentences or writing notes in margins?"
    },
    {
      "id": "bk-038",
      "category": "books",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is an easy English book or graded reader you found helpful?"
    },
    {
      "id": "bk-039",
      "category": "books",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is the difference between reading a story and watching it on screen?"
    },
    {
      "id": "bk-040",
      "category": "books",
      "mood": "fun",
      "level": "intermediate",
      "text": "Do you prefer mysteries where you can guess the ending, or total twists?"
    },
    {
      "id": "bk-041",
      "category": "books",
      "mood": "deep",
      "level": "advanced",
      "text": "How can reading stories from other perspectives build empathy in real life?"
    },
    {
      "id": "bk-042",
      "category": "books",
      "mood": "deep",
      "level": "advanced",
      "text": "Why do you think people are having a harder time reading long books today?"
    },
    {
      "id": "bk-043",
      "category": "books",
      "mood": "deep",
      "level": "advanced",
      "text": "What is an idea or quote from a book that changed how you handle daily challenges?"
    },
    {
      "id": "bk-044",
      "category": "books",
      "mood": "deep",
      "level": "advanced",
      "text": "Do you think audiobooks give the same experience as reading printed words?"
    },
    {
      "id": "bk-045",
      "category": "books",
      "mood": "deep",
      "level": "advanced",
      "text": "Why do certain classic books remain relatable hundreds of years later?"
    },
    {
      "id": "bk-046",
      "category": "books",
      "mood": "deep",
      "level": "advanced",
      "text": "What makes a book’s ending feel earned rather than rushed?"
    },
    {
      "id": "bk-047",
      "category": "books",
      "mood": "deep",
      "level": "advanced",
      "text": "How do physical bookstores stay meaningful in an age of instant downloads?"
    },
    {
      "id": "bk-048",
      "category": "books",
      "mood": "deep",
      "level": "advanced",
      "text": "What do you think reading regularly does to the way a person speaks and thinks?"
    },
    {
      "id": "bk-049",
      "category": "books",
      "mood": "deep",
      "level": "advanced",
      "text": "Do you prefer books that comfort you or books that challenge your beliefs?"
    },
    {
      "id": "bk-050",
      "category": "books",
      "mood": "deep",
      "level": "advanced",
      "text": "If you could revisit one book for the very first time again, which would you pick?"
    },
    {
      "id": "hb-001",
      "category": "hobbies",
      "mood": "fun",
      "level": "beginner",
      "text": "What is your favorite hobby right now?"
    },
    {
      "id": "hb-002",
      "category": "hobbies",
      "mood": "chill",
      "level": "beginner",
      "text": "What do you enjoy doing on a quiet weekend afternoon?"
    },
    {
      "id": "hb-003",
      "category": "hobbies",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you enjoy drawing, painting, or making things with your hands?"
    },
    {
      "id": "hb-004",
      "category": "hobbies",
      "mood": "chill",
      "level": "beginner",
      "text": "How did you get into your favorite hobby?"
    },
    {
      "id": "hb-005",
      "category": "hobbies",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you like taking photos with your phone or a camera?"
    },
    {
      "id": "hb-006",
      "category": "hobbies",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you prefer indoor hobbies or outdoor hobbies?"
    },
    {
      "id": "hb-007",
      "category": "hobbies",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a hobby you loved when you were a child?"
    },
    {
      "id": "hb-008",
      "category": "hobbies",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you enjoy collecting anything?"
    },
    {
      "id": "hb-009",
      "category": "hobbies",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a new hobby you would love to try soon?"
    },
    {
      "id": "hb-010",
      "category": "hobbies",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you like gardening or taking care of houseplants?"
    },
    {
      "id": "hb-011",
      "category": "hobbies",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you enjoy writing stories, poems, or keeping a journal?"
    },
    {
      "id": "hb-012",
      "category": "hobbies",
      "mood": "chill",
      "level": "beginner",
      "text": "How much time each week do you usually spend on your hobbies?"
    },
    {
      "id": "hb-013",
      "category": "hobbies",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer creative hobbies or sporty hobbies?"
    },
    {
      "id": "hb-014",
      "category": "hobbies",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you like doing hobbies alone or with other people?"
    },
    {
      "id": "hb-015",
      "category": "hobbies",
      "mood": "fun",
      "level": "beginner",
      "text": "What is something you made that you are proud of?"
    },
    {
      "id": "hb-016",
      "category": "hobbies",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you like doing puzzles or brain teasers?"
    },
    {
      "id": "hb-017",
      "category": "hobbies",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a simple craft that looks really fun to learn?"
    },
    {
      "id": "hb-018",
      "category": "hobbies",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you like organizing things as a way to relax?"
    },
    {
      "id": "hb-019",
      "category": "hobbies",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a hobby you admire even if you cannot do it yourself?"
    },
    {
      "id": "hb-020",
      "category": "hobbies",
      "mood": "chill",
      "level": "beginner",
      "text": "What is the easiest hobby for someone with almost no free time?"
    },
    {
      "id": "hb-021",
      "category": "hobbies",
      "mood": "chill",
      "level": "intermediate",
      "text": "What hobby helps you completely forget about time when you do it?"
    },
    {
      "id": "hb-022",
      "category": "hobbies",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a hobby you tried once and quickly realized was not for you?"
    },
    {
      "id": "hb-023",
      "category": "hobbies",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you stay motivated to practice a hobby when you are a beginner?"
    },
    {
      "id": "hb-024",
      "category": "hobbies",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is an inexpensive hobby that gives a lot of happiness?"
    },
    {
      "id": "hb-025",
      "category": "hobbies",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you think it is okay to be bad at a hobby you genuinely enjoy?"
    },
    {
      "id": "hb-026",
      "category": "hobbies",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is something you learned from watching online tutorials?"
    },
    {
      "id": "hb-027",
      "category": "hobbies",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do your hobbies help balance out work or studying?"
    },
    {
      "id": "hb-028",
      "category": "hobbies",
      "mood": "fun",
      "level": "intermediate",
      "text": "If you joined a local club for a hobby tomorrow, which kind would it be?"
    },
    {
      "id": "hb-029",
      "category": "hobbies",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is a creative skill you wish you had kept practicing?"
    },
    {
      "id": "hb-030",
      "category": "hobbies",
      "mood": "fun",
      "level": "intermediate",
      "text": "What hobby makes you feel most proud when you finish a project?"
    },
    {
      "id": "hb-031",
      "category": "hobbies",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you like sharing your projects online or keeping them private?"
    },
    {
      "id": "hb-032",
      "category": "hobbies",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a cozy hobby that goes perfectly with rainy weather?"
    },
    {
      "id": "hb-033",
      "category": "hobbies",
      "mood": "chill",
      "level": "intermediate",
      "text": "Have your hobbies helped you meet good friends?"
    },
    {
      "id": "hb-034",
      "category": "hobbies",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a hobby that looks easy in videos but is actually tricky?"
    },
    {
      "id": "hb-035",
      "category": "hobbies",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you choose between relaxing passively and doing an active hobby?"
    },
    {
      "id": "hb-036",
      "category": "hobbies",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a skill from a hobby that ended up helping you in daily life?"
    },
    {
      "id": "hb-037",
      "category": "hobbies",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you prefer having one main hobby or trying lots of different ones?"
    },
    {
      "id": "hb-038",
      "category": "hobbies",
      "mood": "fun",
      "level": "intermediate",
      "text": "If you had a whole free month to learn one craft, what would you pick?"
    },
    {
      "id": "hb-039",
      "category": "hobbies",
      "mood": "chill",
      "level": "intermediate",
      "text": "What kind of creative projects inspire you the most?"
    },
    {
      "id": "hb-040",
      "category": "hobbies",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a small gift you could make by hand for a friend?"
    },
    {
      "id": "hb-041",
      "category": "hobbies",
      "mood": "deep",
      "level": "advanced",
      "text": "Why do you think people often feel pressure to turn hobbies into side jobs?"
    },
    {
      "id": "hb-042",
      "category": "hobbies",
      "mood": "deep",
      "level": "advanced",
      "text": "In a world focused on fast results, why do slow hands-on hobbies still matter?"
    },
    {
      "id": "hb-043",
      "category": "hobbies",
      "mood": "deep",
      "level": "advanced",
      "text": "How does making something with your hands feel different from buying it?"
    },
    {
      "id": "hb-044",
      "category": "hobbies",
      "mood": "deep",
      "level": "advanced",
      "text": "What does the hobby someone chooses say about how they like to recharge?"
    },
    {
      "id": "hb-045",
      "category": "hobbies",
      "mood": "deep",
      "level": "advanced",
      "text": "Why is it healthy to have at least one interest with no grades or deadlines?"
    },
    {
      "id": "hb-046",
      "category": "hobbies",
      "mood": "deep",
      "level": "advanced",
      "text": "How do you tell the difference between healthy curiosity and spreading yourself too thin?"
    },
    {
      "id": "hb-047",
      "category": "hobbies",
      "mood": "deep",
      "level": "advanced",
      "text": "How have online communities changed the way people learn niche hobbies?"
    },
    {
      "id": "hb-048",
      "category": "hobbies",
      "mood": "deep",
      "level": "advanced",
      "text": "What role does patience play when learning a creative or practical skill?"
    },
    {
      "id": "hb-049",
      "category": "hobbies",
      "mood": "deep",
      "level": "advanced",
      "text": "Do you think adults give themselves enough permission to play and experiment?"
    },
    {
      "id": "hb-050",
      "category": "hobbies",
      "mood": "deep",
      "level": "advanced",
      "text": "What hobby would you hope to keep doing happily when you are much older?"
    },
    {
      "id": "gm-001",
      "category": "games",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you enjoy playing video games, board games, or card games?"
    },
    {
      "id": "gm-002",
      "category": "games",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a favorite game from your childhood?"
    },
    {
      "id": "gm-003",
      "category": "games",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you prefer playing games alone or with friends?"
    },
    {
      "id": "gm-004",
      "category": "games",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a board game or card game you can play again and again?"
    },
    {
      "id": "gm-005",
      "category": "games",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you play games on your phone during breaks?"
    },
    {
      "id": "gm-006",
      "category": "games",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer racing games, puzzle games, or adventure games?"
    },
    {
      "id": "gm-007",
      "category": "games",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a game that is super easy to explain to new players?"
    },
    {
      "id": "gm-008",
      "category": "games",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you like playing chess, checkers, or similar strategy games?"
    },
    {
      "id": "gm-009",
      "category": "games",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a fun outdoor game you played when you were younger?"
    },
    {
      "id": "gm-010",
      "category": "games",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer winning fast or playing a long exciting match?"
    },
    {
      "id": "gm-011",
      "category": "games",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a game that makes everyone laugh?"
    },
    {
      "id": "gm-012",
      "category": "games",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer team games or one-on-one games?"
    },
    {
      "id": "gm-013",
      "category": "games",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a word game or trivia game you enjoy?"
    },
    {
      "id": "gm-014",
      "category": "games",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you like games with good stories or quick matches?"
    },
    {
      "id": "gm-015",
      "category": "games",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you ever watch other people play games online?"
    },
    {
      "id": "gm-016",
      "category": "games",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a classic game almost everyone knows how to play?"
    },
    {
      "id": "gm-017",
      "category": "games",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you prefer cooperative games where everyone works together?"
    },
    {
      "id": "gm-018",
      "category": "games",
      "mood": "fun",
      "level": "beginner",
      "text": "How often do you play games during the week?"
    },
    {
      "id": "gm-019",
      "category": "games",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a relaxing game you play to unwind?"
    },
    {
      "id": "gm-020",
      "category": "games",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer playing with a controller, keyboard, or touchscreen?"
    },
    {
      "id": "gm-021",
      "category": "games",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a video game or board game world you really admired?"
    },
    {
      "id": "gm-022",
      "category": "games",
      "mood": "chill",
      "level": "intermediate",
      "text": "What makes a game fun even when you lose?"
    },
    {
      "id": "gm-023",
      "category": "games",
      "mood": "fun",
      "level": "intermediate",
      "text": "Are you a planner who thinks five moves ahead, or do you improvise?"
    },
    {
      "id": "gm-024",
      "category": "games",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is a game that helped you make friends or bond with family?"
    },
    {
      "id": "gm-025",
      "category": "games",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a game that looks simple at first but takes real skill to master?"
    },
    {
      "id": "gm-026",
      "category": "games",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you think video games can help people practice English?"
    },
    {
      "id": "gm-027",
      "category": "games",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is the most memorable comeback or close match you remember?"
    },
    {
      "id": "gm-028",
      "category": "games",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you prefer games with a clear ending or endless sandbox games?"
    },
    {
      "id": "gm-029",
      "category": "games",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a classic game you think deserves a modern remake?"
    },
    {
      "id": "gm-030",
      "category": "games",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you handle playing with someone who is super competitive?"
    },
    {
      "id": "gm-031",
      "category": "games",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a great game to bring to a casual family gathering?"
    },
    {
      "id": "gm-032",
      "category": "games",
      "mood": "chill",
      "level": "intermediate",
      "text": "How does music or sound design make a game feel more exciting?"
    },
    {
      "id": "gm-033",
      "category": "games",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a game rule that groups always seem to argue about?"
    },
    {
      "id": "gm-034",
      "category": "games",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you enjoy escape rooms or real-life puzzle challenges?"
    },
    {
      "id": "gm-035",
      "category": "games",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a game character whose design or personality you really like?"
    },
    {
      "id": "gm-036",
      "category": "games",
      "mood": "chill",
      "level": "intermediate",
      "text": "What helps you stop playing when you realize you have played for too long?"
    },
    {
      "id": "gm-037",
      "category": "games",
      "mood": "fun",
      "level": "intermediate",
      "text": "If you could design a simple game for voice rooms, what would it be like?"
    },
    {
      "id": "gm-038",
      "category": "games",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is a game genre you tried recently that surprised you?"
    },
    {
      "id": "gm-039",
      "category": "games",
      "mood": "fun",
      "level": "intermediate",
      "text": "Do you prefer games based on luck, skill, or a mix of both?"
    },
    {
      "id": "gm-040",
      "category": "games",
      "mood": "chill",
      "level": "intermediate",
      "text": "What makes a board game night feel welcoming for beginners?"
    },
    {
      "id": "gm-041",
      "category": "games",
      "mood": "deep",
      "level": "advanced",
      "text": "What can you learn about someone’s personality by playing a friendly game with them?"
    },
    {
      "id": "gm-042",
      "category": "games",
      "mood": "deep",
      "level": "advanced",
      "text": "Why do you think people enjoy challenging games even when they can be frustrating?"
    },
    {
      "id": "gm-043",
      "category": "games",
      "mood": "deep",
      "level": "advanced",
      "text": "How has gaming changed from being a quiet hobby to a global social space?"
    },
    {
      "id": "gm-044",
      "category": "games",
      "mood": "deep",
      "level": "advanced",
      "text": "What separates healthy friendly competition from taking a game too seriously?"
    },
    {
      "id": "gm-045",
      "category": "games",
      "mood": "deep",
      "level": "advanced",
      "text": "Why do cooperative games often build stronger teamwork than competitive ones?"
    },
    {
      "id": "gm-046",
      "category": "games",
      "mood": "deep",
      "level": "advanced",
      "text": "In what ways can well-designed games actually teach useful real-world skills?"
    },
    {
      "id": "gm-047",
      "category": "games",
      "mood": "deep",
      "level": "advanced",
      "text": "How do you balance enjoying modern digital games with offline time?"
    },
    {
      "id": "gm-048",
      "category": "games",
      "mood": "deep",
      "level": "advanced",
      "text": "What makes storytelling in video games different from storytelling in movies?"
    },
    {
      "id": "gm-049",
      "category": "games",
      "mood": "deep",
      "level": "advanced",
      "text": "Why do nostalgic games from childhood still feel so comforting years later?"
    },
    {
      "id": "gm-050",
      "category": "games",
      "mood": "deep",
      "level": "advanced",
      "text": "How do fair rules and good sportsmanship shape how we handle setbacks in life?"
    },
    {
      "id": "sp-001",
      "category": "sports",
      "mood": "fun",
      "level": "beginner",
      "text": "What is your favorite sport to watch or play?"
    },
    {
      "id": "sp-002",
      "category": "sports",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you like going for walks every day?"
    },
    {
      "id": "sp-003",
      "category": "sports",
      "mood": "fun",
      "level": "beginner",
      "text": "What is the most popular sport in your country?"
    },
    {
      "id": "sp-004",
      "category": "sports",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you prefer exercising in the morning or in the evening?"
    },
    {
      "id": "sp-005",
      "category": "sports",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer team sports or individual sports?"
    },
    {
      "id": "sp-006",
      "category": "sports",
      "mood": "chill",
      "level": "beginner",
      "text": "What do you usually do to stay active during the week?"
    },
    {
      "id": "sp-007",
      "category": "sports",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you like swimming, cycling, or running more?"
    },
    {
      "id": "sp-008",
      "category": "sports",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you enjoy going to the gym or working out at home?"
    },
    {
      "id": "sp-009",
      "category": "sports",
      "mood": "fun",
      "level": "beginner",
      "text": "What sport did you play the most when you were in school?"
    },
    {
      "id": "sp-010",
      "category": "sports",
      "mood": "chill",
      "level": "beginner",
      "text": "How do you feel after getting a good walk or workout?"
    },
    {
      "id": "sp-011",
      "category": "sports",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer watching sports live at a stadium or on TV?"
    },
    {
      "id": "sp-012",
      "category": "sports",
      "mood": "chill",
      "level": "beginner",
      "text": "What kind of stretching or calm exercise do you enjoy?"
    },
    {
      "id": "sp-013",
      "category": "sports",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a winter sport you think looks really fun?"
    },
    {
      "id": "sp-014",
      "category": "sports",
      "mood": "chill",
      "level": "beginner",
      "text": "How much water do you usually drink in a day?"
    },
    {
      "id": "sp-015",
      "category": "sports",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you follow big events like the Olympics or World Cup?"
    },
    {
      "id": "sp-016",
      "category": "sports",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a simple healthy habit you already do well?"
    },
    {
      "id": "sp-017",
      "category": "sports",
      "mood": "fun",
      "level": "beginner",
      "text": "What sport would you like to try for the first time?"
    },
    {
      "id": "sp-018",
      "category": "sports",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you prefer exercising with music or without music?"
    },
    {
      "id": "sp-019",
      "category": "sports",
      "mood": "fun",
      "level": "beginner",
      "text": "Who is an athlete you admire?"
    },
    {
      "id": "sp-020",
      "category": "sports",
      "mood": "chill",
      "level": "beginner",
      "text": "What helps you get enough rest during a busy week?"
    },
    {
      "id": "sp-021",
      "category": "sports",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you stay motivated to exercise when you feel lazy?"
    },
    {
      "id": "sp-022",
      "category": "sports",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a memorable sports match or game you will never forget?"
    },
    {
      "id": "sp-023",
      "category": "sports",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you take care of your energy on days when you sit a lot?"
    },
    {
      "id": "sp-024",
      "category": "sports",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a sport from another country that looks interesting to you?"
    },
    {
      "id": "sp-025",
      "category": "sports",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you prefer working out with a friend or on your own?"
    },
    {
      "id": "sp-026",
      "category": "sports",
      "mood": "fun",
      "level": "intermediate",
      "text": "What makes a sport exciting to watch even if you do not play it?"
    },
    {
      "id": "sp-027",
      "category": "sports",
      "mood": "chill",
      "level": "intermediate",
      "text": "How does physical activity affect your mood and stress levels?"
    },
    {
      "id": "sp-028",
      "category": "sports",
      "mood": "fun",
      "level": "intermediate",
      "text": "Have you ever joined a local race, tournament, or friendly match?"
    },
    {
      "id": "sp-029",
      "category": "sports",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is one healthy habit you would like to make more consistent?"
    },
    {
      "id": "sp-030",
      "category": "sports",
      "mood": "fun",
      "level": "intermediate",
      "text": "What sport do you think requires the most mental focus?"
    },
    {
      "id": "sp-031",
      "category": "sports",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you recover when you feel tired or overworked?"
    },
    {
      "id": "sp-032",
      "category": "sports",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a common myth about fitness that people often believe?"
    },
    {
      "id": "sp-033",
      "category": "sports",
      "mood": "chill",
      "level": "intermediate",
      "text": "How has your approach to health changed compared to a few years ago?"
    },
    {
      "id": "sp-034",
      "category": "sports",
      "mood": "fun",
      "level": "intermediate",
      "text": "Which outdoor activity feels more like fun than exercise to you?"
    },
    {
      "id": "sp-035",
      "category": "sports",
      "mood": "chill",
      "level": "intermediate",
      "text": "What role does good sleep play in how you feel the next day?"
    },
    {
      "id": "sp-036",
      "category": "sports",
      "mood": "fun",
      "level": "intermediate",
      "text": "What makes a great coach or fitness instructor?"
    },
    {
      "id": "sp-037",
      "category": "sports",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you build a realistic fitness goal without burning out?"
    },
    {
      "id": "sp-038",
      "category": "sports",
      "mood": "fun",
      "level": "intermediate",
      "text": "Do you prefer fast exciting sports or calm steady ones?"
    },
    {
      "id": "sp-039",
      "category": "sports",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is one small change that helped your physical health recently?"
    },
    {
      "id": "sp-040",
      "category": "sports",
      "mood": "fun",
      "level": "intermediate",
      "text": "If you could learn any martial art or dance style, which would it be?"
    },
    {
      "id": "sp-041",
      "category": "sports",
      "mood": "deep",
      "level": "advanced",
      "text": "What can playing sports teach people about handling both winning and losing?"
    },
    {
      "id": "sp-042",
      "category": "sports",
      "mood": "deep",
      "level": "advanced",
      "text": "Why do major sporting events bring strangers in a country closer together?"
    },
    {
      "id": "sp-043",
      "category": "sports",
      "mood": "deep",
      "level": "advanced",
      "text": "How do modern desk jobs make staying healthy harder, and what actually helps?"
    },
    {
      "id": "sp-044",
      "category": "sports",
      "mood": "deep",
      "level": "advanced",
      "text": "What does good sportsmanship look like when a match gets tense?"
    },
    {
      "id": "sp-045",
      "category": "sports",
      "mood": "deep",
      "level": "advanced",
      "text": "Why do you think consistency matters more than intensity when building health?"
    },
    {
      "id": "sp-046",
      "category": "sports",
      "mood": "deep",
      "level": "advanced",
      "text": "How do you keep a healthy relationship with fitness instead of chasing perfection?"
    },
    {
      "id": "sp-047",
      "category": "sports",
      "mood": "deep",
      "level": "advanced",
      "text": "In what ways does mental well-being connect directly to physical health?"
    },
    {
      "id": "sp-048",
      "category": "sports",
      "mood": "deep",
      "level": "advanced",
      "text": "Do you think schools spend enough time teaching students enjoyable ways to stay active?"
    },
    {
      "id": "sp-049",
      "category": "sports",
      "mood": "deep",
      "level": "advanced",
      "text": "What lesson from teamwork in sports carries over nicely into everyday life?"
    },
    {
      "id": "sp-050",
      "category": "sports",
      "mood": "deep",
      "level": "advanced",
      "text": "How has technology like smartwatches changed the way people think about exercise?"
    },
    {
      "id": "nt-001",
      "category": "nature",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you prefer spending time in parks, forests, or near water?"
    },
    {
      "id": "nt-002",
      "category": "nature",
      "mood": "fun",
      "level": "beginner",
      "text": "What is your favorite animal?"
    },
    {
      "id": "nt-003",
      "category": "nature",
      "mood": "chill",
      "level": "beginner",
      "text": "What kind of weather makes you feel the happiest?"
    },
    {
      "id": "nt-004",
      "category": "nature",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer cats, dogs, or another kind of pet?"
    },
    {
      "id": "nt-005",
      "category": "nature",
      "mood": "chill",
      "level": "beginner",
      "text": "What is your favorite flower, tree, or plant?"
    },
    {
      "id": "nt-006",
      "category": "nature",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you like sunny days, rainy days, or snowy days more?"
    },
    {
      "id": "nt-007",
      "category": "nature",
      "mood": "chill",
      "level": "beginner",
      "text": "Is there a nice park or green space near where you live?"
    },
    {
      "id": "nt-008",
      "category": "nature",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you enjoy watching the sunset or the sunrise?"
    },
    {
      "id": "nt-009",
      "category": "nature",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you like going on hikes or easy walks in nature?"
    },
    {
      "id": "nt-010",
      "category": "nature",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a wild animal you would love to see from a safe distance?"
    },
    {
      "id": "nt-011",
      "category": "nature",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you like listening to the sound of rain at night?"
    },
    {
      "id": "nt-012",
      "category": "nature",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer summer heat or winter cold?"
    },
    {
      "id": "nt-013",
      "category": "nature",
      "mood": "chill",
      "level": "beginner",
      "text": "Have you ever tried camping or sleeping outdoors?"
    },
    {
      "id": "nt-014",
      "category": "nature",
      "mood": "fun",
      "level": "beginner",
      "text": "What is the prettiest place in nature you have seen?"
    },
    {
      "id": "nt-015",
      "category": "nature",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you enjoy having plants inside your home?"
    },
    {
      "id": "nt-016",
      "category": "nature",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you like looking at the stars on a clear night?"
    },
    {
      "id": "nt-017",
      "category": "nature",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a fun outdoor picnic food?"
    },
    {
      "id": "nt-018",
      "category": "nature",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer rivers, lakes, or the ocean?"
    },
    {
      "id": "nt-019",
      "category": "nature",
      "mood": "chill",
      "level": "beginner",
      "text": "How often do you spend time outside in fresh air?"
    },
    {
      "id": "nt-020",
      "category": "nature",
      "mood": "fun",
      "level": "beginner",
      "text": "What season looks the most beautiful where you live?"
    },
    {
      "id": "nt-021",
      "category": "nature",
      "mood": "chill",
      "level": "intermediate",
      "text": "How does spending time outdoors change your mood when you feel stressed?"
    },
    {
      "id": "nt-022",
      "category": "nature",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a natural place in your country that visitors should definitely see?"
    },
    {
      "id": "nt-023",
      "category": "nature",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is a simple habit you do to be kinder to the environment?"
    },
    {
      "id": "nt-024",
      "category": "nature",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is the most memorable weather event you have experienced?"
    },
    {
      "id": "nt-025",
      "category": "nature",
      "mood": "chill",
      "level": "intermediate",
      "text": "If you could wake up to one natural view every morning, what would it be?"
    },
    {
      "id": "nt-026",
      "category": "nature",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a cool fact about animals or nature that you remember?"
    },
    {
      "id": "nt-027",
      "category": "nature",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you prefer lively beaches or quiet empty trails?"
    },
    {
      "id": "nt-028",
      "category": "nature",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is an outdoor adventure you still want to try someday?"
    },
    {
      "id": "nt-029",
      "category": "nature",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do the seasons affect your energy and daily routine?"
    },
    {
      "id": "nt-030",
      "category": "nature",
      "mood": "fun",
      "level": "intermediate",
      "text": "If you had a small backyard garden, what would you grow?"
    },
    {
      "id": "nt-031",
      "category": "nature",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is a peaceful outdoor memory from your childhood?"
    },
    {
      "id": "nt-032",
      "category": "nature",
      "mood": "fun",
      "level": "intermediate",
      "text": "Have you ever watched a pet do something surprisingly clever?"
    },
    {
      "id": "nt-033",
      "category": "nature",
      "mood": "chill",
      "level": "intermediate",
      "text": "How easy is it to find quiet green spaces in your city?"
    },
    {
      "id": "nt-034",
      "category": "nature",
      "mood": "fun",
      "level": "intermediate",
      "text": "What natural wonder in the world would you love to visit?"
    },
    {
      "id": "nt-035",
      "category": "nature",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you think pets make a home feel happier?"
    },
    {
      "id": "nt-036",
      "category": "nature",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is the best time of day to take a walk in your neighborhood?"
    },
    {
      "id": "nt-037",
      "category": "nature",
      "mood": "chill",
      "level": "intermediate",
      "text": "How does fresh air compare to staying in air conditioning all day?"
    },
    {
      "id": "nt-038",
      "category": "nature",
      "mood": "fun",
      "level": "intermediate",
      "text": "Would you enjoy living in a quiet town surrounded by nature?"
    },
    {
      "id": "nt-039",
      "category": "nature",
      "mood": "chill",
      "level": "intermediate",
      "text": "What small step can ordinary people take to reduce waste?"
    },
    {
      "id": "nt-040",
      "category": "nature",
      "mood": "fun",
      "level": "intermediate",
      "text": "What sounds in nature do you find the most calming?"
    },
    {
      "id": "nt-041",
      "category": "nature",
      "mood": "deep",
      "level": "advanced",
      "text": "Why do you think human beings feel calmer around trees, water, and open skies?"
    },
    {
      "id": "nt-042",
      "category": "nature",
      "mood": "deep",
      "level": "advanced",
      "text": "How can busy cities include more green space for everyday people to enjoy?"
    },
    {
      "id": "nt-043",
      "category": "nature",
      "mood": "deep",
      "level": "advanced",
      "text": "What is one environmental issue that feels easiest for individuals to act on?"
    },
    {
      "id": "nt-044",
      "category": "nature",
      "mood": "deep",
      "level": "advanced",
      "text": "Do you think modern life has made people feel too disconnected from nature?"
    },
    {
      "id": "nt-045",
      "category": "nature",
      "mood": "deep",
      "level": "advanced",
      "text": "How does noticing the changing seasons help us slow down and appreciate time?"
    },
    {
      "id": "nt-046",
      "category": "nature",
      "mood": "deep",
      "level": "advanced",
      "text": "What can cities learn from smaller towns about living closer to nature?"
    },
    {
      "id": "nt-047",
      "category": "nature",
      "mood": "deep",
      "level": "advanced",
      "text": "Why do you think protecting wildlife matters even for people living in big cities?"
    },
    {
      "id": "nt-048",
      "category": "nature",
      "mood": "deep",
      "level": "advanced",
      "text": "How might spending more time outdoors each week change how communities feel?"
    },
    {
      "id": "nt-049",
      "category": "nature",
      "mood": "deep",
      "level": "advanced",
      "text": "What is the balance between enjoying nature for tourism and keeping it protected?"
    },
    {
      "id": "nt-050",
      "category": "nature",
      "mood": "deep",
      "level": "advanced",
      "text": "How does nature remind you to be patient when things take time to grow?"
    },
    {
      "id": "tc-001",
      "category": "tech",
      "mood": "chill",
      "level": "beginner",
      "text": "Which app on your phone do you use the most every day?"
    },
    {
      "id": "tc-002",
      "category": "tech",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer using a phone, a tablet, or a laptop?"
    },
    {
      "id": "tc-003",
      "category": "tech",
      "mood": "chill",
      "level": "beginner",
      "text": "How do you usually stay in touch with friends online?"
    },
    {
      "id": "tc-004",
      "category": "tech",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer texting or sending voice messages?"
    },
    {
      "id": "tc-005",
      "category": "tech",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a website or app that helps you learn English?"
    },
    {
      "id": "tc-006",
      "category": "tech",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer dark mode or light mode on your devices?"
    },
    {
      "id": "tc-007",
      "category": "tech",
      "mood": "chill",
      "level": "beginner",
      "text": "What is one piece of technology you use first thing in the morning?"
    },
    {
      "id": "tc-008",
      "category": "tech",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you like watching short videos or longer videos on YouTube?"
    },
    {
      "id": "tc-009",
      "category": "tech",
      "mood": "chill",
      "level": "beginner",
      "text": "How often do you take breaks from your phone?"
    },
    {
      "id": "tc-010",
      "category": "tech",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer wired headphones or wireless earbuds?"
    },
    {
      "id": "tc-011",
      "category": "tech",
      "mood": "chill",
      "level": "beginner",
      "text": "What is the most useful gadget you own?"
    },
    {
      "id": "tc-012",
      "category": "tech",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you use emojis a lot when you chat, or keep messages plain?"
    },
    {
      "id": "tc-013",
      "category": "tech",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you prefer reading news online or hearing it from friends?"
    },
    {
      "id": "tc-014",
      "category": "tech",
      "mood": "fun",
      "level": "beginner",
      "text": "What was your very first mobile phone like?"
    },
    {
      "id": "tc-015",
      "category": "tech",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you use maps on your phone when walking around a new place?"
    },
    {
      "id": "tc-016",
      "category": "tech",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you enjoy trying new apps, or sticking to the ones you know?"
    },
    {
      "id": "tc-017",
      "category": "tech",
      "mood": "chill",
      "level": "beginner",
      "text": "How do you keep your photos organized?"
    },
    {
      "id": "tc-018",
      "category": "tech",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a tech skill you would like to learn?"
    },
    {
      "id": "tc-019",
      "category": "tech",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you prefer shopping with cash or paying with your phone?"
    },
    {
      "id": "tc-020",
      "category": "tech",
      "mood": "fun",
      "level": "beginner",
      "text": "What kind of videos do you watch when you want to relax?"
    },
    {
      "id": "tc-021",
      "category": "tech",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you manage notifications so your phone does not distract you?"
    },
    {
      "id": "tc-022",
      "category": "tech",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a cool use of AI that has actually helped you recently?"
    },
    {
      "id": "tc-023",
      "category": "tech",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is one thing technology has made way easier in the last ten years?"
    },
    {
      "id": "tc-024",
      "category": "tech",
      "mood": "fun",
      "level": "intermediate",
      "text": "If you could delete one annoying feature from social media, what would it be?"
    },
    {
      "id": "tc-025",
      "category": "tech",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you decide which apps are worth keeping on your phone?"
    },
    {
      "id": "tc-026",
      "category": "tech",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a future invention you hope to see in your lifetime?"
    },
    {
      "id": "tc-027",
      "category": "tech",
      "mood": "chill",
      "level": "intermediate",
      "text": "Have you ever tried taking a full day away from social media?"
    },
    {
      "id": "tc-028",
      "category": "tech",
      "mood": "fun",
      "level": "intermediate",
      "text": "What makes a video call feel natural instead of awkward?"
    },
    {
      "id": "tc-029",
      "category": "tech",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you check whether information you see online is actually reliable?"
    },
    {
      "id": "tc-030",
      "category": "tech",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is an old piece of technology that you still miss a little bit?"
    },
    {
      "id": "tc-031",
      "category": "tech",
      "mood": "chill",
      "level": "intermediate",
      "text": "How has online learning changed the way people pick up new skills?"
    },
    {
      "id": "tc-032",
      "category": "tech",
      "mood": "fun",
      "level": "intermediate",
      "text": "Do you prefer smart home gadgets or simple traditional switches?"
    },
    {
      "id": "tc-033",
      "category": "tech",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is the best thing about being able to talk to people around the world online?"
    },
    {
      "id": "tc-034",
      "category": "tech",
      "mood": "fun",
      "level": "intermediate",
      "text": "What app helps you stay organized without feeling complicated?"
    },
    {
      "id": "tc-035",
      "category": "tech",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you protect your privacy when using everyday apps?"
    },
    {
      "id": "tc-036",
      "category": "tech",
      "mood": "fun",
      "level": "intermediate",
      "text": "Do you think self-driving cars will become normal in your city?"
    },
    {
      "id": "tc-037",
      "category": "tech",
      "mood": "chill",
      "level": "intermediate",
      "text": "What kind of online content makes you feel inspired instead of tired?"
    },
    {
      "id": "tc-038",
      "category": "tech",
      "mood": "fun",
      "level": "intermediate",
      "text": "If you could automate one boring chore with a robot, which would it be?"
    },
    {
      "id": "tc-039",
      "category": "tech",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you know when you have spent too much time looking at screens?"
    },
    {
      "id": "tc-040",
      "category": "tech",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a piece of software or tool you recommend to almost everyone?"
    },
    {
      "id": "tc-041",
      "category": "tech",
      "mood": "deep",
      "level": "advanced",
      "text": "How has constant connectivity changed the quality of face-to-face conversations?"
    },
    {
      "id": "tc-042",
      "category": "tech",
      "mood": "deep",
      "level": "advanced",
      "text": "Where do you draw the line between helpful AI tools and relying on them too much?"
    },
    {
      "id": "tc-043",
      "category": "tech",
      "mood": "deep",
      "level": "advanced",
      "text": "In what ways does social media bring people together, and in what ways does it isolate them?"
    },
    {
      "id": "tc-044",
      "category": "tech",
      "mood": "deep",
      "level": "advanced",
      "text": "What habits help you stay in control of your attention in a noisy digital world?"
    },
    {
      "id": "tc-045",
      "category": "tech",
      "mood": "deep",
      "level": "advanced",
      "text": "How do you think education will change as translation and AI tools improve?"
    },
    {
      "id": "tc-046",
      "category": "tech",
      "mood": "deep",
      "level": "advanced",
      "text": "What human skills become even more valuable as machines get smarter?"
    },
    {
      "id": "tc-047",
      "category": "tech",
      "mood": "deep",
      "level": "advanced",
      "text": "Do you think people today have too much choice because of the internet?"
    },
    {
      "id": "tc-048",
      "category": "tech",
      "mood": "deep",
      "level": "advanced",
      "text": "How can technology be designed to support rest and focus rather than addiction?"
    },
    {
      "id": "tc-049",
      "category": "tech",
      "mood": "deep",
      "level": "advanced",
      "text": "Why do real-time voice conversations feel so much warmer than just texting?"
    },
    {
      "id": "tc-050",
      "category": "tech",
      "mood": "deep",
      "level": "advanced",
      "text": "What is one piece of technology you think society genuinely needs to slow down with?"
    },
    {
      "id": "wk-001",
      "category": "work",
      "mood": "chill",
      "level": "beginner",
      "text": "Are you working, studying, or taking a break right now?"
    },
    {
      "id": "wk-002",
      "category": "work",
      "mood": "chill",
      "level": "beginner",
      "text": "What was your favorite subject in school?"
    },
    {
      "id": "wk-003",
      "category": "work",
      "mood": "fun",
      "level": "beginner",
      "text": "What job did you want to do when you were a child?"
    },
    {
      "id": "wk-004",
      "category": "work",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you prefer studying or working alone, or in a team?"
    },
    {
      "id": "wk-005",
      "category": "work",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer working from home or going to an office or school?"
    },
    {
      "id": "wk-006",
      "category": "work",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a skill you are trying to improve right now?"
    },
    {
      "id": "wk-007",
      "category": "work",
      "mood": "fun",
      "level": "beginner",
      "text": "What time of day do you learn things the fastest?"
    },
    {
      "id": "wk-008",
      "category": "work",
      "mood": "chill",
      "level": "beginner",
      "text": "Who was a teacher you really liked?"
    },
    {
      "id": "wk-009",
      "category": "work",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer writing notes on paper or typing on a computer?"
    },
    {
      "id": "wk-010",
      "category": "work",
      "mood": "chill",
      "level": "beginner",
      "text": "What do you usually do when you finish a hard task?"
    },
    {
      "id": "wk-011",
      "category": "work",
      "mood": "fun",
      "level": "beginner",
      "text": "What is something new you learned this month?"
    },
    {
      "id": "wk-012",
      "category": "work",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you prefer practical hands-on learning or reading books?"
    },
    {
      "id": "wk-013",
      "category": "work",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a job that looks really interesting to try for one day?"
    },
    {
      "id": "wk-014",
      "category": "work",
      "mood": "chill",
      "level": "beginner",
      "text": "How do you take breaks when you are studying or working?"
    },
    {
      "id": "wk-015",
      "category": "work",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a language besides English that you would like to learn?"
    },
    {
      "id": "wk-016",
      "category": "work",
      "mood": "chill",
      "level": "beginner",
      "text": "What helps you stay focused during a long class or meeting?"
    },
    {
      "id": "wk-017",
      "category": "work",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer morning classes or afternoon classes?"
    },
    {
      "id": "wk-018",
      "category": "work",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a topic you enjoy reading or watching videos about?"
    },
    {
      "id": "wk-019",
      "category": "work",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you like working with numbers, words, people, or ideas?"
    },
    {
      "id": "wk-020",
      "category": "work",
      "mood": "chill",
      "level": "beginner",
      "text": "What makes a workspace feel comfortable for you?"
    },
    {
      "id": "wk-021",
      "category": "work",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is the most useful lesson you learned from a teacher or mentor?"
    },
    {
      "id": "wk-022",
      "category": "work",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a soft skill that matters more than people usually realize?"
    },
    {
      "id": "wk-023",
      "category": "work",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you stop yourself from procrastinating on a big project?"
    },
    {
      "id": "wk-024",
      "category": "work",
      "mood": "fun",
      "level": "intermediate",
      "text": "What makes a coworker or classmate easy and enjoyable to work with?"
    },
    {
      "id": "wk-025",
      "category": "work",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you practice English outside of voice rooms?"
    },
    {
      "id": "wk-026",
      "category": "work",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a job you respect a lot because of how hard it is?"
    },
    {
      "id": "wk-027",
      "category": "work",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you handle feeling overwhelmed when deadlines pile up?"
    },
    {
      "id": "wk-028",
      "category": "work",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is something you learned at school that you still use in real life?"
    },
    {
      "id": "wk-029",
      "category": "work",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you prefer steady predictable work or changing projects every week?"
    },
    {
      "id": "wk-030",
      "category": "work",
      "mood": "fun",
      "level": "intermediate",
      "text": "What kind of feedback helps you improve the most?"
    },
    {
      "id": "wk-031",
      "category": "work",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you stay confident when you make a mistake while learning?"
    },
    {
      "id": "wk-032",
      "category": "work",
      "mood": "fun",
      "level": "intermediate",
      "text": "If you could take any free college course purely for fun, what would it be?"
    },
    {
      "id": "wk-033",
      "category": "work",
      "mood": "chill",
      "level": "intermediate",
      "text": "What separates a good manager or leader from a stressful one?"
    },
    {
      "id": "wk-034",
      "category": "work",
      "mood": "fun",
      "level": "intermediate",
      "text": "How has learning online helped you compared to traditional classrooms?"
    },
    {
      "id": "wk-035",
      "category": "work",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is one career or study goal you want to reach in the next year?"
    },
    {
      "id": "wk-036",
      "category": "work",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a small reward you give yourself after finishing something tough?"
    },
    {
      "id": "wk-037",
      "category": "work",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you decide whether a task needs to be perfect or just good enough?"
    },
    {
      "id": "wk-038",
      "category": "work",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is the best advice someone gave you about interviews or presentations?"
    },
    {
      "id": "wk-039",
      "category": "work",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you prefer learning slowly and deeply, or picking up quick tips?"
    },
    {
      "id": "wk-040",
      "category": "work",
      "mood": "fun",
      "level": "intermediate",
      "text": "What subject should schools teach that they usually skip?"
    },
    {
      "id": "wk-041",
      "category": "work",
      "mood": "deep",
      "level": "advanced",
      "text": "What makes work feel meaningful beyond just earning a paycheck?"
    },
    {
      "id": "wk-042",
      "category": "work",
      "mood": "deep",
      "level": "advanced",
      "text": "How do you find a healthy balance between ambition and resting well?"
    },
    {
      "id": "wk-043",
      "category": "work",
      "mood": "deep",
      "level": "advanced",
      "text": "Why do you think people learn faster when they feel safe making mistakes?"
    },
    {
      "id": "wk-044",
      "category": "work",
      "mood": "deep",
      "level": "advanced",
      "text": "How has remote work changed the way people think about freedom and community?"
    },
    {
      "id": "wk-045",
      "category": "work",
      "mood": "deep",
      "level": "advanced",
      "text": "What is the difference between working hard and working thoughtfully?"
    },
    {
      "id": "wk-046",
      "category": "work",
      "mood": "deep",
      "level": "advanced",
      "text": "Do you think formal degrees will matter less in the future than real skills?"
    },
    {
      "id": "wk-047",
      "category": "work",
      "mood": "deep",
      "level": "advanced",
      "text": "How do you decide when it is time to stick with a path or try a new direction?"
    },
    {
      "id": "wk-048",
      "category": "work",
      "mood": "deep",
      "level": "advanced",
      "text": "What qualities make a workplace genuinely supportive and respectful?"
    },
    {
      "id": "wk-049",
      "category": "work",
      "mood": "deep",
      "level": "advanced",
      "text": "How does speaking a second language open doors beyond just career options?"
    },
    {
      "id": "wk-050",
      "category": "work",
      "mood": "deep",
      "level": "advanced",
      "text": "If you could improve one thing about how schools prepare students for life, what would it be?"
    },
    {
      "id": "fr-001",
      "category": "friends",
      "mood": "chill",
      "level": "beginner",
      "text": "How do you usually spend time with your friends?"
    },
    {
      "id": "fr-002",
      "category": "friends",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a fun activity to do with friends on a weekend?"
    },
    {
      "id": "fr-003",
      "category": "friends",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you prefer having a few close friends or a big group?"
    },
    {
      "id": "fr-004",
      "category": "friends",
      "mood": "fun",
      "level": "beginner",
      "text": "What makes someone a really good friend?"
    },
    {
      "id": "fr-005",
      "category": "friends",
      "mood": "chill",
      "level": "beginner",
      "text": "How did you meet one of your closest friends?"
    },
    {
      "id": "fr-006",
      "category": "friends",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer meeting friends at a cafe, at home, or outdoors?"
    },
    {
      "id": "fr-007",
      "category": "friends",
      "mood": "chill",
      "level": "beginner",
      "text": "How often do you catch up with friends who live far away?"
    },
    {
      "id": "fr-008",
      "category": "friends",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a nice thing a friend did for you recently?"
    },
    {
      "id": "fr-009",
      "category": "friends",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you prefer quiet chats or loud group hangouts?"
    },
    {
      "id": "fr-010",
      "category": "friends",
      "mood": "fun",
      "level": "beginner",
      "text": "What kind of jokes or humor do you share with your friends?"
    },
    {
      "id": "fr-011",
      "category": "friends",
      "mood": "chill",
      "level": "beginner",
      "text": "Are you usually the one who plans hangouts or the one who joins?"
    },
    {
      "id": "fr-012",
      "category": "friends",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a good gift to give a friend on their birthday?"
    },
    {
      "id": "fr-013",
      "category": "friends",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you enjoy making friends online from other countries?"
    },
    {
      "id": "fr-014",
      "category": "friends",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a fun memory you share with your best friend?"
    },
    {
      "id": "fr-015",
      "category": "friends",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you prefer texting friends every day or talking once a week?"
    },
    {
      "id": "fr-016",
      "category": "friends",
      "mood": "fun",
      "level": "beginner",
      "text": "What is something you and your friends always talk about?"
    },
    {
      "id": "fr-017",
      "category": "friends",
      "mood": "chill",
      "level": "beginner",
      "text": "How do you cheer up a friend who is having a bad day?"
    },
    {
      "id": "fr-018",
      "category": "friends",
      "mood": "fun",
      "level": "beginner",
      "text": "What makes a new person feel easy to talk to?"
    },
    {
      "id": "fr-019",
      "category": "friends",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you prefer one-on-one coffee chats or group dinners?"
    },
    {
      "id": "fr-020",
      "category": "friends",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a hobby you enjoy doing with friends?"
    },
    {
      "id": "fr-021",
      "category": "friends",
      "mood": "chill",
      "level": "intermediate",
      "text": "How has the way you make friends changed since you finished school?"
    },
    {
      "id": "fr-022",
      "category": "friends",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a green flag that tells you someone will be a great friend?"
    },
    {
      "id": "fr-023",
      "category": "friends",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you keep a long-distance friendship strong over the years?"
    },
    {
      "id": "fr-024",
      "category": "friends",
      "mood": "fun",
      "level": "intermediate",
      "text": "Do you think friends need to share the same hobbies, or just the same vibe?"
    },
    {
      "id": "fr-025",
      "category": "friends",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is the best piece of friendly advice someone has ever given you?"
    },
    {
      "id": "fr-026",
      "category": "friends",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a simple tradition you enjoy doing with your friend group?"
    },
    {
      "id": "fr-027",
      "category": "friends",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you make time for friends when everyone gets busy with life?"
    },
    {
      "id": "fr-028",
      "category": "friends",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is something you appreciate about someone who listens well?"
    },
    {
      "id": "fr-029",
      "category": "friends",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you know when you can truly be yourself around someone?"
    },
    {
      "id": "fr-030",
      "category": "friends",
      "mood": "fun",
      "level": "intermediate",
      "text": "What makes a friend from a totally different background so interesting to know?"
    },
    {
      "id": "fr-031",
      "category": "friends",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you gently reconnect with a friend you have not talked to in a while?"
    },
    {
      "id": "fr-032",
      "category": "friends",
      "mood": "fun",
      "level": "intermediate",
      "text": "What kind of hangout always leaves you feeling energized instead of drained?"
    },
    {
      "id": "fr-033",
      "category": "friends",
      "mood": "chill",
      "level": "intermediate",
      "text": "What do you value more in a friend: honesty, loyalty, or a great sense of humor?"
    },
    {
      "id": "fr-034",
      "category": "friends",
      "mood": "fun",
      "level": "intermediate",
      "text": "Have you ever traveled with friends, and what made it work well?"
    },
    {
      "id": "fr-035",
      "category": "friends",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you respect a friend’s boundaries while still showing you care?"
    },
    {
      "id": "fr-036",
      "category": "friends",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a small sign that shows a friend remembers things about you?"
    },
    {
      "id": "fr-037",
      "category": "friends",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you handle small misunderstandings with a close friend?"
    },
    {
      "id": "fr-038",
      "category": "friends",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a fun way to welcome a new person into an existing group?"
    },
    {
      "id": "fr-039",
      "category": "friends",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you think you can stay good friends with people who have very different opinions?"
    },
    {
      "id": "fr-040",
      "category": "friends",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is something new a friend introduced you to that you now love?"
    },
    {
      "id": "fr-041",
      "category": "friends",
      "mood": "deep",
      "level": "advanced",
      "text": "What makes adult friendships different from the friendships we had as kids?"
    },
    {
      "id": "fr-042",
      "category": "friends",
      "mood": "deep",
      "level": "advanced",
      "text": "Why do some friendships stay effortless even after months without talking?"
    },
    {
      "id": "fr-043",
      "category": "friends",
      "mood": "deep",
      "level": "advanced",
      "text": "How do you decide when to invest more energy into a friendship versus letting it fade gently?"
    },
    {
      "id": "fr-044",
      "category": "friends",
      "mood": "deep",
      "level": "advanced",
      "text": "What does genuine emotional support look like between good friends?"
    },
    {
      "id": "fr-045",
      "category": "friends",
      "mood": "deep",
      "level": "advanced",
      "text": "Why is being a good listener often rarer than being a good talker?"
    },
    {
      "id": "fr-046",
      "category": "friends",
      "mood": "deep",
      "level": "advanced",
      "text": "How do online communities help people find friends who truly share their interests?"
    },
    {
      "id": "fr-047",
      "category": "friends",
      "mood": "deep",
      "level": "advanced",
      "text": "What is a quiet act of kindness that means a lot in a long friendship?"
    },
    {
      "id": "fr-048",
      "category": "friends",
      "mood": "deep",
      "level": "advanced",
      "text": "How do you balance being honest with a friend while also being gentle?"
    },
    {
      "id": "fr-049",
      "category": "friends",
      "mood": "deep",
      "level": "advanced",
      "text": "What have your friendships taught you about your own personality?"
    },
    {
      "id": "fr-050",
      "category": "friends",
      "mood": "deep",
      "level": "advanced",
      "text": "How can people build stronger real-world community in busy modern cities?"
    },
    {
      "id": "fm-001",
      "category": "family",
      "mood": "chill",
      "level": "beginner",
      "text": "How do you usually spend holidays with your family?"
    },
    {
      "id": "fm-002",
      "category": "family",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a meal your family loves eating together?"
    },
    {
      "id": "fm-003",
      "category": "family",
      "mood": "fun",
      "level": "beginner",
      "text": "Who is the best cook in your family?"
    },
    {
      "id": "fm-004",
      "category": "family",
      "mood": "chill",
      "level": "beginner",
      "text": "Do you have a big family or a small family?"
    },
    {
      "id": "fm-005",
      "category": "family",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a fun activity your family does together?"
    },
    {
      "id": "fm-006",
      "category": "family",
      "mood": "chill",
      "level": "beginner",
      "text": "Who in your family makes everyone laugh the most?"
    },
    {
      "id": "fm-007",
      "category": "family",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer big family gatherings or quiet visits?"
    },
    {
      "id": "fm-008",
      "category": "family",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a nice memory from when you were a kid at home?"
    },
    {
      "id": "fm-009",
      "category": "family",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a family tradition you hope to keep?"
    },
    {
      "id": "fm-010",
      "category": "family",
      "mood": "chill",
      "level": "beginner",
      "text": "How often do you call or visit your relatives?"
    },
    {
      "id": "fm-011",
      "category": "family",
      "mood": "fun",
      "level": "beginner",
      "text": "Who in your family are you most similar to?"
    },
    {
      "id": "fm-012",
      "category": "family",
      "mood": "chill",
      "level": "beginner",
      "text": "What is something your parents always taught you to remember?"
    },
    {
      "id": "fm-013",
      "category": "family",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you like looking through old family photos?"
    },
    {
      "id": "fm-014",
      "category": "family",
      "mood": "chill",
      "level": "beginner",
      "text": "What makes a house feel like a warm home?"
    },
    {
      "id": "fm-015",
      "category": "family",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a game or movie your family enjoys together?"
    },
    {
      "id": "fm-016",
      "category": "family",
      "mood": "chill",
      "level": "beginner",
      "text": "Who is an older relative you really admire?"
    },
    {
      "id": "fm-017",
      "category": "family",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a weekend habit your family has?"
    },
    {
      "id": "fm-018",
      "category": "family",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a simple way to show family members you appreciate them?"
    },
    {
      "id": "fm-019",
      "category": "family",
      "mood": "fun",
      "level": "beginner",
      "text": "If your family took a trip together, where would everyone agree to go?"
    },
    {
      "id": "fm-020",
      "category": "family",
      "mood": "chill",
      "level": "beginner",
      "text": "What is your favorite sound at home?"
    },
    {
      "id": "fm-021",
      "category": "family",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do different generations in your family see the world differently?"
    },
    {
      "id": "fm-022",
      "category": "family",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a funny story your family loves telling over and over?"
    },
    {
      "id": "fm-023",
      "category": "family",
      "mood": "chill",
      "level": "intermediate",
      "text": "What skill or good habit did you pick up from your parents?"
    },
    {
      "id": "fm-024",
      "category": "family",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a dish from a grandparent or parent that tastes like home?"
    },
    {
      "id": "fm-025",
      "category": "family",
      "mood": "chill",
      "level": "intermediate",
      "text": "How has your relationship with your family changed as you grew older?"
    },
    {
      "id": "fm-026",
      "category": "family",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is one rule from childhood that actually makes sense to you now?"
    },
    {
      "id": "fm-027",
      "category": "family",
      "mood": "chill",
      "level": "intermediate",
      "text": "What makes a family dinner conversation feel warm and relaxed?"
    },
    {
      "id": "fm-028",
      "category": "family",
      "mood": "fun",
      "level": "intermediate",
      "text": "How do you stay connected with family members who live in another city?"
    },
    {
      "id": "fm-029",
      "category": "family",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is something you would love to ask your grandparents about their youth?"
    },
    {
      "id": "fm-030",
      "category": "family",
      "mood": "fun",
      "level": "intermediate",
      "text": "What kind of gift is always meaningful for parents or older relatives?"
    },
    {
      "id": "fm-031",
      "category": "family",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you balance spending time with family and having your own space?"
    },
    {
      "id": "fm-032",
      "category": "family",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a family recipe or skill you want to learn properly?"
    },
    {
      "id": "fm-033",
      "category": "family",
      "mood": "chill",
      "level": "intermediate",
      "text": "What does patience look like inside a close family?"
    },
    {
      "id": "fm-034",
      "category": "family",
      "mood": "fun",
      "level": "intermediate",
      "text": "What holiday decoration or tradition brings out the best mood at home?"
    },
    {
      "id": "fm-035",
      "category": "family",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do people in your culture care for older family members?"
    },
    {
      "id": "fm-036",
      "category": "family",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a small habit that keeps a household peaceful?"
    },
    {
      "id": "fm-037",
      "category": "family",
      "mood": "chill",
      "level": "intermediate",
      "text": "What advice from a parent or older sibling turned out to be surprisingly true?"
    },
    {
      "id": "fm-038",
      "category": "family",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a childhood toy or book you still remember clearly?"
    },
    {
      "id": "fm-039",
      "category": "family",
      "mood": "chill",
      "level": "intermediate",
      "text": "How does living away from family change the way you appreciate home?"
    },
    {
      "id": "fm-040",
      "category": "family",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is something new you taught your parents how to use?"
    },
    {
      "id": "fm-041",
      "category": "family",
      "mood": "deep",
      "level": "advanced",
      "text": "What values from your family upbringing have stayed with you the most?"
    },
    {
      "id": "fm-042",
      "category": "family",
      "mood": "deep",
      "level": "advanced",
      "text": "How do families stay close even when everyone has different opinions or lifestyles?"
    },
    {
      "id": "fm-043",
      "category": "family",
      "mood": "deep",
      "level": "advanced",
      "text": "What makes people feel truly listened to inside their own family?"
    },
    {
      "id": "fm-044",
      "category": "family",
      "mood": "deep",
      "level": "advanced",
      "text": "How do family stories help younger generations understand where they come from?"
    },
    {
      "id": "fm-045",
      "category": "family",
      "mood": "deep",
      "level": "advanced",
      "text": "What is the difference between supporting someone and trying to solve things for them?"
    },
    {
      "id": "fm-046",
      "category": "family",
      "mood": "deep",
      "level": "advanced",
      "text": "Why do we sometimes appreciate our hometown and family much more after moving away?"
    },
    {
      "id": "fm-047",
      "category": "family",
      "mood": "deep",
      "level": "advanced",
      "text": "How can younger and older generations learn more patiently from each other?"
    },
    {
      "id": "fm-048",
      "category": "family",
      "mood": "deep",
      "level": "advanced",
      "text": "What does a healthy home environment look like to you emotionally?"
    },
    {
      "id": "fm-049",
      "category": "family",
      "mood": "deep",
      "level": "advanced",
      "text": "Which family traditions deserve to be updated gently for modern life?"
    },
    {
      "id": "fm-050",
      "category": "family",
      "mood": "deep",
      "level": "advanced",
      "text": "What kind of atmosphere would you want to create in your own home someday?"
    },
    {
      "id": "op-001",
      "category": "opinions",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you think city life or countryside life is better?"
    },
    {
      "id": "op-002",
      "category": "opinions",
      "mood": "chill",
      "level": "beginner",
      "text": "Is it better to save money or spend it on experiences?"
    },
    {
      "id": "op-003",
      "category": "opinions",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you think mornings or evenings are the best part of the day?"
    },
    {
      "id": "op-004",
      "category": "opinions",
      "mood": "chill",
      "level": "beginner",
      "text": "Is it better to have one close friend or ten casual friends?"
    },
    {
      "id": "op-005",
      "category": "opinions",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you think summer or winter is easier to enjoy?"
    },
    {
      "id": "op-006",
      "category": "opinions",
      "mood": "chill",
      "level": "beginner",
      "text": "Is it better to read a book or watch its movie first?"
    },
    {
      "id": "op-007",
      "category": "opinions",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer listening carefully or talking a lot in a group?"
    },
    {
      "id": "op-008",
      "category": "opinions",
      "mood": "chill",
      "level": "beginner",
      "text": "Is it better to plan ahead or be spontaneous?"
    },
    {
      "id": "op-009",
      "category": "opinions",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you think pets are great companions for everyone?"
    },
    {
      "id": "op-010",
      "category": "opinions",
      "mood": "chill",
      "level": "beginner",
      "text": "Is it better to learn from books or from real experience?"
    },
    {
      "id": "op-011",
      "category": "opinions",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you think breakfast is the most important meal of the day?"
    },
    {
      "id": "op-012",
      "category": "opinions",
      "mood": "chill",
      "level": "beginner",
      "text": "Is it better to live in a big house or a small cozy apartment?"
    },
    {
      "id": "op-013",
      "category": "opinions",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer quiet places or lively busy places?"
    },
    {
      "id": "op-014",
      "category": "opinions",
      "mood": "chill",
      "level": "beginner",
      "text": "Is it better to wake up early or sleep in late?"
    },
    {
      "id": "op-015",
      "category": "opinions",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you think handwritten letters feel nicer than text messages?"
    },
    {
      "id": "op-016",
      "category": "opinions",
      "mood": "chill",
      "level": "beginner",
      "text": "Is it better to master one skill or know a little about many skills?"
    },
    {
      "id": "op-017",
      "category": "opinions",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you prefer watching comedy or learning from documentaries?"
    },
    {
      "id": "op-018",
      "category": "opinions",
      "mood": "chill",
      "level": "beginner",
      "text": "Is it better to travel slowly or see as many places as possible?"
    },
    {
      "id": "op-019",
      "category": "opinions",
      "mood": "fun",
      "level": "beginner",
      "text": "Do you think rainy days are cozy or annoying?"
    },
    {
      "id": "op-020",
      "category": "opinions",
      "mood": "chill",
      "level": "beginner",
      "text": "Is it better to buy fewer expensive things or more cheap things?"
    },
    {
      "id": "op-021",
      "category": "opinions",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you think people today are busier than before, or just more distracted?"
    },
    {
      "id": "op-022",
      "category": "opinions",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a small everyday luxury that you think is completely worth paying for?"
    },
    {
      "id": "op-023",
      "category": "opinions",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you think social media helps people feel more connected or more lonely?"
    },
    {
      "id": "op-024",
      "category": "opinions",
      "mood": "fun",
      "level": "intermediate",
      "text": "Is it better to try something new and fail, or stay safe and succeed?"
    },
    {
      "id": "op-025",
      "category": "opinions",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you think schools focus too much on exams and not enough on real skills?"
    },
    {
      "id": "op-026",
      "category": "opinions",
      "mood": "fun",
      "level": "intermediate",
      "text": "Should weekends be three days long if people work longer hours?"
    },
    {
      "id": "op-027",
      "category": "opinions",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you think first impressions are usually right or often misleading?"
    },
    {
      "id": "op-028",
      "category": "opinions",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a common rule of politeness you wish more people followed?"
    },
    {
      "id": "op-029",
      "category": "opinions",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you think honesty is always best, or does kindness sometimes matter more?"
    },
    {
      "id": "op-030",
      "category": "opinions",
      "mood": "fun",
      "level": "intermediate",
      "text": "Are physical libraries still essential in the internet age?"
    },
    {
      "id": "op-031",
      "category": "opinions",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you think it is possible to truly multitask, or is focus better?"
    },
    {
      "id": "op-032",
      "category": "opinions",
      "mood": "fun",
      "level": "intermediate",
      "text": "Is it better to live where you grew up or move somewhere completely new?"
    },
    {
      "id": "op-033",
      "category": "opinions",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you think luck or hard work plays a bigger role in life?"
    },
    {
      "id": "op-034",
      "category": "opinions",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is an old habit or trend that deserves to come back?"
    },
    {
      "id": "op-035",
      "category": "opinions",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you think having fewer choices makes people happier?"
    },
    {
      "id": "op-036",
      "category": "opinions",
      "mood": "fun",
      "level": "intermediate",
      "text": "Should every school teach basic cooking and personal finance?"
    },
    {
      "id": "op-037",
      "category": "opinions",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you think remote work is better for most jobs or is the office better?"
    },
    {
      "id": "op-038",
      "category": "opinions",
      "mood": "fun",
      "level": "intermediate",
      "text": "Is it more important to be right or to be kind in a disagreement?"
    },
    {
      "id": "op-039",
      "category": "opinions",
      "mood": "chill",
      "level": "intermediate",
      "text": "Do you think people care too much about what strangers think of them?"
    },
    {
      "id": "op-040",
      "category": "opinions",
      "mood": "fun",
      "level": "intermediate",
      "text": "What makes a trend fun to join versus tiring to see everywhere?"
    },
    {
      "id": "op-041",
      "category": "opinions",
      "mood": "deep",
      "level": "advanced",
      "text": "How do you politely disagree with someone without turning it into an argument?"
    },
    {
      "id": "op-042",
      "category": "opinions",
      "mood": "deep",
      "level": "advanced",
      "text": "What does genuine success mean to you outside of money and titles?"
    },
    {
      "id": "op-043",
      "category": "opinions",
      "mood": "deep",
      "level": "advanced",
      "text": "Do you think convenience always improves our quality of life, or does it cost us something?"
    },
    {
      "id": "op-044",
      "category": "opinions",
      "mood": "deep",
      "level": "advanced",
      "text": "Why do you think people often change their minds less easily online than in person?"
    },
    {
      "id": "op-045",
      "category": "opinions",
      "mood": "deep",
      "level": "advanced",
      "text": "How do we decide when to keep pushing on a goal and when it is healthier to let go?"
    },
    {
      "id": "op-046",
      "category": "opinions",
      "mood": "deep",
      "level": "advanced",
      "text": "What makes a person genuinely trustworthy in your eyes?"
    },
    {
      "id": "op-047",
      "category": "opinions",
      "mood": "deep",
      "level": "advanced",
      "text": "Do you think happiness comes more from big achievements or small daily moments?"
    },
    {
      "id": "op-048",
      "category": "opinions",
      "mood": "deep",
      "level": "advanced",
      "text": "How can people stay curious and open-minded as they get older?"
    },
    {
      "id": "op-049",
      "category": "opinions",
      "mood": "deep",
      "level": "advanced",
      "text": "What is one opinion you used to hold strongly that changed over time?"
    },
    {
      "id": "op-050",
      "category": "opinions",
      "mood": "deep",
      "level": "advanced",
      "text": "In a fast-moving world, what timeless values do you think matter the most?"
    },
    {
      "id": "dr-001",
      "category": "dreams",
      "mood": "fun",
      "level": "beginner",
      "text": "What is one place in the world you dream of visiting?"
    },
    {
      "id": "dr-002",
      "category": "dreams",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a small goal you want to finish this year?"
    },
    {
      "id": "dr-003",
      "category": "dreams",
      "mood": "fun",
      "level": "beginner",
      "text": "What skill would you love to learn if you had extra time?"
    },
    {
      "id": "dr-004",
      "category": "dreams",
      "mood": "chill",
      "level": "beginner",
      "text": "Where would you love to live in five years?"
    },
    {
      "id": "dr-005",
      "category": "dreams",
      "mood": "fun",
      "level": "beginner",
      "text": "What is one thing on your bucket list?"
    },
    {
      "id": "dr-006",
      "category": "dreams",
      "mood": "chill",
      "level": "beginner",
      "text": "What kind of home would you love to live in someday?"
    },
    {
      "id": "dr-007",
      "category": "dreams",
      "mood": "fun",
      "level": "beginner",
      "text": "If you could learn any language overnight, which one would you pick?"
    },
    {
      "id": "dr-008",
      "category": "dreams",
      "mood": "chill",
      "level": "beginner",
      "text": "What is something you hope to achieve with your English?"
    },
    {
      "id": "dr-009",
      "category": "dreams",
      "mood": "fun",
      "level": "beginner",
      "text": "What is an exciting experience you want to try once in your life?"
    },
    {
      "id": "dr-010",
      "category": "dreams",
      "mood": "chill",
      "level": "beginner",
      "text": "What kind of daily life makes you feel happy and peaceful?"
    },
    {
      "id": "dr-011",
      "category": "dreams",
      "mood": "fun",
      "level": "beginner",
      "text": "If you had a free year to travel or study, what would you do?"
    },
    {
      "id": "dr-012",
      "category": "dreams",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a personal habit you want to build this month?"
    },
    {
      "id": "dr-013",
      "category": "dreams",
      "mood": "fun",
      "level": "beginner",
      "text": "Who is someone inspiring you would love to meet for coffee?"
    },
    {
      "id": "dr-014",
      "category": "dreams",
      "mood": "chill",
      "level": "beginner",
      "text": "What makes you feel hopeful about the future?"
    },
    {
      "id": "dr-015",
      "category": "dreams",
      "mood": "fun",
      "level": "beginner",
      "text": "If you could start a small passion project, what would it be?"
    },
    {
      "id": "dr-016",
      "category": "dreams",
      "mood": "chill",
      "level": "beginner",
      "text": "What is a book or course you want to finish soon?"
    },
    {
      "id": "dr-017",
      "category": "dreams",
      "mood": "fun",
      "level": "beginner",
      "text": "What is a food trip or city tour you dream about taking?"
    },
    {
      "id": "dr-018",
      "category": "dreams",
      "mood": "chill",
      "level": "beginner",
      "text": "What is one thing you want to be proud of at the end of this year?"
    },
    {
      "id": "dr-019",
      "category": "dreams",
      "mood": "fun",
      "level": "beginner",
      "text": "What kind of adventure sounds fun, not scary, to you?"
    },
    {
      "id": "dr-020",
      "category": "dreams",
      "mood": "chill",
      "level": "beginner",
      "text": "How do you usually celebrate when you reach a goal?"
    },
    {
      "id": "dr-021",
      "category": "dreams",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is a dream you had as a kid that still sounds cool today?"
    },
    {
      "id": "dr-022",
      "category": "dreams",
      "mood": "fun",
      "level": "intermediate",
      "text": "If money were not an issue for a year, how would you spend your days?"
    },
    {
      "id": "dr-023",
      "category": "dreams",
      "mood": "chill",
      "level": "intermediate",
      "text": "What keeps you going when a big goal starts feeling slow?"
    },
    {
      "id": "dr-024",
      "category": "dreams",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a country you would love to live in for a year, and why?"
    },
    {
      "id": "dr-025",
      "category": "dreams",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you turn a big overwhelming dream into small realistic steps?"
    },
    {
      "id": "dr-026",
      "category": "dreams",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a skill that feels hard right now that you know future you will thank you for?"
    },
    {
      "id": "dr-027",
      "category": "dreams",
      "mood": "chill",
      "level": "intermediate",
      "text": "Who in your life encourages your goals the most?"
    },
    {
      "id": "dr-028",
      "category": "dreams",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a creative project you have always kept in the back of your mind?"
    },
    {
      "id": "dr-029",
      "category": "dreams",
      "mood": "chill",
      "level": "intermediate",
      "text": "How have your goals changed compared to five years ago?"
    },
    {
      "id": "dr-030",
      "category": "dreams",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is an experience you would love to share with your family or best friend?"
    },
    {
      "id": "dr-031",
      "category": "dreams",
      "mood": "chill",
      "level": "intermediate",
      "text": "What helps you stay patient while working toward something long-term?"
    },
    {
      "id": "dr-032",
      "category": "dreams",
      "mood": "fun",
      "level": "intermediate",
      "text": "If you could attend any major festival or world event, which would it be?"
    },
    {
      "id": "dr-033",
      "category": "dreams",
      "mood": "chill",
      "level": "intermediate",
      "text": "What is one fear or hesitation you would like to overcome this year?"
    },
    {
      "id": "dr-034",
      "category": "dreams",
      "mood": "fun",
      "level": "intermediate",
      "text": "What does your dream weekend away look like from start to finish?"
    },
    {
      "id": "dr-035",
      "category": "dreams",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you tell the difference between your own goals and what others expect of you?"
    },
    {
      "id": "dr-036",
      "category": "dreams",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a small change you can make this week toward a bigger dream?"
    },
    {
      "id": "dr-037",
      "category": "dreams",
      "mood": "chill",
      "level": "intermediate",
      "text": "What kind of reputation or kindness do you hope people remember you for?"
    },
    {
      "id": "dr-038",
      "category": "dreams",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is a hobby or sport you want to get really good at over the next few years?"
    },
    {
      "id": "dr-039",
      "category": "dreams",
      "mood": "chill",
      "level": "intermediate",
      "text": "How do you bounce back after a plan does not work out the first time?"
    },
    {
      "id": "dr-040",
      "category": "dreams",
      "mood": "fun",
      "level": "intermediate",
      "text": "What is something you hope to see change in the world over the next decade?"
    },
    {
      "id": "dr-041",
      "category": "dreams",
      "mood": "deep",
      "level": "advanced",
      "text": "When you imagine your life ten years from now, what matters most in that picture?"
    },
    {
      "id": "dr-042",
      "category": "dreams",
      "mood": "deep",
      "level": "advanced",
      "text": "How do you keep dreaming big while still appreciating what you already have?"
    },
    {
      "id": "dr-043",
      "category": "dreams",
      "mood": "deep",
      "level": "advanced",
      "text": "Why do people sometimes delay things they genuinely want to do?"
    },
    {
      "id": "dr-044",
      "category": "dreams",
      "mood": "deep",
      "level": "advanced",
      "text": "What is a dream you achieved that felt different in reality than you expected?"
    },
    {
      "id": "dr-045",
      "category": "dreams",
      "mood": "deep",
      "level": "advanced",
      "text": "How do you balance chasing personal goals with being present for the people you love?"
    },
    {
      "id": "dr-046",
      "category": "dreams",
      "mood": "deep",
      "level": "advanced",
      "text": "What advice would you give to someone who feels stuck trying to choose a direction?"
    },
    {
      "id": "dr-047",
      "category": "dreams",
      "mood": "deep",
      "level": "advanced",
      "text": "In what ways does stepping outside your comfort zone help you grow?"
    },
    {
      "id": "dr-048",
      "category": "dreams",
      "mood": "deep",
      "level": "advanced",
      "text": "How can small daily consistency beat big bursts of motivation?"
    },
    {
      "id": "dr-049",
      "category": "dreams",
      "mood": "deep",
      "level": "advanced",
      "text": "What kind of life story would make you feel genuinely proud to look back on?"
    },
    {
      "id": "dr-050",
      "category": "dreams",
      "mood": "deep",
      "level": "advanced",
      "text": "What is one brave choice you made that opened up new opportunities for you?"
    },
    {
      "id": "wyr-001",
      "category": "wouldyourather",
      "mood": "fun",
      "level": "beginner",
      "text": "Would you rather live near the beach or in the mountains?"
    },
    {
      "id": "wyr-002",
      "category": "wouldyourather",
      "mood": "fun",
      "level": "beginner",
      "text": "Would you rather have endless summer or endless winter?"
    },
    {
      "id": "wyr-003",
      "category": "wouldyourather",
      "mood": "fun",
      "level": "beginner",
      "text": "Would you rather travel by train or by airplane?"
    },
    {
      "id": "wyr-004",
      "category": "wouldyourather",
      "mood": "chill",
      "level": "beginner",
      "text": "Would you rather read a good book or watch a great movie?"
    },
    {
      "id": "wyr-005",
      "category": "wouldyourather",
      "mood": "fun",
      "level": "beginner",
      "text": "Would you rather speak every language or play every instrument?"
    },
    {
      "id": "wyr-006",
      "category": "wouldyourather",
      "mood": "chill",
      "level": "beginner",
      "text": "Would you rather wake up early every day or stay up late every night?"
    },
    {
      "id": "wyr-007",
      "category": "wouldyourather",
      "mood": "fun",
      "level": "beginner",
      "text": "Would you rather visit space or explore the deep ocean?"
    },
    {
      "id": "wyr-008",
      "category": "wouldyourather",
      "mood": "chill",
      "level": "beginner",
      "text": "Would you rather cook dinner at home or eat out at a restaurant?"
    },
    {
      "id": "wyr-009",
      "category": "wouldyourather",
      "mood": "fun",
      "level": "beginner",
      "text": "Would you rather live in a big city or a quiet village?"
    },
    {
      "id": "wyr-010",
      "category": "wouldyourather",
      "mood": "chill",
      "level": "beginner",
      "text": "Would you rather have a calm weekend at home or an active trip out?"
    },
    {
      "id": "wyr-011",
      "category": "wouldyourather",
      "mood": "fun",
      "level": "beginner",
      "text": "Would you rather eat only sweet food or only salty food for a week?"
    },
    {
      "id": "wyr-012",
      "category": "wouldyourather",
      "mood": "chill",
      "level": "beginner",
      "text": "Would you rather listen to music or listen to podcasts on a long walk?"
    },
    {
      "id": "wyr-013",
      "category": "wouldyourather",
      "mood": "fun",
      "level": "beginner",
      "text": "Would you rather visit the past or visit the future for one day?"
    },
    {
      "id": "wyr-014",
      "category": "wouldyourather",
      "mood": "chill",
      "level": "beginner",
      "text": "Would you rather work in a cozy cafe or a quiet library?"
    },
    {
      "id": "wyr-015",
      "category": "wouldyourather",
      "mood": "fun",
      "level": "beginner",
      "text": "Would you rather have a dog or a cat as a pet?"
    },
    {
      "id": "wyr-016",
      "category": "wouldyourather",
      "mood": "chill",
      "level": "beginner",
      "text": "Would you rather take a long hot shower or a long nap?"
    },
    {
      "id": "wyr-017",
      "category": "wouldyourather",
      "mood": "fun",
      "level": "beginner",
      "text": "Would you rather always have free coffee or always have free snacks?"
    },
    {
      "id": "wyr-018",
      "category": "wouldyourather",
      "mood": "chill",
      "level": "beginner",
      "text": "Would you rather spend a sunny day in a park or by a lake?"
    },
    {
      "id": "wyr-019",
      "category": "wouldyourather",
      "mood": "fun",
      "level": "beginner",
      "text": "Would you rather be great at drawing or great at cooking?"
    },
    {
      "id": "wyr-020",
      "category": "wouldyourather",
      "mood": "chill",
      "level": "beginner",
      "text": "Would you rather walk in the rain or sit inside watching it?"
    },
    {
      "id": "wyr-021",
      "category": "wouldyourather",
      "mood": "fun",
      "level": "intermediate",
      "text": "Would you rather take one long vacation a year or four short weekend trips?"
    },
    {
      "id": "wyr-022",
      "category": "wouldyourather",
      "mood": "chill",
      "level": "intermediate",
      "text": "Would you rather live in a country with four clear seasons or warm weather all year?"
    },
    {
      "id": "wyr-023",
      "category": "wouldyourather",
      "mood": "fun",
      "level": "intermediate",
      "text": "Would you rather always know the weather tomorrow or always find cheap flights?"
    },
    {
      "id": "wyr-024",
      "category": "wouldyourather",
      "mood": "chill",
      "level": "intermediate",
      "text": "Would you rather have a shorter workday or an extra day off every week?"
    },
    {
      "id": "wyr-025",
      "category": "wouldyourather",
      "mood": "fun",
      "level": "intermediate",
      "text": "Would you rather learn directly from the best chef or the best photographer?"
    },
    {
      "id": "wyr-026",
      "category": "wouldyourather",
      "mood": "chill",
      "level": "intermediate",
      "text": "Would you rather explore one city deeply or visit five cities in two weeks?"
    },
    {
      "id": "wyr-027",
      "category": "wouldyourather",
      "mood": "fun",
      "level": "intermediate",
      "text": "Would you rather never sit in traffic again or never wait in long lines again?"
    },
    {
      "id": "wyr-028",
      "category": "wouldyourather",
      "mood": "chill",
      "level": "intermediate",
      "text": "Would you rather live near your family or near your favorite ocean?"
    },
    {
      "id": "wyr-029",
      "category": "wouldyourather",
      "mood": "fun",
      "level": "intermediate",
      "text": "Would you rather watch movies with zero spoilers or know the ending first?"
    },
    {
      "id": "wyr-030",
      "category": "wouldyourather",
      "mood": "chill",
      "level": "intermediate",
      "text": "Would you rather have an extra hour of sleep or an extra hour of free time?"
    },
    {
      "id": "wyr-031",
      "category": "wouldyourather",
      "mood": "fun",
      "level": "intermediate",
      "text": "Would you rather spend a month in Japan or a month in Italy?"
    },
    {
      "id": "wyr-032",
      "category": "wouldyourather",
      "mood": "chill",
      "level": "intermediate",
      "text": "Would you rather keep a handwritten journal or take one photo every day?"
    },
    {
      "id": "wyr-033",
      "category": "wouldyourather",
      "mood": "fun",
      "level": "intermediate",
      "text": "Would you rather be able to fly slowly or run super fast?"
    },
    {
      "id": "wyr-034",
      "category": "wouldyourather",
      "mood": "chill",
      "level": "intermediate",
      "text": "Would you rather live without TV or live without music for a month?"
    },
    {
      "id": "wyr-035",
      "category": "wouldyourather",
      "mood": "fun",
      "level": "intermediate",
      "text": "Would you rather have a personal library or a home movie theater?"
    },
    {
      "id": "wyr-036",
      "category": "wouldyourather",
      "mood": "chill",
      "level": "intermediate",
      "text": "Would you rather work from home forever or work with a fun team in an office?"
    },
    {
      "id": "wyr-037",
      "category": "wouldyourather",
      "mood": "fun",
      "level": "intermediate",
      "text": "Would you rather try a brand-new restaurant or return to your all-time favorite?"
    },
    {
      "id": "wyr-038",
      "category": "wouldyourather",
      "mood": "chill",
      "level": "intermediate",
      "text": "Would you rather forget a good movie so you can rewatch it, or read a new book?"
    },
    {
      "id": "wyr-039",
      "category": "wouldyourather",
      "mood": "fun",
      "level": "intermediate",
      "text": "Would you rather spend a night in a treehouse or on a houseboat?"
    },
    {
      "id": "wyr-040",
      "category": "wouldyourather",
      "mood": "chill",
      "level": "intermediate",
      "text": "Would you rather have super tidy surroundings or total freedom to be creative?"
    },
    {
      "id": "wyr-041",
      "category": "wouldyourather",
      "mood": "deep",
      "level": "advanced",
      "text": "Would you rather have a career you truly love or unlimited free time to pursue hobbies?"
    },
    {
      "id": "wyr-042",
      "category": "wouldyourather",
      "mood": "deep",
      "level": "advanced",
      "text": "Would you rather always understand how others feel or always express yourself clearly?"
    },
    {
      "id": "wyr-043",
      "category": "wouldyourather",
      "mood": "deep",
      "level": "advanced",
      "text": "Would you rather revisit one happy memory or preview one happy day in your future?"
    },
    {
      "id": "wyr-044",
      "category": "wouldyourather",
      "mood": "deep",
      "level": "advanced",
      "text": "Would you rather live a calm predictable life or a life full of new surprises?"
    },
    {
      "id": "wyr-045",
      "category": "wouldyourather",
      "mood": "deep",
      "level": "advanced",
      "text": "Would you rather be remembered for being remarkably kind or remarkably talented?"
    },
    {
      "id": "wyr-046",
      "category": "wouldyourather",
      "mood": "deep",
      "level": "advanced",
      "text": "Would you rather solve one problem in your community or travel to teach around the world?"
    },
    {
      "id": "wyr-047",
      "category": "wouldyourather",
      "mood": "deep",
      "level": "advanced",
      "text": "Would you rather keep all your current friends close or meet amazing new people everywhere?"
    },
    {
      "id": "wyr-048",
      "category": "wouldyourather",
      "mood": "deep",
      "level": "advanced",
      "text": "Would you rather master one difficult craft deeply or stay curious across ten fields?"
    },
    {
      "id": "wyr-049",
      "category": "wouldyourather",
      "mood": "deep",
      "level": "advanced",
      "text": "Would you rather always have honest feedback or gentle encouragement first?"
    },
    {
      "id": "wyr-050",
      "category": "wouldyourather",
      "mood": "deep",
      "level": "advanced",
      "text": "Would you rather spend a year offline in nature or a year learning in a vibrant global city?"
    },
    {
      "id": "ie-001",
      "category": "ielts",
      "mood": "chill",
      "level": "beginner",
      "text": "IELTS Part 1: Tell me about your hometown. What do you like most about living there?"
    },
    {
      "id": "ie-002",
      "category": "ielts",
      "mood": "chill",
      "level": "beginner",
      "text": "IELTS Part 1: Do you work or are you a student? What do you enjoy about it?"
    },
    {
      "id": "ie-003",
      "category": "ielts",
      "mood": "chill",
      "level": "beginner",
      "text": "IELTS Part 1: What kind of accommodation do you live in? What is your favorite room?"
    },
    {
      "id": "ie-004",
      "category": "ielts",
      "mood": "chill",
      "level": "beginner",
      "text": "IELTS Part 1: What do you usually do in your free time on weekends?"
    },
    {
      "id": "ie-005",
      "category": "ielts",
      "mood": "chill",
      "level": "beginner",
      "text": "IELTS Part 1: What kind of weather do you prefer, and why?"
    },
    {
      "id": "ie-006",
      "category": "ielts",
      "mood": "chill",
      "level": "beginner",
      "text": "IELTS Part 1: Do you enjoy cooking? What kind of food do you usually eat at home?"
    },
    {
      "id": "ie-007",
      "category": "ielts",
      "mood": "chill",
      "level": "beginner",
      "text": "IELTS Part 1: How do you usually travel around your city or town?"
    },
    {
      "id": "ie-008",
      "category": "ielts",
      "mood": "chill",
      "level": "beginner",
      "text": "IELTS Part 1: Do you prefer spending time with a big group of friends or a few close ones?"
    },
    {
      "id": "ie-009",
      "category": "ielts",
      "mood": "chill",
      "level": "beginner",
      "text": "IELTS Part 1: What kind of music do you like listening to?"
    },
    {
      "id": "ie-010",
      "category": "ielts",
      "mood": "chill",
      "level": "beginner",
      "text": "IELTS Part 1: Do you enjoy reading books? What was the last book you read?"
    },
    {
      "id": "ie-011",
      "category": "ielts",
      "mood": "chill",
      "level": "beginner",
      "text": "IELTS Part 1: Are you a morning person or do you prefer staying up late?"
    },
    {
      "id": "ie-012",
      "category": "ielts",
      "mood": "chill",
      "level": "beginner",
      "text": "IELTS Part 1: Do you take many photos? What do you like taking pictures of?"
    },
    {
      "id": "ie-013",
      "category": "ielts",
      "mood": "chill",
      "level": "beginner",
      "text": "IELTS Part 1: What is your favorite season of the year in your country?"
    },
    {
      "id": "ie-014",
      "category": "ielts",
      "mood": "chill",
      "level": "beginner",
      "text": "IELTS Part 1: Do you prefer shopping online or going to physical stores?"
    },
    {
      "id": "ie-015",
      "category": "ielts",
      "mood": "chill",
      "level": "beginner",
      "text": "IELTS Part 1: How often do you use your mobile phone during the day?"
    },
    {
      "id": "ie-016",
      "category": "ielts",
      "mood": "chill",
      "level": "beginner",
      "text": "IELTS Part 1: What sports or exercises do you like doing to stay healthy?"
    },
    {
      "id": "ie-017",
      "category": "ielts",
      "mood": "chill",
      "level": "beginner",
      "text": "IELTS Part 1: Do you like visiting parks or gardens near your home?"
    },
    {
      "id": "ie-018",
      "category": "ielts",
      "mood": "chill",
      "level": "beginner",
      "text": "IELTS Part 1: What is a traditional festival or holiday you enjoy celebrating?"
    },
    {
      "id": "ie-019",
      "category": "ielts",
      "mood": "chill",
      "level": "beginner",
      "text": "IELTS Part 1: How did you learn to use a computer or the internet?"
    },
    {
      "id": "ie-020",
      "category": "ielts",
      "mood": "chill",
      "level": "beginner",
      "text": "IELTS Part 1: What kind of gifts do you enjoy giving to friends or family?"
    },
    {
      "id": "ie-021",
      "category": "ielts",
      "mood": "chill",
      "level": "intermediate",
      "text": "IELTS Part 2: Describe a place you visited that left a strong impression on you. Say where it was, who you went with, and why you liked it."
    },
    {
      "id": "ie-022",
      "category": "ielts",
      "mood": "chill",
      "level": "intermediate",
      "text": "IELTS Part 2: Describe a useful skill you learned. Explain how you learned it, who helped you, and how it helps you now."
    },
    {
      "id": "ie-023",
      "category": "ielts",
      "mood": "chill",
      "level": "intermediate",
      "text": "IELTS Part 2: Describe a person who inspired you. Say who they are, how you know them, and why you admire them."
    },
    {
      "id": "ie-024",
      "category": "ielts",
      "mood": "chill",
      "level": "intermediate",
      "text": "IELTS Part 2: Describe a memorable meal you had with friends or family. Include where it was, what you ate, and why it was special."
    },
    {
      "id": "ie-025",
      "category": "ielts",
      "mood": "chill",
      "level": "intermediate",
      "text": "IELTS Part 2: Describe a movie or TV show you enjoyed recently. Explain what it is about and why you would recommend it."
    },
    {
      "id": "ie-026",
      "category": "ielts",
      "mood": "chill",
      "level": "intermediate",
      "text": "IELTS Part 2: Describe a goal you achieved that you are proud of. Say what the goal was, what challenges you faced, and how you felt."
    },
    {
      "id": "ie-027",
      "category": "ielts",
      "mood": "chill",
      "level": "intermediate",
      "text": "IELTS Part 2: Describe a piece of technology you find very useful. Explain how you use it and why your life would be harder without it."
    },
    {
      "id": "ie-028",
      "category": "ielts",
      "mood": "chill",
      "level": "intermediate",
      "text": "IELTS Part 2: Describe a quiet place where you like to relax or study. Say where it is, what it looks like, and how you feel there."
    },
    {
      "id": "ie-029",
      "category": "ielts",
      "mood": "chill",
      "level": "intermediate",
      "text": "IELTS Part 2: Describe a time when someone helped you with something important. Explain what happened and how you thanked them."
    },
    {
      "id": "ie-030",
      "category": "ielts",
      "mood": "chill",
      "level": "intermediate",
      "text": "IELTS Part 2: Describe an outdoor activity you enjoy doing. Say where you do it, how often, and why you like it."
    },
    {
      "id": "ie-031",
      "category": "ielts",
      "mood": "chill",
      "level": "intermediate",
      "text": "IELTS Part 2: Describe a book or article that taught you something new. Explain what it was about and why it stayed with you."
    },
    {
      "id": "ie-032",
      "category": "ielts",
      "mood": "chill",
      "level": "intermediate",
      "text": "IELTS Part 2: Describe a celebration or festival in your country. Say when it happens, what people do, and why it matters."
    },
    {
      "id": "ie-033",
      "category": "ielts",
      "mood": "chill",
      "level": "intermediate",
      "text": "IELTS Part 2: Describe a good habit you want to develop. Explain what it is, how you plan to build it, and why it would help you."
    },
    {
      "id": "ie-034",
      "category": "ielts",
      "mood": "chill",
      "level": "intermediate",
      "text": "IELTS Part 2: Describe a city or town you would like to live in for a year. Say where it is and what attracts you to it."
    },
    {
      "id": "ie-035",
      "category": "ielts",
      "mood": "chill",
      "level": "intermediate",
      "text": "IELTS Part 2: Describe a teacher or mentor who influenced you. Explain what they taught you and why you remember them."
    },
    {
      "id": "ie-036",
      "category": "ielts",
      "mood": "chill",
      "level": "intermediate",
      "text": "IELTS Part 2: Describe a song or piece of music that means a lot to you. Say when you first heard it and what it reminds you of."
    },
    {
      "id": "ie-037",
      "category": "ielts",
      "mood": "chill",
      "level": "intermediate",
      "text": "IELTS Part 2: Describe a trip that did not go as planned. Explain what happened and what you learned from the experience."
    },
    {
      "id": "ie-038",
      "category": "ielts",
      "mood": "chill",
      "level": "intermediate",
      "text": "IELTS Part 2: Describe something you bought that you use almost every day. Say what it is, where you got it, and why it is useful."
    },
    {
      "id": "ie-039",
      "category": "ielts",
      "mood": "chill",
      "level": "intermediate",
      "text": "IELTS Part 2: Describe a hobby you would like to try in the future. Explain what it involves and why it interests you."
    },
    {
      "id": "ie-040",
      "category": "ielts",
      "mood": "chill",
      "level": "intermediate",
      "text": "IELTS Part 2: Describe a time when you had to make an important decision. Say what the choices were and how you decided."
    },
    {
      "id": "ie-041",
      "category": "ielts",
      "mood": "deep",
      "level": "advanced",
      "text": "IELTS Part 3: How do you think modern technology has changed the way people communicate with friends and family?"
    },
    {
      "id": "ie-042",
      "category": "ielts",
      "mood": "deep",
      "level": "advanced",
      "text": "IELTS Part 3: Do you think schools should focus more on practical life skills or academic subjects? Why?"
    },
    {
      "id": "ie-043",
      "category": "ielts",
      "mood": "deep",
      "level": "advanced",
      "text": "IELTS Part 3: Why do many young people prefer moving to big cities rather than staying in smaller towns?"
    },
    {
      "id": "ie-044",
      "category": "ielts",
      "mood": "deep",
      "level": "advanced",
      "text": "IELTS Part 3: What are the main benefits and drawbacks of tourism for local communities?"
    },
    {
      "id": "ie-045",
      "category": "ielts",
      "mood": "deep",
      "level": "advanced",
      "text": "IELTS Part 3: Do you think people today have a better work-life balance than previous generations?"
    },
    {
      "id": "ie-046",
      "category": "ielts",
      "mood": "deep",
      "level": "advanced",
      "text": "IELTS Part 3: How important is it for a country to preserve its traditional culture in a globalized world?"
    },
    {
      "id": "ie-047",
      "category": "ielts",
      "mood": "deep",
      "level": "advanced",
      "text": "IELTS Part 3: What role can ordinary individuals play in protecting the environment compared to governments?"
    },
    {
      "id": "ie-048",
      "category": "ielts",
      "mood": "deep",
      "level": "advanced",
      "text": "IELTS Part 3: Do you think learning online will eventually replace traditional classrooms? Why or why not?"
    },
    {
      "id": "ie-049",
      "category": "ielts",
      "mood": "deep",
      "level": "advanced",
      "text": "IELTS Part 3: Why do you think some people find it harder to make close friends as adults?"
    },
    {
      "id": "ie-050",
      "category": "ielts",
      "mood": "deep",
      "level": "advanced",
      "text": "IELTS Part 3: How has the way people consume news and entertainment changed over the last twenty years?"
    }
  ];

  global.TopicBank = {
    CATEGORIES,
    CATEGORY_MAP,
    MOODS,
    MOOD_MAP,
    LEVELS,
    LEVEL_MAP,
    TOPICS
  };
})(typeof window !== 'undefined' ? window : globalThis);
