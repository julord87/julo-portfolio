export const areaDb = [
    {
        id: 1, 
        name: "developer",
        title: "${as dev}",
        heading: "Web development",
        description: "Julián has been building websites and web apps as a freelancer since 2020, from landing pages to full-stack eCommerce. He works mainly with JavaScript and TypeScript, React, Next.js, Node.js, Tailwind, PostgreSQL and MongoDB.",
    },
    {
        id: 2,
        name: "music-producer",
        title: "> mu sical prod",
        heading: "Music production",
        description: "Julian has amassed significant experience in crafting the artistic production of diverse musical albums. Beginning his musical journey at the young age of 16, he has been actively engaged in the industry, contributing to numerous and varied musical groups and productions. His proficiency in sound design is evident as he adeptly employs a range of tools to achieve a cohesive and immersive auditory experience, both for his personal projects and collaborations with other artists.",
    },
    {
        id: 3,
        name: "technical-producer",
        title: "/ as tech prod",
        heading: "Technical event production",
        description: "Julian has spent 15+ years coordinating technical production for large-scale events. He spent 5 years at Argentina's Ministry of Culture, coordinating 80+ festivals and mass events nationwide — audiences up to 100,000, teams of up to 20 people — including the Buenos Aires Pride March, M.I.C.A., Argentina Florece, and festivals across the National Parks. He has also worked technical production on shows for The Rolling Stones and Paul McCartney. He is now Technical Project Director at Smart Works (Málaga), leading AV and construction documentation for Huawei's Q4 2026 product launch in Istanbul.",
    },
    {
        id: 4,
        name: "technical-design",
        title: "/ in de sign",
        heading: "Stage & lighting design",
        description: "Before anything is built, Julian models the whole event in 3D: venue, staging, LED, PA and lighting rig, using real GDTF fixtures and a working DMX patch. From that model he generates the 2D lighting plot, with fixtures, patch and hang heights, ready for the crew. This is the keynote stage for Istanbul, built in Blender. Drag to orbit, zoom in, or jump between camera positions.",
    }
]

export const devWorksDb = [
    {
        "id": 1,
        "name": "letschu",
        "title": "letschu.com.ar",
        "subtitle": "/ eCommerce",
        "img": "/img/letschu.webp",
        "description": "An eCommerce platform designed for an Argentine apparel brand.",
        "fullDescription": "Letschu is a complete eCommerce solution tailored for an Argentine fashion brand. It integrates both frontend and backend functionalities, providing features like product browsing, cart management, and secure checkout. Technologies used include Next.js, TypeScript, Zustand for state management, Tailwind CSS for styling, and Prisma with a PostgreSQL database for robust data handling.",
        "tools": ["Next.js", "TypeScript", "PostgreSQL"],
        "link": "https://letschu.vercel.app/",
        "repolink": "https://github.com/julord87/letschu2"
    },
    {
        id: 2,
        name: "arquitect-web",
        title: "emilianomartinez.uy",
        subtitle: "/ resume",
        img: '/img/arquitect-web.webp',
        description: "Web resume. Freelance work for Uruguayan Architect.",
        fullDescription: "Work done for the architecture studio of Emiliano Martínez, architect in Uruguay. The work was done using HTML, CSS, and some JavaScript.",
        tools: ["HTML", "Bootstrap", "Javascript"],
        link: "https://emilianomartinez.uy/",
        repolink: "https://github.com/julord87/portfoliord"
    },
    {
        "id": 3,
        "name": "Total Access",
        "title": "totalaccess.com.ar",
        "subtitle": "/ landing page",
        "img": "/img/total-access.webp",
        "description": "A professional consultancy specializing in migration, and logistics solutions.",
        "fullDescription": "Total Access is a landing page for a consultancy with over 15 years of experience in mobility services and legal advisory. The company provides specialized solutions for migration regulations, relocation, work permits, and customs logistics. Their multidisciplinary team delivers tailored, high-quality services to help businesses and individuals navigate complex mobility and logistics processes with confidence and efficiency. The landing page is designed with modern UI/UX practices to communicate professionalism and reliability.",
        "tools": ["Next.js", "TypeScript", "Tailwind CSS"],
        "link": "https://total-access.vercel.app/",
        "repolink": "https://github.com/julord87/total-access"
    },
    {
        "id": 4,
        "name": "Julian Martinez Portfolio",
        "title": "julianmzg.com.ar",
        "subtitle": "/ portfolio",
        "img": "/img/portfolio.webp",
        "description": "My work as a developer, technical event producer, and music producer.",
        "fullDescription": "The portfolio of Julian Martinez is a dynamic and interactive web application designed to highlight his professional journey and skills. Built with React and Tailwind CSS, the website showcases his expertise in web development, technical event production, and music production. Visitors can explore a curated selection of projects, past events, and musical works, all presented in a clean and modern design that reflects Julian's diverse talents and dedication to creativity.",
        "tools": ["React", "Tailwind CSS", "Vite"],
        "link": "https://julianmzg.com.ar/",
        "repolink": "https://github.com/julord87/julo-portfolio",
        "active": false
    },
    {
        id: 5,
        name: "the-coffee-shop",
        title: "The Coffee Shop",
        subtitle: "/ web app",
        img: '/img/the-coffee-shop.webp',
        description: "Web application for snack trading, coffee shop, or restaurant.",
        fullDescription: "It is a web app created with Next.js, Prisma, and TypeScript, divided into three parts: an administrator section (try /admin/orders on the domain), a client section for placing orders, and another that notifies when the order is ready. Tip: try /admin/products",
        tools: ["Next.js", "Typescript", "Prisma"],
        link: "https://the-coffee-shop-rho.vercel.app/",
        repolink: "https://github.com/julord87/snack-stand",
        active: false
    },
    {
        id: 6,
        name: "task-64",
        title: "Task-64",
        subtitle: "/ web app",
        img: '/img/task-64.webp',
        description: "A collaborative web app tailored for project management.",
        fullDescription: "For this app, I handled both frontend and backend development. I utilized technologies like Zod, CORS, MongoDB, React Query, React Hook Form, and more to craft a collaborative web app for enterprise or team project management.",
        tools: ["React", "Typescript", "Node.js"],
        link: "https://task-64-frontend.vercel.app/",
        repolink: "https://github.com/julord87/Task-64",
        active: false
    }
]

export const musicWorksDb = [
    { id: 1, spotifyId: "5rFZt8TWmJmwyGRJ456i5E", type: "album" },
    { id: 2, spotifyId: "1I4fLlu6i8WddE5iyofkUI", type: "album" },
    { id: 3, spotifyId: "76wdlkUOtjWNvRaTT4qtYU", type: "album" },
]

export const techWorksDb = [
    {
        id: 101,
        name: "huawei-q4-launch",
        title: "Huawei Product",
        subtitle: "/ istanbul, türkiye · dec 2026",
        img: '/img/huawei-q4-launch.webp',
        description: "AV & construction technical direction /",
        fullDescription: "Technical Project Director for Huawei's Q4 2026 product launch in Istanbul, leading AV and construction documentation for the event.",
        tools: [],
        videolink: "https://www.youtube.com/watch?v=hj5V1Q2g-vg"
    },
    {
        id: 102,
        name: "rolling-stones",
        title: "The Rolling Stones",
        subtitle: "/ la plata, argentina · feb 2016",
        img: '/img/rolling-stones.webp',
        description: "technical production /",
        fullDescription: "Technical production for The Rolling Stones' three shows at Estadio Único de La Plata (Feb 7, 10 and 13, 2016), part of the América Latina Olé Tour.",
        tools: [],
        videolink: "https://www.youtube.com/watch?v=Gjb50-u2lA4"
    },
    {
        id: 103,
        name: "paul-mccartney",
        title: "Paul McCartney",
        subtitle: "/ montevideo, uruguay · oct 2024",
        img: '/img/paul-mccartney.webp',
        description: "technical production /",
        fullDescription: "Technical production for Paul McCartney's show in Montevideo on October 1, 2024 — the opening date of the South American leg of his Got Back Tour.",
        tools: [],
        videolink: "https://www.youtube.com/watch?v=DrsocY2zMmM"
    },
    {
        id: 1,
        name: "marcha-del-orgullo",
        title: "Orgullo",
        subtitle: "/ buenos aires, argentina · 2022-23",
        img: '/img/marcha-del-orgullo.webp',
        description: "technical planning and production /",
        fullDescription: "The Buenos Aires Pride March is a vibrant celebration of diversity and LGBTQ+ rights, attracting thousands of attendees. The technical production ensured a seamless experience, coordinating music, performances, and speeches to foster community empowerment. With a dedicated team managing logistics and personnel, the event highlighted the ongoing struggle for equality and acceptance. The technical production's expertise contributed to the success of this powerful demonstration.",
        tools: [],
        videolink: "https://www.youtube.com/watch?v=W9wD1UNsyh4"
    },
    {
        id: 2,
        name: "mica",
        title: "M.I.C.A.",
        subtitle: "/ buenos aires, argentina · 2022-23",
        img: '/img/mica.webp',
        description: "technical planning and production /",
        fullDescription: "M.I.C.A. is a monumental event fostering Argentina's cultural productivity and economy, featuring 15,000 business rounds, market panels, workshops, and showcases across 15 sectors. The technical production ensured seamless coordination, transforming M.I.C.A. into a global marketplace with Brazil as the honored guest. The technical production team managed a vast infrastructure, coordinating lighting, sound, and stage setups. With a dedicated team overseeing logistics and personnel, the event ran smoothly, amplifying Argentina's cultural impact.",
        tools: [],
        videolink: "https://www.youtube.com/watch?v=SP5-f7JFOZ4"
    },
    {
        id: 3,
        name: "el-ritmo",
        title: "El ritmo de mi calle",
        subtitle: "/ argentina · 2022-23",
        img: '/img/el-ritmo.webp',
        description: "technical planning and production /",
        fullDescription: "El Ritmo de Mi Calle celebrates urban and regional arts across Argentina, featuring provincial meetings, masterclasses, exhibitions, and competitions. The technical production oversaw intricate logistics, ensuring the smooth execution of diverse activities. With a dedicated team managing venue setups, sound systems, and technical equipment, the event empowered youth and promoted cultural diversity. The technical production's meticulous planning and execution contributed to the event's success.",
        tools: [],
        videolink: "https://www.youtube.com/watch?v=Unm1KgS6n2A"
    },
    {
        id: 4,
        name: "argentina-florece",
        title: "Fest. arg. florece",
        subtitle: "/ argentina · 2022",
        img: '/img/argentina-florece.webp',
        description: "general production & planning /",
        fullDescription: "Argentina Florece reinvigorates culture nationwide with 2,635 live cultural activities engaging over 700,000 attendees. The technical production played a pivotal role in orchestrating outdoor stages across 18 provinces and Buenos Aires, ensuring the seamless execution of diverse cultural events. With a dedicated team managing logistics and coordinating personnel, the event fostered community engagement and supported cultural industries. The meticulous planning and execution of technical aspects contributed to the success of Argentina Florece.",
        tools: [],
        videolink: "https://www.youtube.com/watch?v=Wtabc3V0Ys4"
    },
    {
        id: 5,
        name: "cultura-en-PN",
        title: "Fest. parq. nac.",
        subtitle: "/ argentina · 2022",
        img: '/img/cultura-en-PN.webp',
        description: "technical planning and production /",
        fullDescription: "Cultura en Parques Nacionales program launches the summer season with live concerts in Argentina's protected areas. Led by Pedro Aznar, the event combines art and nature. As the technical and general production team, we ensured seamless execution, coordinating logistics and venue setups. Free transportation services provided underscore the event's accessibility and the government's commitment to cultural enrichment and environmental conservation. The collaboration between Ministries of Environment and Sustainable Development and Culture promotes sustainable tourism and supports the arts. The debut in Iguazú National Park sets the stage for a series of cultural events celebrating Argentina's natural wonders and artistic heritage.",
        tools: [],
        videolink: "https://www.youtube.com/watch?v=L-boV0WCTBo"
    },
    {
        id: 6,
        name: "tango",
        title: "Dia nac. del tango",
        subtitle: "/ buenos aires, argentina · 2021",
        img: '/img/tango.webp',
        description: "technical planning and production /",
        fullDescription: "The National Tango Day celebration at the CCK's esplanade in Buenos Aires is a grand tribute to Argentina's rich tango heritage. The technical production managed a complex setup to host a diverse audience, ensuring the enchanting essence of tango filled the air. With a dedicated team coordinating lighting, sound, and stage arrangements, the event captivated attendees and honored this cultural tradition. The technical production's meticulous planning and execution contributed to the event's memorable success.",
        tools: [],
        videolink: "https://www.youtube.com/watch?v=PHyiltgP00c"
    }
]

export const quotesDb = [
    {
        id: 1,
        name: "Bernardo Antía: Dir. of Culture - Bs As gov.",
        quote: "I had the pleasure of working closely with Julián on several projects, and I can confidently affirm that he is an exceptional professional. Julián is a creative thinker and a great team player. His sense of humor, empathy, and disciplined work ethic make him a valuable asset to any team. I sincerely recommend Julián for his multifaceted talents and commitment.",
        img: '/img/bernardo-antia.webp',
        videolink: null,
        linkedin: "https://www.linkedin.com/in/bernardo-ant%C3%ADa-228a12165/"
    },
    {
        id: 2,
        name: "Micaela Gomez: Scrum Master - Sabre",
        quote: "I've had the pleasure of knowing Julián for many years and have observed his intelligent approach to work in various settings. Julián consistently demonstrates a remarkable ability to navigate complex situations with empathy and professionalism. His collaborative spirit and supportive nature make him an excellent team member. I deeply value his problem-solving skills and unwavering dedication, and I am confident he would be an asset to any organization.",
        img: '/img/micaela-gomez.webp',
        videolink: null,
        linkedin: "https://www.linkedin.com/in/micaela-gomez-espeleguy/"
    },
    {
        id: 3,
        name: "Diego Rey: Software Eng. - Cencosud",
        quote: "Julian has proven to be an exceptionally creative and collaborative professional. He's easy to work with due to his communicative nature and willingness to understand and complement the team's skills. Any organization would benefit from having Julian as part of their development team, not only for his technical expertise but also for his positive influence on the work dynamics.",
        img: '/img/diego-rey.webp',
        videolink: null,
        linkedin: "https://www.linkedin.com/in/diego-rey-mantero-backend-developer/"
    }
]

export const techDesignDb = [
    {
        id: 1,
        name: "istanbul-keynote-3d",
        title: "Keynote 3D",
        subtitle: "/ istanbul, türkiye · feb 2027",
        poster: '/img/istanbul-3d-aerial.webp',
        model: '/models/istanbul-keynote.glb',
        // Camaras del visor (metros, Y arriba, export de Blender) y limites para no salir de la sala
        modelView: {
            presets: {
                aerial: { position: [12, 8, 31], target: [-1.5, 3.4, 0] },
                foh: { position: [0, 2.4, 23], target: [0, 4.2, -2] },
                stage: { position: [-6, 3.2, 3], target: [3, 1.5, 22] },
            },
            limits: { minDistance: 4, maxDistance: 36, minPolar: 0.35, maxPolar: 1.55, targetBox: [[-18, 0.5, -3], [18, 9, 32]], cameraBox: [[-28, 1, -2], [28, 11.5, 38]] },
        },
        stats: [
            { value: "203 m²", label: "of LED wall" },
            { value: "46", label: "lighting fixtures" },
            { value: "3", label: "DMX universes" },
            { value: "1,475", label: "seats" },
        ],
        specs: [
            { label: "Video", items: ["LED 21 x 7 m", "2 x LED 4 x 7 m"] },
            { label: "Audio", items: ["L-Acoustics Kudo", "L/R + center"] },
            { label: "Lighting", items: ["16 Clay Paky Sharpy", "12 Robe LEDWash 600", "8 Chauvet Strike 4", "6 Martin RUSH PAR 2", "4 Robert Juliat 614 Sx"] },
            { label: "Control", items: ["3 DMX universes", "GDTF fixtures"] },
            { label: "Audience", items: ["1,475 seats"] },
        ],
        // Plano de luces generado por codigo (ezdxf) desde el GLB y el patch DMX
        plot: {
            image: '/img/istanbul-lighting-plot.webp',
            pdf: '/plans/istanbul-lighting-plot.pdf',
            dxf: '/plans/istanbul-lighting-plot.dxf',
        },
    },
]
