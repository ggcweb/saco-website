/**
 * SEO Configuration and Utilities
 * Centralized SEO data for breadcrumbs, FAQs, and keyword mapping
 */

export interface BreadcrumbItem {
    name: string;
    url: string;
}

export interface FAQItem {
    question: string;
    answer: string;
}

// Breadcrumb definitions for all pages
export const breadcrumbs: Record<string, BreadcrumbItem[]> = {
    "/": [
        { name: "Home", url: "https://www.sacoriverlodgeandsuites.com/" }
    ],
    "/Amenities/": [
        { name: "Home", url: "https://www.sacoriverlodgeandsuites.com/" },
        { name: "Amenities", url: "https://www.sacoriverlodgeandsuites.com/Amenities/" }
    ],
    "/RoomsandSuites/": [
        { name: "Home", url: "https://www.sacoriverlodgeandsuites.com/" },
        { name: "Rooms & Suites", url: "https://www.sacoriverlodgeandsuites.com/RoomsandSuites/" }
    ],
    "/AreaActivities/": [
        { name: "Home", url: "https://www.sacoriverlodgeandsuites.com/" },
        { name: "Area Activities", url: "https://www.sacoriverlodgeandsuites.com/AreaActivities/" }
    ],
    "/AreaActivities/MtWashington/": [
        { name: "Home", url: "https://www.sacoriverlodgeandsuites.com/" },
        { name: "Area Activities", url: "https://www.sacoriverlodgeandsuites.com/AreaActivities/" },
        { name: "Mt Washington", url: "https://www.sacoriverlodgeandsuites.com/AreaActivities/MtWashington/" }
    ],
    "/AreaActivities/Hiking/": [
        { name: "Home", url: "https://www.sacoriverlodgeandsuites.com/" },
        { name: "Area Activities", url: "https://www.sacoriverlodgeandsuites.com/AreaActivities/" },
        { name: "Hiking", url: "https://www.sacoriverlodgeandsuites.com/AreaActivities/Hiking/" }
    ],
    "/AreaActivities/SettlersGreen/": [
        { name: "Home", url: "https://www.sacoriverlodgeandsuites.com/" },
        { name: "Area Activities", url: "https://www.sacoriverlodgeandsuites.com/AreaActivities/" },
        { name: "Settlers Green", url: "https://www.sacoriverlodgeandsuites.com/AreaActivities/SettlersGreen/" }
    ],
    "/AreaActivities/Dining/": [
        { name: "Home", url: "https://www.sacoriverlodgeandsuites.com/" },
        { name: "Area Activities", url: "https://www.sacoriverlodgeandsuites.com/AreaActivities/" },
        { name: "Dining", url: "https://www.sacoriverlodgeandsuites.com/AreaActivities/Dining/" }
    ],
    "/AreaActivities/Foliage/": [
        { name: "Home", url: "https://www.sacoriverlodgeandsuites.com/" },
        { name: "Area Activities", url: "https://www.sacoriverlodgeandsuites.com/AreaActivities/" },
        { name: "Fall Foliage", url: "https://www.sacoriverlodgeandsuites.com/AreaActivities/Foliage/" }
    ],
    "/AreaActivities/Fair/": [
        { name: "Home", url: "https://www.sacoriverlodgeandsuites.com/" },
        { name: "Area Activities", url: "https://www.sacoriverlodgeandsuites.com/AreaActivities/" },
        { name: "Fryeburg Fair", url: "https://www.sacoriverlodgeandsuites.com/AreaActivities/Fair/" }
    ],
    "/AreaActivities/Train/": [
        { name: "Home", url: "https://www.sacoriverlodgeandsuites.com/" },
        { name: "Area Activities", url: "https://www.sacoriverlodgeandsuites.com/AreaActivities/" },
        { name: "Conway Scenic Railroad", url: "https://www.sacoriverlodgeandsuites.com/AreaActivities/Train/" }
    ],
    "/saco-river/": [
        { name: "Home", url: "https://www.sacoriverlodgeandsuites.com/" },
        { name: "Saco River Guide", url: "https://www.sacoriverlodgeandsuites.com/saco-river/" }
    ],
    "/AreaActivities/Storyland/": [
        { name: "Home", url: "https://www.sacoriverlodgeandsuites.com/" },
        { name: "Area Activities", url: "https://www.sacoriverlodgeandsuites.com/AreaActivities/" },
        { name: "Storyland", url: "https://www.sacoriverlodgeandsuites.com/AreaActivities/Storyland/" }
    ],
    "/AreaActivities/Cranmore/": [
        { name: "Home", url: "https://www.sacoriverlodgeandsuites.com/" },
        { name: "Area Activities", url: "https://www.sacoriverlodgeandsuites.com/AreaActivities/" },
        { name: "Cranmore Mountain", url: "https://www.sacoriverlodgeandsuites.com/AreaActivities/Cranmore/" }
    ],
    "/north-conway-lodging/": [
        { name: "Home", url: "https://www.sacoriverlodgeandsuites.com/" },
        { name: "Lodging Near North Conway", url: "https://www.sacoriverlodgeandsuites.com/north-conway-lodging/" }
    ],
};

// FAQ data for schema markup
export const faqs: Record<string, FAQItem[]> = {
    "/saco-river/": [
        {
            question: "Where can you go tubing on the Saco River?",
            answer: "The classic tubing stretch is in Center Conway, NH, running downstream to Weston's Beach in Fryeburg, Maine: slow, clear water with sandy beaches. Outfitters such as Saco Bound, on Route 302 in Center Conway, rent tubes and run shuttles. Don't tube from First Bridge in North Conway to Davis Park; that is an 8-mile paddle with no public take-out."
        },
        {
            question: "How long does it take to tube the Saco River?",
            answer: "Anywhere from about an hour for a 1-mile quick float near Center Conway to 3 or 4 hours for the longer outfitter trips, such as Center Conway to Weston's Beach. Low water makes it slower."
        },
        {
            question: "Where does the Saco River start and end?",
            answer: "It starts at Saco Lake at the top of Crawford Notch in New Hampshire's White Mountains and runs about 136 miles through Conway, NH and Fryeburg, Maine to Saco Bay on the Atlantic, between Saco and Biddeford, Maine."
        },
        {
            question: "Is alcohol or glass allowed on the Saco River?",
            answer: "Glass is not allowed on the river or the beaches. Maine law bans drinking in public, including at public landings, kegs are not allowed on the river, and the towns enforce their alcohol rules."
        },
        {
            question: "Do you need a life jacket to tube the Saco River?",
            answer: "Children 10 and under must wear a life jacket on a boat in both New Hampshire and Maine. For older tubers in open-bottom tubes it is recommended rather than required."
        },
        {
            question: "How much does it cost to park at the Saco River?",
            answer: "The Town of Conway charges about $20 per car in season at First Bridge and Davis Park. Weston's Beach in Fryeburg has free day parking, and Swan's Falls charges about $10. Fees change, so check on arrival."
        },
        {
            question: "Where can I stay on the Saco River?",
            answer: "Saco River Motor Lodge & Suites is a pet-friendly motel on the river in Center Conway, NH, with the Saco next to the property and Saco Bound's tube and canoe rentals across Route 302. Rooms, kitchen suites, a large pool and fire pits; call 603-447-3720."
        }
    ],
    "/Amenities/": [
        {
            question: "Does Saco River Motor Lodge have a pool?",
            answer: "Yes! We have one of the largest pools in the Mt Washington Valley, perfect for families to enjoy during their stay."
        },
        {
            question: "Are pets allowed at Saco River Motor Lodge?",
            answer: "Yes, we are pet-friendly! We allow up to 2 dogs per room/suite. There is a cleaning fee of $25/night for rooms and $50/night for suites. Dogs must be on leash at all times and are not allowed in the pool area."
        },
        {
            question: "What amenities are available for families?",
            answer: "We offer a large outdoor pool, playground for children, soccer field, BBQ grills, fire pits for roasting marshmallows, picnic tables, and direct access to the Saco River for swimming, kayaking, and tubing."
        },
        {
            question: "Is WiFi available?",
            answer: "Yes, we provide free high-speed wireless internet access throughout the property."
        }
    ],
    "/RoomsandSuites/": [
        {
            question: "What types of rooms are available?",
            answer: "We offer King rooms with 1 king bed, Double rooms with 2 queen beds, and spacious Suites with 2-3 bedrooms, full kitchens, and private decks."
        },
        {
            question: "What amenities are included in the rooms?",
            answer: "All rooms include flat screen TV with cable, air conditioning, coffee maker, mini-fridge, microwave, free WiFi, and bathroom with large shower."
        },
        {
            question: "What is the check-in and check-out time?",
            answer: "Check-in is from 4 PM to 9 PM. Check-out is 10 AM for rooms and 10:30 AM for suites."
        },
        {
            question: "What is the cancellation policy?",
            answer: "Cancellations must be made by phone to a staff member. No cancellation is allowed after 48 hours for rooms and 7 days for suites. No cancellations are allowed during Fryeburg Fair week."
        },
        {
            question: "Are the rooms non-smoking?",
            answer: "Yes, all rooms and suites are non-smoking."
        }
    ],
    "/AreaActivities/": [
        {
            question: "What activities are available near Saco River Motor Lodge?",
            answer: "The Mt Washington Valley offers skiing at 5 major resorts, hiking trails, tax-free outlet shopping at Settler's Green, Storyland theme park, Conway Scenic Railroad, Saco River kayaking and tubing, the Fryeburg Fair, and over 60 restaurants."
        },
        {
            question: "How far is the lodge from North Conway?",
            answer: "We are about 8 miles (15 to 20 minutes) from North Conway village and about 7 miles from Settlers Green, in Center Conway on Route 302."
        },
        {
            question: "What ski resorts are nearby?",
            answer: "We are close to Attitash, Wildcat, Cranmore, Black Mountain, and Shawnee Peak. We offer ski packages - call for details!"
        },
        {
            question: "Can I go kayaking or tubing on the Saco River?",
            answer: "Yes! The Saco River is right next to our property. We have canoe and kayak rentals available for guests, and there are also rental companies nearby like Saco Bound."
        }
    ],
    "/AreaActivities/Storyland/": [
        {
            question: "What hotels are near Story Land, NH?",
            answer: "Saco River Motor Lodge & Suites is about 14 miles (30 minutes) from Story Land in Glen, NH, in Center Conway on Route 302 — closer to the highway than most hotels in North Conway village, and usually cheaper."
        },
        {
            question: "How far is Saco River Motor Lodge from Story Land?",
            answer: "About 14 miles, or 30 minutes by car. Take Route 302 west through Conway and North Conway, then Routes 16 and 302 north to Glen, where Story Land sits on Route 16."
        },
        {
            question: "Is there a hotel closer to Story Land with a kitchen?",
            answer: "Yes. Our 2 and 3 bedroom suites have full kitchens, so you can pack lunches for the park and cook dinner after a day at Story Land instead of eating out every night."
        },
        {
            question: "What's a good base for a Story Land family trip?",
            answer: "A pool and playground to come back to after the park, kitchen suites for families, and a quieter stay than the hotels right in the village — plus the Saco River next door for a swim or a float the next day."
        }
    ],
    "/AreaActivities/Fair/": [
        {
            question: "How far is Saco River Motor Lodge from the Fryeburg Fair?",
            answer: "About 3 miles, or roughly 7 minutes by car. Head east on Route 302 from the lodge, across the Maine state line, to the fairgrounds at 1154 Main Street in Fryeburg."
        },
        {
            question: "When is the Fryeburg Fair?",
            answer: "Every year in early October. The fair traditionally runs for eight days, Sunday to Sunday. Check fryeburgfair.org for this year's schedule before you book."
        },
        {
            question: "When should I book a room for Fair week?",
            answer: "As early as you can. Fair week is the busiest week of the year here and rooms fill up well ahead. All reservations require a credit card, and no cancellations are allowed during Fryeburg Fair week."
        },
        {
            question: "Can I bring my dog during Fair week?",
            answer: "Yes. Up to 2 dogs are welcome per room or suite, with a nightly cleaning fee. Dogs can't be left unattended in rooms, so check the fair's own rules on animals before you plan your day."
        }
    ],
    "/AreaActivities/Foliage/": [
        {
            question: "When is peak fall foliage near Conway, NH?",
            answer: "Usually from late September through mid-October. Color comes first to the higher elevations and notches, then works down into the Mount Washington Valley, so there is often good color somewhere nearby for several weeks."
        },
        {
            question: "How far is the Kancamagus Highway from Saco River Motor Lodge?",
            answer: "The Conway end of the Kancamagus Highway is about 6 miles, or 13 minutes, from the lodge."
        },
        {
            question: "Do I need to book early for foliage season?",
            answer: "Yes. Late September and early October are among the busiest weeks of the year, and the Fryeburg Fair, about 3 miles from us, falls in early October too. Book as early as you can."
        }
    ],
    "/AreaActivities/SettlersGreen/": [
        {
            question: "How far is Settlers Green from Saco River Motor Lodge?",
            answer: "About 7 miles, or 15 minutes, west on Route 302 to North Conway."
        },
        {
            question: "Is shopping at Settlers Green tax-free?",
            answer: "Yes. New Hampshire has no general sales tax, so the outlet prices are what you pay at the register."
        },
        {
            question: "Do you offer shopping deals?",
            answer: "Yes. Ask us about our shopping deals when you book. Call 603-447-3720."
        }
    ],
    "/AreaActivities/Cranmore/": [
        {
            question: "How far is Cranmore from Saco River Motor Lodge?",
            answer: "About 9 miles, or 20 minutes, to Cranmore Mountain Resort in North Conway village. Attitash in Bartlett is about 35 minutes and Wildcat in Pinkham Notch about 47 minutes."
        },
        {
            question: "Do you offer ski packages?",
            answer: "Yes. We offer ski packages with Attitash, Wildcat, Cranmore and Shawnee Peak. Call 603-447-3720 for details."
        },
        {
            question: "Is there lodging with a kitchen for a ski group?",
            answer: "Yes. Our Saco Suites have 2 or 3 queen bedrooms, a full kitchen and radiant floor heat in winter, so a group can cook and warm up after a day on the mountain."
        }
    ],
    "/AreaActivities/MtWashington/": [
        {
            question: "How far is Mount Washington from Saco River Motor Lodge?",
            answer: "The Mt Washington Auto Road on Route 16 in Pinkham Notch is about 28 miles, or 50 minutes, from the lodge."
        },
        {
            question: "When is the Mt Washington Auto Road open?",
            answer: "The Auto Road is open to the public from late spring into the fall, and closes on days when summit weather is too severe. Check the Auto Road's website the morning you plan to go."
        },
        {
            question: "Can you hike Mount Washington from Pinkham Notch?",
            answer: "Yes. The Tuckerman Ravine Trail starts at the AMC Pinkham Notch Visitor Center on Route 16, a few miles south of the Auto Road. It is a long, strenuous day hike; start early and turn back if the weather changes."
        }
    ]
};

// Primary keyword mapping for each page
export const keywordMap: Record<string, string> = {
    "/": "Conway NH Hotels",
    "/Amenities/": "Conway NH Hotel Pool",
    "/RoomsandSuites/": "Conway NH Hotel Rooms",
    "/AreaActivities/": "Mt Washington Valley Activities",
    "/AreaActivities/MtWashington/": "Mt Washington Lodging",
    "/AreaActivities/Hiking/": "White Mountains Hiking",
    "/AreaActivities/SettlersGreen/": "Settlers Green Shopping",
    "/AreaActivities/Dining/": "North Conway Restaurants",
    "/AreaActivities/Foliage/": "Fall Foliage New Hampshire",
    "/AreaActivities/Fair/": "Fryeburg Fair Lodging",
    "/AreaActivities/Train/": "Conway Scenic Railroad",
    "/saco-river/": "Saco River",
    "/AreaActivities/Storyland/": "Hotels Near Story Land NH",
    "/AreaActivities/Cranmore/": "Cranmore Mountain Lodging",
};

/**
 * Generate Breadcrumb Schema JSON-LD
 */
export function generateBreadcrumbSchema(path: string) {
    const items = breadcrumbs[path] ?? breadcrumbs["/"];

    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": (items ?? []).map((item, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "name": item.name,
            "item": item.url
        }))
    };
}

/**
 * Generate FAQ Schema JSON-LD
 */
export function generateFAQSchema(path: string) {
    const faqItems = faqs[path];

    if (!faqItems || faqItems.length === 0) {
        return null;
    }

    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqItems.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
            }
        }))
    };
}
