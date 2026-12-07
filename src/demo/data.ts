/**
 * Demo data. Everything here is sample content for the HUSTL demo: the people
 * are fictional, the reviews are invented, and nothing is stored anywhere.
 * Times are pre-rendered labels so pages stay fully static.
 */
import type {
  Condition,
  ListingCategory,
  PriceType,
  ServiceCategory,
  TaskCategory,
  TaskStatus,
  Urgency,
} from "@/lib/catalog"
import type { PhotoKey } from "./photos"

export const CAMPUS = {
  name: "University of Nevada, Reno",
  short: "UNR",
  domain: "unr.edu",
  feeBps: 800,
}

export type BadgeKey = "verified" | "top_rated" | "fast_responder" | "new_hustler"

export const BADGES: Record<BadgeKey, { label: string; hint: string }> = {
  verified: { label: "Verified", hint: "Signed up with a unr.edu email" },
  top_rated: { label: "Top Rated", hint: "4.8+ average over 10+ jobs" },
  fast_responder: { label: "Fast Responder", hint: "Usually replies within 15 minutes" },
  new_hustler: { label: "New Hustler", hint: "Joined in the last 30 days" },
}

export interface DemoUser {
  id: string
  name: string
  year: string
  major: string
  bio: string
  rating: number | null
  ratingCount: number
  jobs: number
  responds: string
  badges: BadgeKey[]
  joined: string
}

const u = (
  id: string,
  name: string,
  year: string,
  major: string,
  bio: string,
  rating: number | null,
  ratingCount: number,
  jobs: number,
  responds: string,
  badges: BadgeKey[],
  joined: string,
): DemoUser => ({ id, name, year, major, bio, rating, ratingCount, jobs, responds, badges, joined })

export const USERS: Record<string, DemoUser> = Object.fromEntries(
  [
    u(
      "me",
      "Alex Moreno",
      "Junior",
      "Marketing",
      "Running a small resale thing out of Nye Hall. Fast replies, fair prices.",
      4.9,
      14,
      18,
      "within 10 min",
      ["verified", "top_rated", "fast_responder"],
      "Aug 2026",
    ),
    u(
      "jordan",
      "Jordan Rivers",
      "Senior",
      "Civil Engineering",
      "I have a truck and two free afternoons a week. Moves, haul-aways, airport runs.",
      4.9,
      23,
      31,
      "within 10 min",
      ["verified", "top_rated", "fast_responder"],
      "Sep 2025",
    ),
    u(
      "priya",
      "Priya Shah",
      "Senior",
      "Biochemistry",
      "TA for CHEM 121 last year. I explain it the way I wish someone had explained it to me.",
      5.0,
      41,
      57,
      "within 30 min",
      ["verified", "top_rated"],
      "Jan 2025",
    ),
    u(
      "marcus",
      "Marcus Tran",
      "Sophomore",
      "Business",
      "Cutting hair since high school. Fades, tapers, lineups. Chair is in my Argenta room.",
      4.8,
      64,
      88,
      "within 15 min",
      ["verified", "top_rated", "fast_responder"],
      "Aug 2025",
    ),
    u(
      "ava",
      "Ava Lopez",
      "Junior",
      "Journalism",
      "Photo editor at the student paper. Grad photos, headshots, club events.",
      4.9,
      19,
      22,
      "within 1 hr",
      ["verified", "top_rated"],
      "Oct 2025",
    ),
    u(
      "sam",
      "Sam Okafor",
      "Senior",
      "Graphic Design",
      "Logos, flyers, merch and pitch decks for clubs and side projects.",
      4.7,
      12,
      15,
      "within 2 hr",
      ["verified", "top_rated"],
      "Feb 2026",
    ),
    u(
      "lee",
      "Lee Kim",
      "Junior",
      "Theatre",
      "Stage makeup by day. Formals, photoshoots, graduation.",
      5.0,
      9,
      9,
      "within 1 hr",
      ["verified"],
      "Mar 2026",
    ),
    u(
      "diego",
      "Diego Ramirez",
      "Senior",
      "Kinesiology",
      "Certified trainer. I'll write you a plan and meet you at Wiegand.",
      4.8,
      11,
      26,
      "within 30 min",
      ["verified", "top_rated"],
      "Sep 2025",
    ),
    u(
      "hannah",
      "Hannah Brooks",
      "Senior",
      "Economics",
      "Interned at two firms, read a lot of resumes. Mine got me both offers.",
      4.9,
      16,
      20,
      "within 1 hr",
      ["verified", "top_rated"],
      "Nov 2025",
    ),
    u("mia", "Mia Chen", "Freshman", "Nursing", "", null, 0, 0, "within 1 hr", ["verified", "new_hustler"], "Nov 2026"),
    u(
      "noah",
      "Noah Patel",
      "Sophomore",
      "Computer Science",
      "I fix laptops and printers. Usually the fix is easier than you'd think.",
      4.6,
      7,
      9,
      "within 20 min",
      ["verified", "fast_responder"],
      "Apr 2026",
    ),
    u("grace", "Grace Wilson", "Junior", "Psychology", "", 4.7, 5, 6, "within 1 hr", ["verified"], "Jan 2026"),
    u(
      "omar",
      "Omar Haddad",
      "Senior",
      "Mechanical Engineering",
      "Selling everything before I graduate. Make me an offer.",
      4.8,
      13,
      13,
      "within 30 min",
      ["verified", "top_rated"],
      "Aug 2023",
    ),
    u("zoe", "Zoe Carter", "Sophomore", "Music", "", 5.0, 3, 3, "within 2 hr", ["verified"], "Sep 2026"),
    u(
      "ben",
      "Ben Alvarez",
      "Freshman",
      "Undeclared",
      "",
      null,
      0,
      0,
      "within 1 hr",
      ["verified", "new_hustler"],
      "Nov 2026",
    ),
    u("kayla", "Kayla Johnson", "Junior", "Political Science", "", 4.5, 4, 4, "within 3 hr", ["verified"], "Feb 2026"),
  ].map((x) => [x.id, x]),
)

export function user(id: string): DemoUser {
  const found = USERS[id]
  if (!found) throw new Error(`unknown demo user ${id}`)
  return found
}

// ---------------------------------------------------------------------------
// Tasks
// ---------------------------------------------------------------------------

export interface DemoTask {
  id: string
  title: string
  description: string
  category: TaskCategory
  priceCents: number
  urgency: Urgency
  when: string
  place: string
  dropoff?: string
  posterId: string
  taskerId?: string
  status: TaskStatus
  postedAgo: string
  distance: string
  offers: number
  photo?: PhotoKey
}

export const TASKS: DemoTask[] = [
  {
    id: "couch-to-virginia-st",
    title: "Help me move a couch from Argenta to an apartment off Virginia St",
    description:
      "3-seater, not a sleeper, so it's lighter than it looks. There's an elevator in Argenta. The apartment is a ground floor unit about 5 minutes away. I'll help carry. Need someone with a truck or a big SUV.",
    category: "moving",
    priceCents: 4000,
    urgency: "scheduled",
    when: "Tomorrow, around 3:00 PM",
    place: "Argenta Hall",
    dropoff: "Off Virginia St",
    posterId: "me",
    taskerId: "jordan",
    status: "in_progress",
    postedAgo: "1d ago",
    distance: "0.2 mi",
    offers: 3,
    photo: "task-boxes-room",
  },
  {
    id: "airport-run-friday",
    title: "5 AM ride to the airport on Friday, one checked bag",
    description:
      "Flight at 7:10. I'll be outside Canada Hall at 5 sharp with one checked bag and a backpack. Happy to add a tip if you're on time.",
    category: "rides",
    priceCents: 2500,
    urgency: "scheduled",
    when: "Fri, 5:00 AM",
    place: "Canada Hall",
    dropoff: "Reno-Tahoe Airport",
    posterId: "mia",
    status: "open",
    postedAgo: "12m ago",
    distance: "0.4 mi",
    offers: 1,
    photo: "task-airport",
  },
  {
    id: "food-from-the-union",
    title: "Grab my food from the Student Union, I'm stuck in lab",
    description:
      "Order is already paid for and under my name at the Union. Bring it to the second floor of the Davidson Math and Science Center. Should take 10 minutes.",
    category: "food_runs",
    priceCents: 1000,
    urgency: "asap",
    when: "Right now",
    place: "Joe Crowley Student Union",
    dropoff: "Davidson Center",
    posterId: "grace",
    status: "open",
    postedAgo: "just now",
    distance: "0.1 mi",
    offers: 0,
    photo: "task-takeout",
  },
  {
    id: "laptop-keyboard",
    title: "Laptop keyboard stopped working, paper due at midnight",
    description:
      "Half the keys on my laptop don't register. An external keyboard would honestly be enough for tonight. If you know how to fix it properly, even better.",
    category: "tech_help",
    priceCents: 3000,
    urgency: "today",
    when: "Tonight",
    place: "Knowledge Center",
    posterId: "kayla",
    status: "open",
    postedAgo: "38m ago",
    distance: "0.3 mi",
    offers: 2,
    photo: "task-laptop",
  },
  {
    id: "move-out-clean-nye",
    title: "Move-out deep clean, double room in Nye Hall",
    description:
      "Need the room to pass inspection: floors, desk, closet, fridge, bathroom sink. I'll provide supplies. Takes about two hours.",
    category: "cleaning",
    priceCents: 6000,
    urgency: "this_week",
    when: "Any day this week",
    place: "Nye Hall",
    posterId: "omar",
    status: "open",
    postedAgo: "3h ago",
    distance: "0.5 mi",
    offers: 4,
    photo: "task-cleaning",
  },
  {
    id: "boxes-to-car",
    title: "Carry 8 boxes from Peavine to my car, 10 minutes tops",
    description: "Third floor, no elevator. Car is in the Brian J. Whalen parking garage. Boxes are packed and taped.",
    category: "moving",
    priceCents: 1500,
    urgency: "asap",
    when: "Right now",
    place: "Peavine Hall",
    posterId: "ben",
    status: "open",
    postedAgo: "5m ago",
    distance: "0.4 mi",
    offers: 0,
    photo: "task-boxes-window",
  },
  {
    id: "bed-frame-great-basin",
    title: "Help assemble a bed frame and desk in Great Basin Hall",
    description: "Both are flat-pack. I have an Allen key but zero patience. Saturday morning works best.",
    category: "moving",
    priceCents: 3500,
    urgency: "scheduled",
    when: "Sat, 11:00 AM",
    place: "Great Basin Hall",
    posterId: "zoe",
    status: "open",
    postedAgo: "1h ago",
    distance: "0.6 mi",
    offers: 1,
    photo: "task-dorm-room",
  },
  {
    id: "winco-run",
    title: "Grocery run to WinCo, I'll send the list",
    description: "About 15 items. I'll pay you back for the groceries in the app on top of the price.",
    category: "errands",
    priceCents: 1800,
    urgency: "today",
    when: "Today, before 8 PM",
    place: "Canada Hall",
    posterId: "mia",
    status: "open",
    postedAgo: "2h ago",
    distance: "0.4 mi",
    offers: 2,
  },
  {
    id: "printer-wifi",
    title: "Get my printer working on the dorm Wi-Fi",
    description: "It prints over USB but won't join the network. I've tried restarting everything twice.",
    category: "tech_help",
    priceCents: 1200,
    urgency: "this_week",
    when: "This week",
    place: "Argenta Hall",
    posterId: "kayla",
    status: "open",
    postedAgo: "1d ago",
    distance: "0.2 mi",
    offers: 1,
  },
  {
    id: "ticket-line",
    title: "Hold my spot in the student ticket line before the game",
    description: "Line opens at 4. I have class until 5:15. Wait with my friends, I'll swap in when I get there.",
    category: "errands",
    priceCents: 2000,
    urgency: "scheduled",
    when: "Thu, 4:00 PM",
    place: "Lawlor Events Center",
    posterId: "grace",
    status: "accepted",
    taskerId: "ben",
    postedAgo: "4h ago",
    distance: "0.9 mi",
    offers: 2,
  },
]

export function task(id: string) {
  return TASKS.find((t) => t.id === id)
}

// ---------------------------------------------------------------------------
// Services
// ---------------------------------------------------------------------------

export interface DemoService {
  id: string
  providerId: string
  title: string
  tagline: string
  category: ServiceCategory
  description: string
  priceCents: number
  priceType: PriceType
  duration: string
  place: string
  photos: PhotoKey[]
  includes: string[]
  /** Open slots per weekday, Mon-Sun. */
  availability: string[][]
}

export const SERVICES: DemoService[] = [
  {
    id: "fades-by-marcus",
    providerId: "marcus",
    title: "Fades by Marcus",
    tagline: "Fades, tapers and lineups in Argenta",
    category: "hair_beauty",
    description:
      "Clean fades, tapers, lineups and beard trims. Bring a reference photo if you have one. Clippers get cleaned between every cut.",
    priceCents: 2000,
    priceType: "fixed",
    duration: "40 min",
    place: "Argenta Hall",
    photos: ["service-barber-shop", "service-barber-tools", "service-barber-chair"],
    includes: ["Consult and reference check", "Cut and lineup", "Beard trim (+$5)"],
    availability: [
      ["4:00 PM", "5:00 PM"],
      [],
      ["4:00 PM", "5:00 PM", "6:00 PM"],
      ["6:00 PM"],
      ["1:00 PM", "2:00 PM"],
      ["11:00 AM", "12:00 PM", "1:00 PM"],
      [],
    ],
  },
  {
    id: "chem-121-tutoring",
    providerId: "priya",
    title: "CHEM 121 & 122 tutoring",
    tagline: "Stoichiometry finally makes sense",
    category: "tutoring",
    description:
      "One-on-one or small groups of up to three. We work through your actual homework and the practice exam, not generic examples. Tutoring only: I won't do graded work for you.",
    priceCents: 3000,
    priceType: "hourly",
    duration: "1 hr",
    place: "Knowledge Center",
    photos: ["service-notes", "service-notebook"],
    includes: ["Practice problems from your syllabus", "Exam review sheets", "Follow-up questions by chat"],
    availability: [
      ["6:00 PM", "7:00 PM"],
      ["6:00 PM"],
      ["6:00 PM", "7:00 PM", "8:00 PM"],
      ["7:00 PM"],
      [],
      ["2:00 PM"],
      ["5:00 PM", "6:00 PM"],
    ],
  },
  {
    id: "grad-photos-ava",
    providerId: "ava",
    title: "Grad photos around campus",
    tagline: "The Quad, the Knowledge Center, golden hour",
    category: "photography",
    description:
      "45-minute shoot at two campus spots of your choice, 25 edited photos delivered within five days. Friends can jump in for group shots at no extra charge.",
    priceCents: 6000,
    priceType: "starting_at",
    duration: "45 min",
    place: "The Quad",
    photos: ["campus-kc-facade", "campus-student-union", "campus-old-hall", "service-camera-rangefinder"],
    includes: ["Two locations", "25 edited photos", "Online gallery"],
    availability: [[], ["4:30 PM"], [], ["4:30 PM"], ["3:30 PM", "4:30 PM"], ["9:00 AM", "4:30 PM"], ["4:30 PM"]],
  },
  {
    id: "club-design-sam",
    providerId: "sam",
    title: "Logos, flyers and club merch",
    tagline: "Design that gets people to the meeting",
    category: "design_editing",
    description:
      "Two concepts, two rounds of revisions, files ready for print and Instagram. Rush jobs within 48 hours for +$20.",
    priceCents: 4000,
    priceType: "starting_at",
    duration: "3 days",
    place: "Online",
    photos: ["service-design-mark", "service-design-popart", "service-design-clouds"],
    includes: ["Two concepts", "Two revision rounds", "Print and social files"],
    availability: [["Anytime"], ["Anytime"], ["Anytime"], ["Anytime"], ["Anytime"], [], []],
  },
  {
    id: "formal-makeup-lee",
    providerId: "lee",
    title: "Formal and event makeup",
    tagline: "Soft glam to full stage looks",
    category: "hair_beauty",
    description:
      "I come to you. Includes lashes. Message me your outfit and a few looks you like and I'll plan around them.",
    priceCents: 3500,
    priceType: "fixed",
    duration: "1 hr",
    place: "Comes to you",
    photos: ["service-makeup-brushes", "service-makeup-palette", "service-makeup-glass"],
    includes: ["Skin prep", "Full look with lashes", "Touch-up kit for the night"],
    availability: [[], [], [], ["5:00 PM"], ["3:00 PM", "4:00 PM", "5:00 PM"], ["10:00 AM", "1:00 PM", "3:00 PM"], []],
  },
  {
    id: "lifting-plan-diego",
    providerId: "diego",
    title: "Lifting plans and a gym buddy",
    tagline: "A plan you'll actually follow, at Wiegand",
    category: "fitness",
    description:
      "First session: goals, form check and a four-week plan. After that, book sessions when you want someone to spot you and keep you honest.",
    priceCents: 1500,
    priceType: "hourly",
    duration: "1 hr",
    place: "E.L. Wiegand Fitness Center",
    photos: ["service-dumbbells"],
    includes: ["Form check", "Four-week plan", "Progress check-ins"],
    availability: [
      ["7:00 AM", "6:00 PM"],
      ["7:00 AM"],
      ["7:00 AM", "6:00 PM"],
      ["7:00 AM"],
      ["7:00 AM"],
      ["10:00 AM"],
      [],
    ],
  },
  {
    id: "resume-review-hannah",
    providerId: "hannah",
    title: "Resume review and mock interview",
    tagline: "From 'no response' to 'when can you start'",
    category: "career_help",
    description:
      "Line-by-line resume edit plus a 30-minute mock interview for the role you're applying to. Business, econ and finance roles especially.",
    priceCents: 2500,
    priceType: "fixed",
    duration: "1 hr",
    place: "Pennington Student Achievement Center",
    photos: ["service-notebook", "campus-knowledge-center"],
    includes: ["Resume edit", "30-min mock interview", "Written feedback"],
    availability: [["3:00 PM"], ["3:00 PM", "4:00 PM"], [], ["3:00 PM"], ["12:00 PM"], [], []],
  },
]

export function service(id: string) {
  return SERVICES.find((s) => s.id === id)
}

// ---------------------------------------------------------------------------
// Marketplace
// ---------------------------------------------------------------------------

export interface DemoListing {
  id: string
  sellerId: string
  title: string
  description: string
  category: ListingCategory
  condition: Condition
  priceCents: number
  courseCode?: string
  meetup: string
  photos: PhotoKey[]
  postedAgo: string
  cash: boolean
  status: "active" | "sold"
}

export const LISTINGS: DemoListing[] = [
  {
    id: "mini-fridge",
    sellerId: "me",
    title: "Mini-fridge, works great, you carry it",
    description:
      "1.7 cu ft, keeps drinks cold, freezer box makes ice. Moving into an apartment with a real kitchen. Cleaned out and defrosted.",
    category: "dorm_furniture",
    condition: "good",
    priceCents: 4500,
    meetup: "Nye Hall lobby",
    photos: ["listing-mini-fridge"],
    postedAgo: "2d ago",
    cash: true,
    status: "active",
  },
  {
    id: "chem-121-textbook",
    sellerId: "priya",
    title: "Chemistry textbook for CHEM 121, current edition",
    description:
      "Some highlighting in chapters 3-5, otherwise clean. Access code already used, so this is the book only.",
    category: "textbooks",
    condition: "good",
    priceCents: 3500,
    courseCode: "CHEM 121",
    meetup: "Knowledge Center",
    photos: ["listing-textbooks"],
    postedAgo: "6h ago",
    cash: true,
    status: "active",
  },
  {
    id: "ti-84",
    sellerId: "omar",
    title: "TI-84 Plus graphing calculator",
    description:
      "Works perfectly, new batteries, comes with the slide cover. Required for MATH 181 and most stats classes.",
    category: "electronics",
    condition: "like_new",
    priceCents: 5500,
    courseCode: "MATH 181",
    meetup: "Pennington Student Achievement Center",
    photos: ["listing-calculator"],
    postedAgo: "1d ago",
    cash: true,
    status: "active",
  },
  {
    id: "monitor-24",
    sellerId: "noah",
    title: '24" monitor, HDMI cable included',
    description: "1080p, no dead pixels, adjustable stand. Upgraded to a bigger one.",
    category: "electronics",
    condition: "good",
    priceCents: 6000,
    meetup: "Joe Crowley Student Union",
    photos: ["listing-monitor"],
    postedAgo: "3h ago",
    cash: false,
    status: "active",
  },
  {
    id: "cruiser-bike",
    sellerId: "zoe",
    title: "Teal beach cruiser with basket",
    description:
      "Single speed, new tires this fall, comes with a U-lock. Perfect for getting to class from the apartments.",
    category: "other",
    condition: "good",
    priceCents: 9000,
    meetup: "Manzanita Lake",
    photos: ["listing-bike"],
    postedAgo: "4h ago",
    cash: true,
    status: "active",
  },
  {
    id: "leather-loveseat",
    sellerId: "omar",
    title: "Leather loveseat, fits a dorm common room",
    description: "Faux leather, no tears. About 60 inches wide. You'll need a second person and a truck.",
    category: "dorm_furniture",
    condition: "fair",
    priceCents: 7000,
    meetup: "Off campus, near Virginia St",
    photos: ["listing-loveseat"],
    postedAgo: "1d ago",
    cash: true,
    status: "active",
  },
  {
    id: "desk-lamp",
    sellerId: "mia",
    title: "Silver desk lamp",
    description: "Bendable neck, warm bulb included.",
    category: "dorm_furniture",
    condition: "like_new",
    priceCents: 800,
    meetup: "Canada Hall",
    photos: ["listing-lamp"],
    postedAgo: "5h ago",
    cash: true,
    status: "active",
  },
  {
    id: "studio-headphones",
    sellerId: "zoe",
    title: "Studio headphones, closed-back",
    description: "Great for editing and for blocking out a loud roommate. Pads replaced last month.",
    category: "electronics",
    condition: "good",
    priceCents: 4000,
    meetup: "Church Fine Arts",
    photos: ["listing-headphones"],
    postedAgo: "8h ago",
    cash: false,
    status: "active",
  },
  {
    id: "grey-hoodie",
    sellerId: "kayla",
    title: "Grey zip hoodie, size M",
    description: "Worn a handful of times. Very soft, slightly oversized.",
    category: "clothing_merch",
    condition: "like_new",
    priceCents: 1800,
    meetup: "Joe Crowley Student Union",
    photos: ["listing-hoodie"],
    postedAgo: "2d ago",
    cash: true,
    status: "active",
  },
  {
    id: "office-chair",
    sellerId: "hannah",
    title: "Padded office chair",
    description: "Adjustable height, arms, rolls fine on carpet. Much better than the dorm chair.",
    category: "dorm_furniture",
    condition: "good",
    priceCents: 3500,
    meetup: "Argenta Hall",
    photos: ["listing-office-chair"],
    postedAgo: "1d ago",
    cash: true,
    status: "active",
  },
  {
    id: "acoustic-guitar",
    sellerId: "zoe",
    title: "Acoustic-electric guitar with soft case",
    description: "Cutaway body, plugs into an amp. Some pick wear. New strings.",
    category: "other",
    condition: "good",
    priceCents: 11000,
    meetup: "Church Fine Arts",
    photos: ["listing-guitar"],
    postedAgo: "3d ago",
    cash: true,
    status: "active",
  },
  {
    id: "game-tickets",
    sellerId: "ben",
    title: "2 student section tickets, Saturday's game",
    description: "Can't make it anymore. Selling both together, transfer through the ticket app after payment.",
    category: "tickets",
    condition: "new",
    priceCents: 3000,
    meetup: "Transferred online",
    photos: ["listing-tickets"],
    postedAgo: "1h ago",
    cash: false,
    status: "active",
  },
  {
    id: "coffee-maker",
    sellerId: "grace",
    title: "12-cup coffee maker",
    description: "Programmable, carafe has no chips.",
    category: "dorm_furniture",
    condition: "good",
    priceCents: 1500,
    meetup: "Canada Hall",
    photos: ["listing-coffee-maker"],
    postedAgo: "5d ago",
    cash: true,
    status: "sold",
  },
]

export function listing(id: string) {
  return LISTINGS.find((l) => l.id === id)
}

// ---------------------------------------------------------------------------
// Reviews
// ---------------------------------------------------------------------------

export interface DemoReview {
  id: string
  authorId: string
  aboutId: string
  rating: number
  body: string
  context: string
  at: string
}

export const REVIEWS: DemoReview[] = [
  {
    id: "r1",
    authorId: "mia",
    aboutId: "jordan",
    rating: 5,
    body: "Showed up ten minutes early with straps and a dolly. The couch didn't get a scratch.",
    context: "Moving task",
    at: "Nov 2026",
  },
  {
    id: "r2",
    authorId: "omar",
    aboutId: "jordan",
    rating: 5,
    body: "Airport run at 4:30 AM and he was already outside. Legend.",
    context: "Ride",
    at: "Oct 2026",
  },
  {
    id: "r3",
    authorId: "ben",
    aboutId: "priya",
    rating: 5,
    body: "Went from a 58 on the first midterm to an 84 on the second. Worth every dollar.",
    context: "CHEM 121 tutoring",
    at: "Nov 2026",
  },
  {
    id: "r4",
    authorId: "kayla",
    aboutId: "priya",
    rating: 5,
    body: "Patient and super clear. Made me practice instead of just watching her solve things.",
    context: "CHEM 121 tutoring",
    at: "Oct 2026",
  },
  {
    id: "r5",
    authorId: "noah",
    aboutId: "marcus",
    rating: 5,
    body: "Cleanest fade I've had in Reno, and I've paid triple at actual shops.",
    context: "Haircut",
    at: "Nov 2026",
  },
  {
    id: "r6",
    authorId: "ben",
    aboutId: "marcus",
    rating: 4,
    body: "Great cut. Ran about 15 minutes behind but told me ahead of time.",
    context: "Haircut",
    at: "Oct 2026",
  },
  {
    id: "r7",
    authorId: "hannah",
    aboutId: "ava",
    rating: 5,
    body: "Our club's photos have never looked this good. She found light I didn't know the Quad had.",
    context: "Event photos",
    at: "Sep 2026",
  },
  {
    id: "r8",
    authorId: "jordan",
    aboutId: "me",
    rating: 5,
    body: "Mini-fridge was exactly as described and Alex met me right on time.",
    context: "Marketplace",
    at: "Nov 2026",
  },
  {
    id: "r9",
    authorId: "grace",
    aboutId: "me",
    rating: 5,
    body: "Fast replies and a fair price. Would buy from again.",
    context: "Marketplace",
    at: "Oct 2026",
  },
  {
    id: "r10",
    authorId: "zoe",
    aboutId: "sam",
    rating: 5,
    body: "Turned our messy idea into a logo the whole band loves.",
    context: "Logo design",
    at: "Oct 2026",
  },
  {
    id: "r11",
    authorId: "mia",
    aboutId: "lee",
    rating: 5,
    body: "My makeup lasted through the whole formal and every photo.",
    context: "Formal makeup",
    at: "Nov 2026",
  },
  {
    id: "r12",
    authorId: "kayla",
    aboutId: "hannah",
    rating: 5,
    body: "Rewrote three bullet points and I got two interviews the next week.",
    context: "Resume review",
    at: "Nov 2026",
  },
  {
    id: "r13",
    authorId: "omar",
    aboutId: "diego",
    rating: 5,
    body: "Finally doing deadlifts without my back hating me.",
    context: "Training",
    at: "Oct 2026",
  },
]

export function reviewsAbout(userId: string) {
  return REVIEWS.filter((r) => r.aboutId === userId)
}

// ---------------------------------------------------------------------------
// Inbox
// ---------------------------------------------------------------------------

export interface DemoMessage {
  from: "me" | "them"
  body: string
  at: string
}

export interface DemoConversation {
  id: string
  withId: string
  subject: { kind: "task" | "service" | "listing"; id: string; title: string }
  unread: number
  lastAt: string
  messages: DemoMessage[]
}

export const CONVERSATIONS: DemoConversation[] = [
  {
    id: "jordan-couch",
    withId: "jordan",
    subject: { kind: "task", id: "couch-to-virginia-st", title: "Couch move to Virginia St" },
    unread: 2,
    lastAt: "2m",
    messages: [
      { from: "them", body: "Hey! I've got a truck and straps. Tomorrow at 3 works for me.", at: "Yesterday 6:12 PM" },
      {
        from: "me",
        body: "Perfect. It's a 3-seater and there's an elevator, so it shouldn't be bad.",
        at: "Yesterday 6:15 PM",
      },
      { from: "them", body: "Easy. Which entrance should I pull up to?", at: "Yesterday 6:16 PM" },
      { from: "me", body: "The side door by the bike racks. I'll be downstairs.", at: "Yesterday 6:20 PM" },
      { from: "them", body: "On my way now, about 5 minutes out.", at: "2:54 PM" },
      { from: "them", body: "Text me at 775-555-0142 if the side door is locked.", at: "2:55 PM" },
    ],
  },
  {
    id: "priya-chem",
    withId: "priya",
    subject: { kind: "service", id: "chem-121-tutoring", title: "CHEM 121 tutoring" },
    unread: 0,
    lastAt: "1h",
    messages: [
      { from: "me", body: "Hi! Could we do Thursday at 7 before the midterm?", at: "Today 11:02 AM" },
      {
        from: "them",
        body: "Yes! Second floor of the Knowledge Center, the study rooms by the windows.",
        at: "Today 11:10 AM",
      },
      { from: "them", body: "Bring the practice exam and whatever problems you got stuck on.", at: "Today 11:11 AM" },
      { from: "me", body: "Will do, thank you!", at: "Today 11:30 AM" },
    ],
  },
  {
    id: "noah-fridge",
    withId: "noah",
    subject: { kind: "listing", id: "mini-fridge", title: "Mini-fridge" },
    unread: 1,
    lastAt: "3h",
    messages: [
      { from: "them", body: "Is the mini-fridge still available?", at: "Today 9:41 AM" },
      { from: "me", body: "It is! I can meet in the Nye Hall lobby this afternoon.", at: "Today 9:58 AM" },
      { from: "them", body: "Would you take $40 if I pick it up today?", at: "Today 10:05 AM" },
    ],
  },
  {
    id: "marcus-cut",
    withId: "marcus",
    subject: { kind: "service", id: "fades-by-marcus", title: "Fades by Marcus" },
    unread: 0,
    lastAt: "2d",
    messages: [
      { from: "me", body: "Any openings Saturday morning?", at: "Wed 4:20 PM" },
      { from: "them", body: "11 or noon. Booked you for 11, see you in Argenta, room 312.", at: "Wed 4:31 PM" },
    ],
  },
]

export function conversation(id: string) {
  return CONVERSATIONS.find((c) => c.id === id)
}

// ---------------------------------------------------------------------------
// Notifications, earnings, admin
// ---------------------------------------------------------------------------

export interface DemoNotification {
  id: string
  kind: "message" | "offer" | "accepted" | "booking" | "payment" | "review"
  title: string
  body: string
  href: string
  at: string
  unread: boolean
}

export const NOTIFICATIONS: DemoNotification[] = [
  {
    id: "n1",
    kind: "message",
    title: "Jordan Rivers",
    body: "On my way now, about 5 minutes out.",
    href: "/inbox/jordan-couch",
    at: "2m",
    unread: true,
  },
  {
    id: "n2",
    kind: "offer",
    title: "New offer on your mini-fridge",
    body: "Noah offered $40 (you listed $45).",
    href: "/inbox/noah-fridge",
    at: "3h",
    unread: true,
  },
  {
    id: "n3",
    kind: "payment",
    title: "Payment released",
    body: "$35.00 from your textbook sale is available to pay out.",
    href: "/earnings",
    at: "Yesterday",
    unread: false,
  },
  {
    id: "n4",
    kind: "accepted",
    title: "Jordan accepted your task",
    body: "Couch move to Virginia St. Your $43.20 payment is held until you confirm.",
    href: "/tasks/couch-to-virginia-st",
    at: "Yesterday",
    unread: false,
  },
  {
    id: "n5",
    kind: "booking",
    title: "Booking confirmed",
    body: "CHEM 121 tutoring with Priya, Thursday at 7:00 PM.",
    href: "/services/chem-121-tutoring",
    at: "Today",
    unread: false,
  },
  {
    id: "n6",
    kind: "review",
    title: "Jordan left you a review",
    body: "“Mini-fridge was exactly as described and Alex met me right on time.”",
    href: "/profile",
    at: "Nov 28",
    unread: false,
  },
]

export interface EarningRow {
  id: string
  label: string
  detail: string
  amountCents: number
  status: "pending" | "available" | "paid_out"
  date: string
}

export const EARNINGS: EarningRow[] = [
  { id: "e1", label: "Couch pickup for Grace", detail: "Task", amountCents: 3500, status: "pending", date: "Today" },
  {
    id: "e2",
    label: "Desk chair",
    detail: "Marketplace sale",
    amountCents: 5000,
    status: "pending",
    date: "Yesterday",
  },
  {
    id: "e3",
    label: "CHEM 121 textbook",
    detail: "Marketplace sale",
    amountCents: 3500,
    status: "available",
    date: "Nov 30",
  },
  { id: "e4", label: "Airport run for Omar", detail: "Task", amountCents: 3000, status: "available", date: "Nov 27" },
  {
    id: "e5",
    label: "Mini-fridge (last year's)",
    detail: "Marketplace sale",
    amountCents: 4000,
    status: "available",
    date: "Nov 22",
  },
  { id: "e6", label: "Furniture move", detail: "Task", amountCents: 6000, status: "available", date: "Nov 18" },
  {
    id: "e7",
    label: "Payout to bank ••4021",
    detail: "Stripe payout",
    amountCents: 21500,
    status: "paid_out",
    date: "Nov 15",
  },
  {
    id: "e8",
    label: "Payout to bank ••4021",
    detail: "Stripe payout",
    amountCents: 48000,
    status: "paid_out",
    date: "Oct 31",
  },
  {
    id: "e9",
    label: "Payout to bank ••4021",
    detail: "Stripe payout",
    amountCents: 42500,
    status: "paid_out",
    date: "Oct 15",
  },
]

export const ADMIN_QUEUE = [
  {
    id: "m1",
    title: "Will write your ENG 102 essay, 24h turnaround",
    author: "New account",
    verdict: "blocked" as const,
    reason: "Academic dishonesty: completing graded work for someone else.",
    at: "8m",
  },
  {
    id: "m2",
    title: "Need someone to sit my online quiz Thursday",
    author: "kayla.j",
    verdict: "review" as const,
    reason: "Borderline: may be asking for someone to take a graded assessment.",
    at: "41m",
  },
  {
    id: "m3",
    title: "Selling a barely used vape, $20",
    author: "New account",
    verdict: "blocked" as const,
    reason: "Prohibited item: drugs and drug paraphernalia.",
    at: "2h",
  },
  {
    id: "m4",
    title: "Party supplies run, bring a cooler",
    author: "ben.a",
    verdict: "review" as const,
    reason: "Borderline: could involve alcohol for underage students.",
    at: "3h",
  },
]

export const ADMIN_REPORTS = [
  {
    id: "rp1",
    target: "Message in a marketplace chat",
    reason: "Asked to pay outside the app",
    reporter: "grace.w",
    status: "open" as const,
    at: "1h",
  },
  {
    id: "rp2",
    target: "Profile: “deals_4_u”",
    reason: "Not a student / spam",
    reporter: "omar.h",
    status: "open" as const,
    at: "5h",
  },
  {
    id: "rp3",
    target: "Listing: “iPhone 15, sealed”",
    reason: "Looks like a scam",
    reporter: "noah.p",
    status: "actioned" as const,
    at: "1d",
  },
]

export const ADMIN_METRICS = [
  { label: "Sign-ups this week", value: "214", delta: "+18%" },
  { label: "Active users (7 days)", value: "1,382", delta: "+9%" },
  { label: "Completed tasks", value: "466", delta: "+12%" },
  { label: "GMV this month", value: "$31,940", delta: "+22%" },
]

export const ADMIN_CAMPUSES = [
  { name: "University of Nevada, Reno", domains: "unr.edu", fee: "8%", users: "2,904", status: "Live" },
  {
    name: "Boise State University",
    domains: "boisestate.edu, u.boisestate.edu",
    fee: "8%",
    users: "Waitlist: 311",
    status: "Pilot",
  },
  { name: "University of Utah", domains: "utah.edu", fee: "8%", users: "Waitlist: 187", status: "Waitlist" },
]
