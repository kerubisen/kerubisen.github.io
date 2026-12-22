// Made by client-form/make_form.py. Edit the questions there.
window.FORM = [
 {
  "title": "About you",
  "note": "",
  "items": [
   {
    "t": "q",
    "q": "Full name",
    "help": "Exactly how it should appear on the website",
    "must": true,
    "lines": 1
   },
   {
    "t": "q",
    "q": "Nickname or brand name",
    "help": "If you want it shown",
    "must": false,
    "lines": 1
   },
   {
    "t": "q",
    "q": "Your job or title",
    "help": "Example: Career Coach, Graphic Designer",
    "must": true,
    "lines": 1
   },
   {
    "t": "q",
    "q": "City and province",
    "help": "",
    "must": true,
    "lines": 1
   },
   {
    "t": "q",
    "q": "Best way to reach you",
    "help": "For questions while I work. This is not shown on the website.",
    "must": true,
    "lines": 1
   }
  ]
 },
 {
  "title": "About the website",
  "note": "",
  "items": [
   {
    "t": "q",
    "q": "What kind of website?",
    "help": "",
    "must": true,
    "opts": [
     "Personal portfolio",
     "Online resume",
     "Coaching or services",
     "Small business",
     "Event or organization",
     "Online shop"
    ],
    "other": true,
    "one": false
   },
   {
    "t": "q",
    "q": "Why do you need it?",
    "help": "What made you decide to get one now?",
    "must": true,
    "lines": 3
   },
   {
    "t": "q",
    "q": "Who will visit it?",
    "help": "Example: HR and recruiters, coaching clients, customers",
    "must": true,
    "lines": 2
   },
   {
    "t": "q",
    "q": "What should visitors do?",
    "help": "Tick the most important ones",
    "must": true,
    "opts": [
     "Hire me",
     "Message or email me",
     "Book a session",
     "Download my resume",
     "Look at my work",
     "Buy something"
    ],
    "other": true,
    "one": false
   },
   {
    "t": "q",
    "q": "What should they remember about you?",
    "help": "One sentence",
    "must": false,
    "lines": 2
   },
   {
    "t": "q",
    "q": "Do you have a website now?",
    "help": "Paste the link. What do you like or dislike about it?",
    "must": false,
    "lines": 2
   }
  ]
 },
 {
  "title": "Pages you want",
  "note": "Tick everything you want to see on the website.",
  "items": [
   {
    "t": "q",
    "q": "Pages or sections",
    "help": "",
    "must": true,
    "opts": [
     "Home",
     "About me",
     "Work experience",
     "Education",
     "Skills and tools",
     "Projects or gallery",
     "Services",
     "Prices",
     "Awards",
     "Certificates and trainings",
     "Client feedback",
     "Videos",
     "Blog or articles",
     "Common questions (FAQ)",
     "Contact",
     "Downloadable resume"
    ],
    "other": true,
    "one": false
   },
   {
    "t": "q",
    "q": "Which 3 matter the most?",
    "help": "These get the best spots",
    "must": false,
    "lines": 1
   }
  ]
 },
 {
  "title": "Your story",
  "note": "",
  "items": [
   {
    "t": "q",
    "q": "Describe yourself in one line",
    "help": "This goes at the top. Example: I help fresh graduates get hired.",
    "must": true,
    "lines": 2
   },
   {
    "t": "q",
    "q": "Short introduction",
    "help": "Who you are, what you do, and what you care about. 3 to 5 sentences.",
    "must": true,
    "lines": 6
   },
   {
    "t": "q",
    "q": "What makes you different?",
    "help": "",
    "must": false,
    "lines": 3
   },
   {
    "t": "q",
    "q": "Numbers you are proud of",
    "help": "Example: 5 years of experience, 40 people coached",
    "must": false,
    "lines": 2
   },
   {
    "t": "q",
    "q": "Motto or favorite line",
    "help": "",
    "must": false,
    "lines": 1
   }
  ]
 },
 {
  "title": "Work experience",
  "note": "Start with the newest. You can also just send your resume and write “see resume”.",
  "items": [
   {
    "t": "repeat",
    "name": "Job or role",
    "qs": [
     {
      "t": "q",
      "q": "Position",
      "help": "",
      "must": false,
      "lines": 1
     },
     {
      "t": "q",
      "q": "Company or organization",
      "help": "",
      "must": false,
      "lines": 1
     },
     {
      "t": "q",
      "q": "Start and end",
      "help": "Month and year. Write “Present” if you are still there.",
      "must": false,
      "lines": 1
     },
     {
      "t": "q",
      "q": "What you did",
      "help": "Your main tasks",
      "must": false,
      "lines": 3
     },
     {
      "t": "q",
      "q": "Results",
      "help": "What improved because of you? Use numbers if you can.",
      "must": false,
      "lines": 2
     }
    ]
   }
  ]
 },
 {
  "title": "Education, awards and trainings",
  "note": "",
  "items": [
   {
    "t": "sub",
    "text": "Education"
   },
   {
    "t": "grid",
    "heads": [
     "School",
     "Course or strand",
     "Years",
     "Honors"
    ]
   },
   {
    "t": "sub",
    "text": "Awards, certificates and trainings"
   },
   {
    "t": "grid",
    "heads": [
     "Title",
     "Given by",
     "Date",
     "Place or rank"
    ]
   },
   {
    "t": "q",
    "q": "Show pictures of the certificates?",
    "help": "",
    "must": false,
    "opts": [
     "Yes, and blur the signatures",
     "Yes, show them as they are",
     "No, only list the titles"
    ],
    "other": false,
    "one": true
   }
  ]
 },
 {
  "title": "Skills and tools",
  "note": "",
  "items": [
   {
    "t": "q",
    "q": "What are you good at?",
    "help": "List 5 to 10. Put the strongest first.",
    "must": true,
    "lines": 4
   },
   {
    "t": "q",
    "q": "Apps and tools you use",
    "help": "Only the ones you really use",
    "must": false,
    "lines": 2
   },
   {
    "t": "q",
    "q": "Languages you speak",
    "help": "",
    "must": false,
    "lines": 1
   }
  ]
 },
 {
  "title": "Services",
  "note": "For coaches, freelancers and businesses. Skip this if you are only applying for jobs.",
  "items": [
   {
    "t": "grid",
    "heads": [
     "Service",
     "What the client gets",
     "How long",
     "Price, or “ask me”"
    ]
   },
   {
    "t": "q",
    "q": "How does it work?",
    "help": "The steps, from first message to finish",
    "must": false,
    "lines": 3
   },
   {
    "t": "q",
    "q": "How do people book or pay?",
    "help": "Only the method, such as Calendly or GCash. No account numbers.",
    "must": false,
    "lines": 2
   },
   {
    "t": "q",
    "q": "Days and hours available",
    "help": "",
    "must": false,
    "lines": 1
   }
  ]
 },
 {
  "title": "Your best work",
  "note": "Projects, designs, events, videos, or people you helped. Choose quality over quantity.",
  "items": [
   {
    "t": "grid",
    "heads": [
     "Title",
     "What it is and what you did",
     "Date",
     "Link or file name"
    ]
   }
  ]
 },
 {
  "title": "Feedback and references",
  "note": "Ask each person first before you share their name, photo, or contact details.",
  "items": [
   {
    "t": "grid",
    "heads": [
     "Name",
     "Position and company",
     "What they said about you",
     "Said yes?"
    ]
   },
   {
    "t": "q",
    "q": "Show their phone or email?",
    "help": "",
    "must": false,
    "opts": [
     "No, write “available on request”",
     "Yes, they agreed to it"
    ],
    "other": false,
    "one": true
   }
  ]
 },
 {
  "title": "Look and feel",
  "note": "This part decides the design, so give it some time.",
  "items": [
   {
    "t": "q",
    "q": "The feeling you want",
    "help": "Choose up to 3",
    "must": true,
    "opts": [
     "Clean and simple",
     "Professional",
     "Bold and loud",
     "Elegant",
     "Fun and playful",
     "Warm and friendly",
     "Dark and dramatic",
     "Futuristic",
     "Soft and feminine",
     "Artistic"
    ],
    "other": true,
    "one": false,
    "max": 3
   },
   {
    "t": "q",
    "q": "Colors you like",
    "help": "Color names or codes",
    "must": true,
    "lines": 1
   },
   {
    "t": "q",
    "q": "Colors to avoid",
    "help": "",
    "must": false,
    "lines": 1
   },
   {
    "t": "q",
    "q": "Theme or inspiration",
    "help": "A game, movie, artist, place, or brand. Example: mine is based on Persona 3 Reload.",
    "must": false,
    "lines": 2
   },
   {
    "t": "q",
    "q": "Websites you like",
    "help": "Paste 2 or 3 links and say what you like in each",
    "must": true,
    "lines": 4
   },
   {
    "t": "q",
    "q": "What you do not want",
    "help": "Anything that annoys you on websites",
    "must": false,
    "lines": 2
   },
   {
    "t": "q",
    "q": "Movement and animation",
    "help": "",
    "must": false,
    "opts": [
     "None, keep it still",
     "A little, smooth and light",
     "A lot, make it feel alive"
    ],
    "other": false,
    "one": true
   },
   {
    "t": "q",
    "q": "Music or sound",
    "help": "",
    "must": false,
    "opts": [
     "No sound",
     "Yes, with an on and off button"
    ],
    "other": false,
    "one": true
   },
   {
    "t": "q",
    "q": "Language on the website",
    "help": "",
    "must": true,
    "opts": [
     "English",
     "Filipino",
     "Both"
    ],
    "other": true,
    "one": true
   }
  ]
 },
 {
  "title": "Photos, logo and files",
  "note": "",
  "items": [
   {
    "t": "q",
    "q": "Your photos",
    "help": "Send 3 to 5 clear ones, at least one with a plain background",
    "must": true,
    "opts": [
     "I will send my photos",
     "I need new photos taken",
     "I do not want my face shown"
    ],
    "other": false,
    "one": true
   },
   {
    "t": "q",
    "q": "Can I edit your photos?",
    "help": "",
    "must": false,
    "opts": [
     "Color and background only",
     "Yes, turn them into art too",
     "No, use them as they are"
    ],
    "other": false,
    "one": true
   },
   {
    "t": "q",
    "q": "Logo",
    "help": "",
    "must": false,
    "opts": [
     "I have one and will send it",
     "I need one made",
     "I do not need one"
    ],
    "other": false,
    "one": true
   },
   {
    "t": "q",
    "q": "Fonts or brand guide",
    "help": "If you already have one",
    "must": false,
    "lines": 1
   },
   {
    "t": "q",
    "q": "Link to your files",
    "help": "Google Drive folder. Set it so I can open it.",
    "must": true,
    "lines": 1
   },
   {
    "t": "q",
    "q": "Files to send",
    "help": "Tick the ones you have. Send them through Google Drive, because Messenger makes photos and videos blurry.",
    "must": false,
    "opts": [
     "Latest resume or CV",
     "Photos in original size, not screenshots",
     "Logo in PNG, SVG, AI, or PSD",
     "Pictures or scans of certificates",
     "Your best works in full quality",
     "Videos, or links to them"
    ],
    "other": false,
    "one": false
   }
  ]
 },
 {
  "title": "Contact details to show",
  "note": "Everything written here will be public. Leave a row empty to keep it private.",
  "items": [
   {
    "t": "q",
    "q": "Email",
    "help": "A separate work email is safer",
    "must": false,
    "lines": 1
   },
   {
    "t": "q",
    "q": "Phone number",
    "help": "Public numbers can get spam",
    "must": false,
    "lines": 1
   },
   {
    "t": "q",
    "q": "Facebook",
    "help": "",
    "must": false,
    "lines": 1
   },
   {
    "t": "q",
    "q": "Instagram",
    "help": "",
    "must": false,
    "lines": 1
   },
   {
    "t": "q",
    "q": "LinkedIn",
    "help": "Important if you are applying for jobs",
    "must": false,
    "lines": 1
   },
   {
    "t": "q",
    "q": "TikTok or YouTube",
    "help": "",
    "must": false,
    "lines": 1
   },
   {
    "t": "q",
    "q": "Other links",
    "help": "",
    "must": false,
    "lines": 1
   }
  ]
 },
 {
  "title": "Address, updates and privacy",
  "note": "",
  "items": [
   {
    "t": "q",
    "q": "Website address",
    "help": "The free one looks like yourname.github.io. Your own .com has a yearly fee.",
    "must": true,
    "opts": [
     "Free address is fine",
     "I want my own, such as .com",
     "I already own one"
    ],
    "other": false,
    "one": true
   },
   {
    "t": "q",
    "q": "Name you want in the address",
    "help": "Give 2 or 3 choices in case one is taken",
    "must": false,
    "lines": 1
   },
   {
    "t": "q",
    "q": "Who will update it later?",
    "help": "",
    "must": true,
    "opts": [
     "KERUSEN will update it for me",
     "I want to edit it myself",
     "It will rarely change"
    ],
    "other": false,
    "one": true
   },
   {
    "t": "q",
    "q": "Who can see it?",
    "help": "",
    "must": true,
    "opts": [
     "Everyone, and it can show on Google",
     "Hide it from Google, I will share the link"
    ],
    "other": false,
    "one": true
   },
   {
    "t": "q",
    "q": "Anything private or sensitive?",
    "help": "Things I should hide, blur, or never mention",
    "must": false,
    "lines": 2
   },
   {
    "t": "q",
    "q": "Can I show it in my portfolio?",
    "help": "",
    "must": true,
    "opts": [
     "Yes",
     "Yes, but ask me first",
     "No"
    ],
    "other": false,
    "one": true
   }
  ]
 },
 {
  "title": "Schedule and budget",
  "note": "",
  "items": [
   {
    "t": "q",
    "q": "When do you need it?",
    "help": "Exact date, and the reason if there is one",
    "must": true,
    "lines": 1
   },
   {
    "t": "q",
    "q": "Your budget",
    "help": "A range is fine",
    "must": true,
    "lines": 1
   },
   {
    "t": "q",
    "q": "Who approves the design?",
    "help": "One person is best",
    "must": true,
    "lines": 1
   },
   {
    "t": "q",
    "q": "When are you free to check drafts?",
    "help": "",
    "must": false,
    "lines": 1
   }
  ]
 },
 {
  "title": "Anything else?",
  "note": "",
  "items": [
   {
    "t": "q",
    "q": "Notes, ideas, or questions",
    "help": "",
    "must": false,
    "lines": 6
   }
  ]
 }
];
