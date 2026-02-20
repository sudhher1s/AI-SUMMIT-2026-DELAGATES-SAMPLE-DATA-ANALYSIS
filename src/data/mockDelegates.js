// ===== INDIA AI IMPACT SUMMIT 2026 — REAL DELEGATE DATA =====
// Venue: Bharat Mandapam, Pragati Maidan, New Delhi
// Dates: February 16–20, 2026
// Theme: Three Sutras — People, Planet, Progress | Seven Chakras

const summitDays = ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5"];
const statuses = ["Present", "Absent"];
const categories = ["Government", "Tech Giant", "Startup", "Researcher", "Investor", "Industry Leader", "International Org"];
const ideaDomains = ["AI Safety", "Machine Learning", "Governance", "Infrastructure", "Climate AI", "Healthcare AI"];

const topics = [
  "AI & Future of Skilling", "Safe & Trusted AI", "AI for Smart Agriculture",
  "AI Innovation & Startups", "AI Governance & Policy", "AI for Employability",
  "AI for Decarbonisation", "AI for Road Safety", "Culturally-Grounded AI",
  "AI for Judicial Ecosystem", "AI Assessments & Verification", "Gender & Ethical AI",
  "AI for Water Resilience", "AI Literacy & Inclusion", "Frontier AI Research",
  "AI for Healthcare"
];

export const mockDelegates = [
  // ===== GOVERNMENT LEADERS =====
  { id: 1, name: "Narendra Modi", country: "India", organization: "Government of India", category: "Government", topic: "AI Governance & Policy", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 4" },
  { id: 2, name: "Ashwini Vaishnaw", country: "India", organization: "Ministry of Electronics & IT", category: "Government", topic: "AI & Future of Skilling", ideaSubmitted: true, ideaDomain: "Infrastructure", status: "Present", summitDay: "Day 1" },
  { id: 3, name: "S. Jaishankar", country: "India", organization: "Government of India", category: "Government", topic: "AI Governance & Policy", ideaSubmitted: false, ideaDomain: "", status: "Present", summitDay: "Day 4" },
  { id: 4, name: "Jitin Prasada", country: "India", organization: "Government of India", category: "Government", topic: "AI Literacy & Inclusion", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 2" },
  { id: 57, name: "Emmanuel Macron", country: "France", organization: "Government of France", category: "Government", topic: "AI Governance & Policy", ideaSubmitted: false, ideaDomain: "", status: "Present", summitDay: "Day 4" },
  { id: 58, name: "Ursula von der Leyen", country: "Germany", organization: "European Commission", category: "Government", topic: "AI Governance & Policy", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 4" },
  { id: 55, name: "Dame Melanie Dawes", country: "United Kingdom", organization: "Ofcom", category: "Government", topic: "AI Governance & Policy", ideaSubmitted: false, ideaDomain: "", status: "Present", summitDay: "Day 5" },
  { id: 77, name: "Audrey Tang", country: "Taiwan", organization: "Digital Ministry of Taiwan", category: "Government", topic: "AI Governance & Policy", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 5" },
  { id: 84, name: "Ian Hogarth", country: "United Kingdom", organization: "UK AI Safety Institute", category: "Government", topic: "AI Assessments & Verification", ideaSubmitted: true, ideaDomain: "AI Safety", status: "Present", summitDay: "Day 5" },
  { id: 85, name: "Margrethe Vestager", country: "Denmark", organization: "European Commission", category: "Government", topic: "AI Governance & Policy", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 5" },
  { id: 86, name: "Thierry Breton", country: "France", organization: "European Commission", category: "Government", topic: "AI Governance & Policy", ideaSubmitted: false, ideaDomain: "", status: "Present", summitDay: "Day 5" },
  { id: 99, name: "Anna Tumadottir", country: "Iceland", organization: "Creative Commons", category: "International Org", topic: "AI Governance & Policy", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 5" },
  { id: 100, name: "Omar Sultan Al Olama", country: "UAE", organization: "Ministry of AI, UAE", category: "Government", topic: "AI Governance & Policy", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 4" },
  { id: 101, name: "Paul Kagame", country: "Rwanda", organization: "Government of Rwanda", category: "Government", topic: "AI Literacy & Inclusion", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 4" },
  { id: 108, name: "Inia Seruiratu", country: "Fiji", organization: "Government of Fiji", category: "Government", topic: "AI for Decarbonisation", ideaSubmitted: true, ideaDomain: "Climate AI", status: "Present", summitDay: "Day 4" },
  { id: 110, name: "Toomas Hendrik Ilves", country: "Estonia", organization: "Estonian AI Council", category: "Government", topic: "AI Governance & Policy", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 5" },
  { id: 118, name: "Rajeev Chandrasekhar", country: "India", organization: "Government of India", category: "Government", topic: "AI & Future of Skilling", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 1" },

  // ===== TECH GIANTS =====
  { id: 5, name: "Sam Altman", country: "USA", organization: "OpenAI", category: "Tech Giant", topic: "Safe & Trusted AI", ideaSubmitted: true, ideaDomain: "AI Safety", status: "Present", summitDay: "Day 1" },
  { id: 6, name: "Sundar Pichai", country: "USA", organization: "Google & Alphabet", category: "Tech Giant", topic: "AI Innovation & Startups", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 1" },
  { id: 7, name: "Jensen Huang", country: "USA", organization: "NVIDIA", category: "Tech Giant", topic: "Frontier AI Research", ideaSubmitted: true, ideaDomain: "Infrastructure", status: "Present", summitDay: "Day 3" },
  { id: 8, name: "Dario Amodei", country: "USA", organization: "Anthropic", category: "Tech Giant", topic: "Safe & Trusted AI", ideaSubmitted: true, ideaDomain: "AI Safety", status: "Present", summitDay: "Day 2" },
  { id: 9, name: "Brad Smith", country: "USA", organization: "Microsoft", category: "Tech Giant", topic: "AI Governance & Policy", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 2" },
  { id: 21, name: "Cristiano Amon", country: "USA", organization: "Qualcomm", category: "Tech Giant", topic: "Frontier AI Research", ideaSubmitted: true, ideaDomain: "Infrastructure", status: "Present", summitDay: "Day 3" },
  { id: 22, name: "Borje Ekholm", country: "Sweden", organization: "Ericsson Group", category: "Tech Giant", topic: "AI Innovation & Startups", ideaSubmitted: false, ideaDomain: "", status: "Present", summitDay: "Day 2" },
  { id: 24, name: "Matthew Prince", country: "USA", organization: "Cloudflare", category: "Tech Giant", topic: "Safe & Trusted AI", ideaSubmitted: true, ideaDomain: "Infrastructure", status: "Present", summitDay: "Day 2" },
  { id: 27, name: "Nikesh Arora", country: "USA", organization: "Palo Alto Networks", category: "Tech Giant", topic: "Safe & Trusted AI", ideaSubmitted: true, ideaDomain: "AI Safety", status: "Present", summitDay: "Day 2" },
  { id: 29, name: "Shantanu Narayen", country: "USA", organization: "Adobe", category: "Tech Giant", topic: "AI Innovation & Startups", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 1" },
  { id: 30, name: "Takahito Tokita", country: "Japan", organization: "Fujitsu Limited", category: "Tech Giant", topic: "Frontier AI Research", ideaSubmitted: true, ideaDomain: "Infrastructure", status: "Present", summitDay: "Day 3" },
  { id: 40, name: "Sandip Patel", country: "India", organization: "IBM India", category: "Tech Giant", topic: "AI & Future of Skilling", ideaSubmitted: true, ideaDomain: "Infrastructure", status: "Present", summitDay: "Day 2" },
  { id: 41, name: "Sanjay Mehrotra", country: "USA", organization: "Micron Technology", category: "Tech Giant", topic: "Frontier AI Research", ideaSubmitted: true, ideaDomain: "Infrastructure", status: "Present", summitDay: "Day 3" },
  { id: 46, name: "Vishal Dhupar", country: "India", organization: "NVIDIA India", category: "Tech Giant", topic: "AI Innovation & Startups", ideaSubmitted: true, ideaDomain: "Infrastructure", status: "Present", summitDay: "Day 1" },
  { id: 50, name: "Amit Zavery", country: "USA", organization: "ServiceNow", category: "Tech Giant", topic: "AI & Future of Skilling", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 1" },
  { id: 52, name: "Ana Paula Assis", country: "Brazil", organization: "IBM Corporation", category: "Tech Giant", topic: "AI Literacy & Inclusion", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 2" },
  { id: 60, name: "Aparna Bawa", country: "USA", organization: "Zoom", category: "Tech Giant", topic: "AI & Future of Skilling", ideaSubmitted: false, ideaDomain: "", status: "Present", summitDay: "Day 1" },
  { id: 61, name: "Arvind Krishna", country: "USA", organization: "IBM", category: "Tech Giant", topic: "Safe & Trusted AI", ideaSubmitted: true, ideaDomain: "AI Safety", status: "Present", summitDay: "Day 2" },
  { id: 62, name: "Satya Nadella", country: "USA", organization: "Microsoft", category: "Tech Giant", topic: "AI Innovation & Startups", ideaSubmitted: true, ideaDomain: "Infrastructure", status: "Present", summitDay: "Day 4" },
  { id: 63, name: "Burkhard Boeckem", country: "Sweden", organization: "Hexagon AB", category: "Tech Giant", topic: "AI Innovation & Startups", ideaSubmitted: true, ideaDomain: "Infrastructure", status: "Present", summitDay: "Day 3" },
  { id: 64, name: "Anne Robinson", country: "USA", organization: "IBM Corporation", category: "Tech Giant", topic: "AI Governance & Policy", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 2" },
  { id: 69, name: "Jeetu Patel", country: "USA", organization: "Cisco", category: "Tech Giant", topic: "Safe & Trusted AI", ideaSubmitted: true, ideaDomain: "Infrastructure", status: "Present", summitDay: "Day 2" },
  { id: 75, name: "Aarthi Subramanian", country: "India", organization: "Tata Consultancy Services", category: "Industry Leader", topic: "AI for Employability", ideaSubmitted: true, ideaDomain: "Infrastructure", status: "Present", summitDay: "Day 2" },
  { id: 76, name: "Akhilesh Tuteja", country: "India", organization: "KPMG India", category: "Industry Leader", topic: "AI & Future of Skilling", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 1" },
  { id: 88, name: "Daniela Amodei", country: "USA", organization: "Anthropic", category: "Tech Giant", topic: "Safe & Trusted AI", ideaSubmitted: true, ideaDomain: "AI Safety", status: "Present", summitDay: "Day 2" },
  { id: 109, name: "Wael Fakharany", country: "Egypt", organization: "Google MENA", category: "Tech Giant", topic: "AI Literacy & Inclusion", ideaSubmitted: true, ideaDomain: "Infrastructure", status: "Present", summitDay: "Day 2" },
  { id: 111, name: "Moon Yong-sik", country: "South Korea", organization: "Samsung AI Center", category: "Tech Giant", topic: "Frontier AI Research", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 3" },

  // ===== RESEARCHERS =====
  { id: 10, name: "Demis Hassabis", country: "United Kingdom", organization: "Google DeepMind", category: "Researcher", topic: "Frontier AI Research", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 3" },
  { id: 11, name: "Yann LeCun", country: "France", organization: "AMI Labs", category: "Researcher", topic: "Frontier AI Research", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 3" },
  { id: 12, name: "Yoshua Bengio", country: "Canada", organization: "Mila Institute", category: "Researcher", topic: "Safe & Trusted AI", ideaSubmitted: true, ideaDomain: "AI Safety", status: "Present", summitDay: "Day 3" },
  { id: 54, name: "Carme Artigas Brugal", country: "Spain", organization: "Harvard Belfer Center & ADIALab", category: "Researcher", topic: "AI Governance & Policy", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 5" },
  { id: 65, name: "Fei-Fei Li", country: "USA", organization: "Stanford University", category: "Researcher", topic: "Frontier AI Research", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 3" },
  { id: 66, name: "Andrew Ng", country: "USA", organization: "DeepLearning.AI", category: "Researcher", topic: "AI Literacy & Inclusion", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 1" },
  { id: 82, name: "Timnit Gebru", country: "USA", organization: "DAIR Institute", category: "Researcher", topic: "Gender & Ethical AI", ideaSubmitted: true, ideaDomain: "AI Safety", status: "Present", summitDay: "Day 3" },
  { id: 83, name: "Stuart Russell", country: "United Kingdom", organization: "UC Berkeley", category: "Researcher", topic: "Safe & Trusted AI", ideaSubmitted: true, ideaDomain: "AI Safety", status: "Present", summitDay: "Day 3" },
  { id: 90, name: "Max Tegmark", country: "Sweden", organization: "MIT", category: "Researcher", topic: "Safe & Trusted AI", ideaSubmitted: true, ideaDomain: "AI Safety", status: "Present", summitDay: "Day 3" },
  { id: 91, name: "Rumman Chowdhury", country: "USA", organization: "Humane Intelligence", category: "Researcher", topic: "Gender & Ethical AI", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 3" },
  { id: 97, name: "Tshilidzi Marwala", country: "South Africa", organization: "United Nations University", category: "Researcher", topic: "AI Literacy & Inclusion", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 5" },
  { id: 102, name: "Alondra Nelson", country: "USA", organization: "Institute for Advanced Study", category: "Researcher", topic: "Gender & Ethical AI", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 3" },
  { id: 103, name: "Amba Kak", country: "India", organization: "AI Now Institute", category: "Researcher", topic: "AI Governance & Policy", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 5" },
  { id: 113, name: "Moustapha Cisse", country: "Senegal", organization: "Google AI Africa", category: "Researcher", topic: "AI Literacy & Inclusion", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 3" },
  { id: 114, name: "Joelle Pineau", country: "Canada", organization: "Meta FAIR", category: "Researcher", topic: "Frontier AI Research", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 3" },
  { id: 115, name: "Hiroaki Kitano", country: "Japan", organization: "Sony AI", category: "Researcher", topic: "Frontier AI Research", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 3" },

  // ===== INDUSTRY LEADERS =====
  { id: 14, name: "Mukesh D. Ambani", country: "India", organization: "Reliance Industries", category: "Industry Leader", topic: "AI Innovation & Startups", ideaSubmitted: true, ideaDomain: "Infrastructure", status: "Present", summitDay: "Day 4" },
  { id: 15, name: "Nandan Nilekani", country: "India", organization: "Infosys", category: "Industry Leader", topic: "AI & Future of Skilling", ideaSubmitted: true, ideaDomain: "Infrastructure", status: "Present", summitDay: "Day 1" },
  { id: 16, name: "Natarajan Chandrasekaran", country: "India", organization: "Tata Sons", category: "Industry Leader", topic: "AI for Employability", ideaSubmitted: true, ideaDomain: "Infrastructure", status: "Present", summitDay: "Day 2" },
  { id: 17, name: "Rishad Premji", country: "India", organization: "Wipro", category: "Industry Leader", topic: "AI & Future of Skilling", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 2" },
  { id: 18, name: "Roshni Nadar Malhotra", country: "India", organization: "HCLTech", category: "Industry Leader", topic: "Gender & Ethical AI", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 3" },
  { id: 19, name: "Salil Parekh", country: "India", organization: "Infosys", category: "Industry Leader", topic: "AI Innovation & Startups", ideaSubmitted: false, ideaDomain: "", status: "Present", summitDay: "Day 1" },
  { id: 23, name: "Julie Sweet", country: "USA", organization: "Accenture", category: "Industry Leader", topic: "AI & Future of Skilling", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 1" },
  { id: 26, name: "Martin Schroeter", country: "USA", organization: "Kyndryl", category: "Industry Leader", topic: "AI for Employability", ideaSubmitted: false, ideaDomain: "", status: "Present", summitDay: "Day 3" },
  { id: 28, name: "Olivier Blum", country: "France", organization: "Schneider Electric", category: "Industry Leader", topic: "AI for Decarbonisation", ideaSubmitted: true, ideaDomain: "Climate AI", status: "Present", summitDay: "Day 3" },
  { id: 32, name: "Rajesh Subramaniam", country: "USA", organization: "FedEx", category: "Industry Leader", topic: "AI Innovation & Startups", ideaSubmitted: false, ideaDomain: "", status: "Present", summitDay: "Day 3" },
  { id: 36, name: "Sunil Bharti Mittal", country: "India", organization: "Bharti Enterprises", category: "Industry Leader", topic: "AI Innovation & Startups", ideaSubmitted: true, ideaDomain: "Infrastructure", status: "Present", summitDay: "Day 4" },
  { id: 37, name: "Jeet Adani", country: "India", organization: "Adani Digital Labs", category: "Industry Leader", topic: "AI Innovation & Startups", ideaSubmitted: false, ideaDomain: "", status: "Present", summitDay: "Day 1" },
  { id: 38, name: "Uday Shankar", country: "India", organization: "JioStar", category: "Industry Leader", topic: "Culturally-Grounded AI", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 2" },
  { id: 39, name: "Arundhati Bhattacharya", country: "India", organization: "Salesforce India", category: "Industry Leader", topic: "AI for Employability", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 1" },
  { id: 42, name: "C. Vijayakumar", country: "India", organization: "HCLTech", category: "Industry Leader", topic: "AI for Employability", ideaSubmitted: false, ideaDomain: "", status: "Present", summitDay: "Day 1" },
  { id: 43, name: "BVR Mohan Reddy", country: "India", organization: "Cyient Ltd", category: "Industry Leader", topic: "AI Innovation & Startups", ideaSubmitted: true, ideaDomain: "Infrastructure", status: "Present", summitDay: "Day 2" },
  { id: 67, name: "Ajay Vij", country: "India", organization: "Accenture India", category: "Industry Leader", topic: "AI for Employability", ideaSubmitted: true, ideaDomain: "Infrastructure", status: "Present", summitDay: "Day 1" },
  { id: 71, name: "Anand Mahindra", country: "India", organization: "Mahindra Group", category: "Industry Leader", topic: "AI for Smart Agriculture", ideaSubmitted: true, ideaDomain: "Climate AI", status: "Present", summitDay: "Day 2" },
  { id: 72, name: "Debjani Ghosh", country: "India", organization: "NASSCOM", category: "Industry Leader", topic: "AI & Future of Skilling", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 1" },
  { id: 119, name: "Abhimanyu Munjal", country: "India", organization: "Hero MotoCorp", category: "Industry Leader", topic: "AI for Road Safety", ideaSubmitted: true, ideaDomain: "Infrastructure", status: "Present", summitDay: "Day 2" },
  { id: 120, name: "Strive Masiyiwa", country: "Zimbabwe", organization: "Econet Group", category: "Industry Leader", topic: "AI Literacy & Inclusion", ideaSubmitted: true, ideaDomain: "Infrastructure", status: "Present", summitDay: "Day 4" },

  // ===== STARTUPS =====
  { id: 13, name: "Arthur Mensch", country: "France", organization: "Mistral AI", category: "Startup", topic: "AI Innovation & Startups", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 2" },
  { id: 20, name: "Sridhar Vembu", country: "India", organization: "Zoho Corporation", category: "Startup", topic: "Culturally-Grounded AI", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 2" },
  { id: 25, name: "Mati Staniszewski", country: "Poland", organization: "ElevenLabs", category: "Startup", topic: "AI Innovation & Startups", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 2" },
  { id: 31, name: "Alexandr Wang", country: "USA", organization: "Meta", category: "Tech Giant", topic: "AI Assessments & Verification", ideaSubmitted: true, ideaDomain: "AI Safety", status: "Present", summitDay: "Day 2" },
  { id: 33, name: "Vijay Shekhar Sharma", country: "India", organization: "Paytm", category: "Startup", topic: "AI Literacy & Inclusion", ideaSubmitted: true, ideaDomain: "Infrastructure", status: "Present", summitDay: "Day 1" },
  { id: 34, name: "Vishal Sikka", country: "India", organization: "Vianai Systems", category: "Startup", topic: "Frontier AI Research", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 3" },
  { id: 44, name: "Pratyush Kumar", country: "India", organization: "Sarvam AI", category: "Startup", topic: "Culturally-Grounded AI", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 2" },
  { id: 45, name: "Navrina Singh", country: "USA", organization: "Credo AI", category: "Startup", topic: "AI Governance & Policy", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 2" },
  { id: 48, name: "Sanjeev Bikhchandani", country: "India", organization: "InfoEdge", category: "Startup", topic: "AI for Employability", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 1" },
  { id: 51, name: "Bipul Sinha", country: "USA", organization: "Rubrik", category: "Startup", topic: "Safe & Trusted AI", ideaSubmitted: true, ideaDomain: "AI Safety", status: "Present", summitDay: "Day 2" },
  { id: 56, name: "Martin Tisne", country: "France", organization: "CurrentAI", category: "Startup", topic: "AI Assessments & Verification", ideaSubmitted: true, ideaDomain: "AI Safety", status: "Present", summitDay: "Day 3" },
  { id: 73, name: "Gaurav Aggarwal", country: "India", organization: "Ola Cabs", category: "Startup", topic: "AI for Road Safety", ideaSubmitted: true, ideaDomain: "Infrastructure", status: "Present", summitDay: "Day 2" },
  { id: 74, name: "Bhavish Aggarwal", country: "India", organization: "Krutrim AI", category: "Startup", topic: "Culturally-Grounded AI", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 2" },
  { id: 87, name: "Mira Murati", country: "USA", organization: "Thinking Machines Lab", category: "Startup", topic: "Frontier AI Research", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 3" },
  { id: 89, name: "Anastasia Stasenko", country: "France", organization: "Pleias", category: "Startup", topic: "Culturally-Grounded AI", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 2" },
  { id: 93, name: "Padmasree Warrior", country: "USA", organization: "Fable Group", category: "Startup", topic: "AI Innovation & Startups", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 1" },
  { id: 106, name: "Romesh Wadhwani", country: "USA", organization: "Symphony AI", category: "Startup", topic: "AI Innovation & Startups", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 1" },
  { id: 112, name: "Priya Lakhani", country: "United Kingdom", organization: "CENTURY Tech", category: "Startup", topic: "AI Literacy & Inclusion", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 1" },
  { id: 116, name: "Aidan Gomez", country: "Canada", organization: "Cohere", category: "Startup", topic: "AI Innovation & Startups", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 2" },
  { id: 117, name: "Clem Delangue", country: "France", organization: "Hugging Face", category: "Startup", topic: "AI Innovation & Startups", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 2" },

  // ===== INVESTORS =====
  { id: 35, name: "Kiran Mazumdar-Shaw", country: "India", organization: "Biocon Group", category: "Investor", topic: "AI for Healthcare", ideaSubmitted: true, ideaDomain: "Healthcare AI", status: "Present", summitDay: "Day 2" },
  { id: 47, name: "Vani Kola", country: "India", organization: "Kalaari Capital", category: "Investor", topic: "AI Innovation & Startups", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 1" },
  { id: 59, name: "Bejul Somaia", country: "India", organization: "Lightspeed", category: "Investor", topic: "AI Innovation & Startups", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 1" },
  { id: 68, name: "Anne Neuberger", country: "USA", organization: "Andreessen Horowitz", category: "Investor", topic: "AI Governance & Policy", ideaSubmitted: true, ideaDomain: "AI Safety", status: "Present", summitDay: "Day 5" },
  { id: 70, name: "Vishal Mahadevia", country: "India", organization: "Warburg Pincus", category: "Investor", topic: "AI Innovation & Startups", ideaSubmitted: false, ideaDomain: "", status: "Present", summitDay: "Day 1" },
  { id: 78, name: "Masayoshi Son", country: "Japan", organization: "SoftBank Group", category: "Investor", topic: "AI Innovation & Startups", ideaSubmitted: true, ideaDomain: "Infrastructure", status: "Present", summitDay: "Day 4" },
  { id: 81, name: "Kai-Fu Lee", country: "China", organization: "Sinovation Ventures", category: "Investor", topic: "AI Innovation & Startups", ideaSubmitted: true, ideaDomain: "Machine Learning", status: "Present", summitDay: "Day 1" },
  { id: 92, name: "Wendell Brooks", country: "USA", organization: "Intel Capital", category: "Investor", topic: "AI Innovation & Startups", ideaSubmitted: false, ideaDomain: "", status: "Present", summitDay: "Day 1" },
  { id: 94, name: "Chandrika Tandon", country: "USA", organization: "Tandon Capital", category: "Investor", topic: "AI Literacy & Inclusion", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 1" },
  { id: 104, name: "Rohini Nilekani", country: "India", organization: "Rohini Nilekani Philanthropies", category: "Investor", topic: "AI Literacy & Inclusion", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 1" },
  { id: 105, name: "Vinod Khosla", country: "USA", organization: "Khosla Ventures", category: "Investor", topic: "AI Innovation & Startups", ideaSubmitted: true, ideaDomain: "Climate AI", status: "Present", summitDay: "Day 1" },

  // ===== INTERNATIONAL ORGANIZATIONS =====
  { id: 49, name: "Borge Brende", country: "Norway", organization: "World Economic Forum", category: "International Org", topic: "AI Governance & Policy", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 4" },
  { id: 53, name: "Amanda Brock", country: "United Kingdom", organization: "OpenUK", category: "International Org", topic: "AI Governance & Policy", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 5" },
  { id: 79, name: "Klaus Schwab", country: "Germany", organization: "World Economic Forum", category: "International Org", topic: "AI Governance & Policy", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 4" },
  { id: 80, name: "Amandeep Singh Gill", country: "India", organization: "United Nations", category: "International Org", topic: "AI Governance & Policy", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 5" },
  { id: 95, name: "Soumya Swaminathan", country: "India", organization: "World Health Organization", category: "International Org", topic: "AI for Healthcare", ideaSubmitted: true, ideaDomain: "Healthcare AI", status: "Present", summitDay: "Day 2" },
  { id: 96, name: "Tedros Adhanom", country: "Ethiopia", organization: "World Health Organization", category: "International Org", topic: "AI for Healthcare", ideaSubmitted: true, ideaDomain: "Healthcare AI", status: "Present", summitDay: "Day 4" },
  { id: 98, name: "Gabriela Ramos", country: "Mexico", organization: "UNESCO", category: "International Org", topic: "AI Governance & Policy", ideaSubmitted: true, ideaDomain: "Governance", status: "Present", summitDay: "Day 5" },
  { id: 107, name: "Christina Shim", country: "USA", organization: "UNDP", category: "International Org", topic: "AI for Water Resilience", ideaSubmitted: true, ideaDomain: "Climate AI", status: "Present", summitDay: "Day 2" },
];

// Derive unique values for filters
export const allCountries = [...new Set(mockDelegates.map(d => d.country))].sort();
export const allCategories = [...new Set(mockDelegates.map(d => d.category))].sort();
export const allOrganizations = [...new Set(mockDelegates.map(d => d.organization))].sort();
export const allTopics = [...new Set(mockDelegates.map(d => d.topic))].sort();
export const allSummitDays = summitDays;
export const allStatuses = statuses;
export const allIdeaDomains = ideaDomains;
