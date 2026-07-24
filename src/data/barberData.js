// src/data/barberData.js

export const barberData = {
    businessName: "Alexis La Barber",
    barberName: "Alexis",

    tagline: "Self Care Starts at the Barber’s Chair",

    description:
        "Precision cuts, clean fades, detailed beard work, and personal service in the heart of Van Nuys.",

    // Replace this with Alexis's exact texting number.
    // Keep the +1 country code.
    phone: "+18185551234",

    email: "AlexisLaBarber@gmail.com",

    instagram: {
        handle: "@alexislabarber",
        url: "https://www.instagram.com/alexislabarber/",
    },

    location: {
        shopName: "Left Hook Barbershop",
        street: "14416 Friar Street",
        city: "Van Nuys",
        state: "CA",
        zip: "91401",
    },

    hours: [
        {
            days: "Tuesday–Saturday",
            hours: "10:00 AM–6:00 PM",
        },
        {
            days: "Sunday–Monday",
            hours: "Closed",
        },
    ],

    services: [
        {
            id: "haircut",
            name: "Haircut",
            price: "$35",
            description: "A clean, personalized cut finished with detailed styling.",
        },
        {
            id: "haircut-beard",
            name: "Haircut & Beard",
            price: "$60",
            description: "A complete haircut and beard grooming service.",
        },
        {
            id: "shave-beard",
            name: "Hot Towel Shave / Beard Trim",
            price: "$30",
            description: "Detailed beard shaping or a relaxing hot towel shave.",
        },
        {
            id: "shape-up",
            name: "Shape Up / Clean Up",
            price: "$25",
            description: "Freshen up your hairline, neckline, and edges.",
        },
        {
            id: "facial-wax",
            name: "Facial Scrub & Wax",
            price: "$30",
            description: "A refreshing facial scrub with precision waxing.",
        },
        {
            id: "eyebrows",
            name: "Eyebrows",
            price: "$10",
            description: "Clean shaping and detailed eyebrow grooming.",
        },
        {
            id: "design",
            name: "Custom Design",
            price: "From $5",
            description: "Custom linework and creative haircut designs.",
        },
    ],
};