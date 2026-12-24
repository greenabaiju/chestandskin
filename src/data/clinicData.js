/**
 * Centralized Clinic Data Store — Dr. Babu's Chest & Skin Allergy Speciality Clinic
 * Update clinic address, phone/WhatsApp, email, map embed URL, and doctor details
 * in this single file to update every page across the website automatically.
 */

export const CLINIC_PROFILE = {
  shortName: "Dr. Babu's",
  fullName: "Dr. Babu's Chest & Skin Allergy Speciality Clinic",
  tagline: 'Pulmonary Medicine · Clinical Dermatology · Allergy Diagnostics',
  phoneDisplay: '+91 98400 00000',
  phoneHref: 'tel:+919840000000',
  whatsappHref:
    'https://wa.me/919840000000?text=Hello%20Dr.%20Babu%27s%20Clinic%2C%20I%20would%20like%20to%20enquire%20about%20an%20appointment.',
  email: 'appointments@drbabuallergy.clinic',
  addressLine1: 'Ground Floor, Speciality Medical Arcade',
  addressLine2: 'Main Road, Medical Square (Update with your exact clinic address)',
  landmark: 'Near City Diagnostic Centre · Ground-Floor Access & Patient Parking',
  // Standard Google Maps embed URL (replace query with exact clinic coordinates/place)
  mapEmbedUrl:
    'https://www.google.com/maps?q=Chest+and+Skin+Allergy+Speciality+Clinic&output=embed',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Dr.+Babu+Chest+and+Skin+Allergy+Speciality+Clinic',
  hoursSummary: 'Mon – Sat · 9:30 AM – 7:30 PM',
}

export const CLINIC_HOURS = [
  { day: 'Monday', dayIdx: 1, hours: '9:30 AM – 7:30 PM', open: true },
  { day: 'Tuesday', dayIdx: 2, hours: '9:30 AM – 7:30 PM', open: true },
  { day: 'Wednesday', dayIdx: 3, hours: '9:30 AM – 7:30 PM', open: true },
  { day: 'Thursday', dayIdx: 4, hours: '9:30 AM – 7:30 PM', open: true },
  { day: 'Friday', dayIdx: 5, hours: '9:30 AM – 7:30 PM', open: true },
  { day: 'Saturday', dayIdx: 6, hours: '9:30 AM – 6:30 PM', open: true },
  { day: 'Sunday', dayIdx: 0, hours: 'Closed (Online Enquiries Open)', open: false },
]

export const DOCTOR_PROFILE = {
  name: 'Dr. Babu',
  role: 'Founder & Chief Consultant',
  qualifications: 'MD (Pulmonary Medicine) · Specialist in Chest, Asthma, Skin & Allergy Care',
  experience: '15+ Years Clinical Practice',
  consultingHours: 'Mon – Sat · 9:30 AM – 7:30 PM',
  image: '/images/clinic-consultation.jpg',
  shortBio:
    'Dedicated to uncovering the shared allergic and inflammatory roots behind chronic respiratory and dermatological conditions. Known for clear explanations, accurate in-house testing, and gentle, conservative long-term treatment plans.',
  fullBio: [
    "At Dr. Babu's Chest & Skin Allergy Speciality Clinic, clinical practice is built around a simple medical reality: the lungs, sinuses, and skin share the same immune pathways. Treating recurring asthma, chronic cough, allergic rhinitis, eczema, and urticaria separately often leaves patients cycling through temporary relief.",
    'With over 15 years of focused experience in Pulmonary Medicine and Allergy Diagnostics, Dr. Babu combines thorough history-taking, computerized in-house Spirometry (PFT), and standardized skin prick and contact patch testing to deliver clear, root-cause diagnoses—especially for complex pediatric, adult, and seasonal allergy cases.',
  ],
  specialInterests: [
    'Difficult-to-Control Bronchial Asthma & Wheezing',
    'COPD, Chronic Cough & Post-Infectious Lung Recovery',
    'Allergic Rhinitis, Chronic Sinusitis & Dust Allergy',
    'Atopic Eczema, Chronic Urticaria (Hives) & Contact Dermatitis',
    'Computerized Spirometry (PFT) Interpretation',
    'Personalized Allergen Immunotherapy (Long-Term Relief)',
  ],
  pillars: [
    {
      title: 'Evidence-Based Root Diagnosis',
      body: 'Every prescription starts with an objective airway or allergen assessment—never guesswork or blanket empiric steroids.',
    },
    {
      title: 'Steroid-Sparing Dermatology',
      body: 'Focused on repairing the skin barrier and eliminating verified contact or dietary triggers for calm, sustained skin clarity.',
    },
    {
      title: 'No Unnecessary Lab Bundles',
      body: 'Only targeted, clinically relevant spirometry or allergy panels are advised after Dr. Babu personally evaluates your symptoms.',
    },
    {
      title: 'All-Age Continuity of Care',
      body: 'Calm, structured consultations tailored for young children, working professionals, and senior respiratory patients.',
    },
  ],
}

export const SPECIALTIES = [
  {
    slug: 'chest-pulmonology',
    code: '01',
    shortTitle: 'Chest & Pulmonology',
    title: 'Asthma, COPD & Respiratory Care',
    heroSubtitle:
      'Accurate diagnosis, computerized lung function testing, and structured long-term control for asthma, chronic cough, COPD, and breathlessness.',
    metric: 'In-House PFT',
    metricLabel: 'Computerized spirometry & airway lab',
    heroImage: '/images/clinic-lab-suite.jpg',
    sceneIndex: 0,
    overview:
      'Persistent cough, wheezing, chest tightness, and shortness of breath deserve objective measurement rather than trial-and-error syrups. Our pulmonary clinic pairs thorough chest evaluation with ATS/ERS-grade computerized Spirometry (PFT) and inhaler technique optimization during your visit.',
    conditions: [
      {
        name: 'Bronchial Asthma & Childhood Wheezing',
        detail:
          'Objective airway reversibility testing, trigger control, and minimal-dose maintenance plans to restore full-night sleep and active daily living.',
      },
      {
        name: 'COPD & Chronic Bronchitis',
        detail:
          'Longitudinal lung-capacity charting, flare-up prevention, breathing rehabilitation, and targeted bronchodilator therapy.',
      },
      {
        name: 'Persistent & Nocturnal Chronic Cough',
        detail:
          'Differentiating cough-variant asthma, allergic post-nasal drip, reflux cough, and post-viral airway hyper-reactivity.',
      },
      {
        name: 'Post-Viral & Chest Infection Recovery',
        detail:
          'Structured respiratory recovery for lingering breathlessness, recurrent chest congestion, and pleural or lower-respiratory infections.',
      },
      {
        name: 'Snoring & Sleep-Disordered Breathing',
        detail:
          'Upper-airway, allergic nasal obstruction, and sleep apnea screening for patients experiencing daytime fatigue and restless sleep.',
      },
      {
        name: 'Occupational & Dust-Induced Lung Irritation',
        detail:
          'Airway inflammation profiling and protective respiratory care for industrial, construction, and urban pollution exposure.',
      },
    ],
    visitWorkflow: [
      {
        step: '01',
        title: 'Detailed Respiratory & Trigger History',
        detail:
          'Mapping symptom timing (night vs. daytime, seasonal triggers, exertion), prior inhalers, and chest examination.',
      },
      {
        step: '02',
        title: 'In-Clinic Spirometry (PFT) & Oximetry',
        detail:
          'Painless 15-minute computerized airflow test measuring FEV₁, FVC, and bronchodilator response with same-day curves.',
      },
      {
        step: '03',
        title: 'Written Action Plan & Inhaler Coaching',
        detail:
          'Hands-on verification of inhaler/spacer technique and a clear daily vs. flare-up action plan you can follow with confidence.',
      },
    ],
    relatedTests: [
      'Computerized Spirometry (Pre & Post Bronchodilator)',
      'Pulse Oximetry & Peak Expiratory Flow (PEFR)',
      'Respiratory Inhalant Allergy Prick Panel',
    ],
    faqs: [
      {
        q: 'Will I have to use an inhaler forever if diagnosed with asthma?',
        a: 'Not necessarily. Many patients achieve complete long-term symptom control and step down to minimal preventive dosing once airway inflammation and allergy triggers are accurately managed.',
      },
      {
        q: 'Can children undergo Spirometry lung testing?',
        a: 'Yes, most children aged 6 and above perform computerized spirometry comfortably with gentle guided coaching from our pulmonary technician.',
      },
      {
        q: 'What if I am having a sudden wheezing flare-up today?',
        a: 'We reserve daily urgent flare-up slots for acute wheezing and nebulization stabilization during consulting hours (Mon – Sat).',
      },
    ],
  },
  {
    slug: 'skin-dermatology',
    code: '02',
    shortTitle: 'Skin & Dermatology',
    title: 'Clinical Skin & Hair Dermatology',
    heroSubtitle:
      'Evidence-based, steroid-sparing dermatology focused on resolving eczema, chronic hives (urticaria), allergic rashes, psoriasis, acne, and scalp disorders.',
    metric: 'Root-Cause',
    metricLabel: 'Barrier-repair & allergy-linked skin care',
    heroImage: '/images/cardia-heart-preview.jpg',
    sceneIndex: 1,
    overview:
      'Recurring skin rashes, intense itching, and stubborn eczema are frequently driven by hidden environmental, dietary, or contact allergens alongside a compromised skin barrier. Our dermatology protocols calm active flare-ups safely while addressing the underlying trigger so rashes stop rebounding.',
    conditions: [
      {
        name: 'Eczema & Atopic Dermatitis (Pediatric & Adult)',
        detail:
          'Gentle barrier-restoration regimens, flare-control non-steroidal options, and dust/food trigger investigation.',
      },
      {
        name: 'Chronic Urticaria (Hives) & Angioedema',
        detail:
          'Systematic evaluation of spontaneous and inducible hives with structured step-wise relief protocols.',
      },
      {
        name: 'Allergic & Irritant Contact Dermatitis',
        detail:
          'Pinpointing reactions to hair dyes, fragrances, metals (nickel), cosmetics, detergents, or workplace chemicals via patch testing.',
      },
      {
        name: 'Psoriasis & Inflammatory Skin Conditions',
        detail:
          'Long-term remission-oriented care minimizing flares and protecting skin comfort without harsh over-treatment.',
      },
      {
        name: 'Acne, Pigmentation & Sensitive Skin Care',
        detail:
          'Medical-grade dermatology customized for reactive and allergy-prone skin types to clear breakouts and marks safely.',
      },
      {
        name: 'Fungal Infections, Scalp Allergy & Hair Fall',
        detail:
          'Targeted diagnosis for recurrent fungal rashes, seborrheic dandruff, scalp sensitivity, and nutritional/inflammatory hair thinning.',
      },
    ],
    visitWorkflow: [
      {
        step: '01',
        title: 'Comprehensive Skin & Exposure Assessment',
        detail:
          'Reviewing rash pattern, onset timeline, skincare/cosmetic exposures, and prior topical creams or steroids.',
      },
      {
        step: '02',
        title: 'Targeted Patch or Allergy Evaluation (If Needed)',
        detail:
          'When rashes recur without clear cause, identifying exact contact or systemic allergens directly in-clinic.',
      },
      {
        step: '03',
        title: 'Safe Barrier-Repair & Maintenance Protocol',
        detail:
          'A clean, sustainable prescription routine designed to heal skin comfortably without steroid rebound cycles.',
      },
    ],
    relatedTests: [
      'Dermatology Contact Patch Testing',
      'Comprehensive Food & Environmental Allergy Prick Panel',
      'Clinical Scalp & Fungal Skin Evaluation',
    ],
    faqs: [
      {
        q: 'Why do my skin rashes keep returning after stopping over-the-counter creams?',
        a: 'Many OTC creams contain strong topical steroids that suppress redness temporarily without removing the underlying contact allergen or fungal cause. Identifying the true trigger breaks that cycle.',
      },
      {
        q: 'Are your eczema treatments safe for young children and sensitive skin?',
        a: 'Yes. We prioritize fragrance-free barrier repair, gentle non-steroidal anti-inflammatory options, and trigger control specifically calibrated for pediatric skin.',
      },
    ],
  },
  {
    slug: 'allergy-immunology',
    code: '03',
    shortTitle: 'Allergy & Immunology',
    title: 'Allergy Testing & Immunotherapy',
    heroSubtitle:
      'Scientific detection of inhaled, food, drug, and contact allergens paired with targeted medical care and long-term allergen immunotherapy.',
    metric: '40+ Panels',
    metricLabel: 'Inhaled, food & contact trigger screening',
    heroImage: '/images/cardia-lungs-preview.jpg',
    sceneIndex: 1,
    overview:
      'Morning sneezing, watery eyes, blocked sinuses, food reactions, and seasonal wheezing all stem from a hyper-reactive immune response. Instead of lifelong daily antihistamines alone, our clinic uses standardized allergy testing to map your exact triggers and build a personalized tolerance plan.',
    conditions: [
      {
        name: 'Allergic Rhinitis & Perennial Sinusitis',
        detail:
          'Lasting control for daily sneezing, nasal congestion, itchy eyes, and allergic sinus headaches triggered by dust or pollen.',
      },
      {
        name: 'Dust Mite, Mold & Pet Dander Allergies',
        detail:
          'Practical bedroom/home environmental engineering paired with medical and immunotherapy relief.',
      },
      {
        name: 'Food Allergy & Intolerance Evaluation',
        detail:
          'Evidence-based screening distinguishing true IgE food allergies from non-allergic intolerances so you avoid unnecessary restrictive diets.',
      },
      {
        name: 'Seasonal Pollen & Weather-Change Allergies',
        detail:
          'Pre-seasonal protection plans preventing predictable monsoon, winter, or spring respiratory and skin flares.',
      },
      {
        name: 'Drug Allergy Counselling & Safe Alternatives',
        detail:
          'Structured documentation of prior medication reactions and clear safety cards for future medical or dental procedures.',
      },
      {
        name: 'Allergen Immunotherapy (Desensitization)',
        detail:
          'Gradually retraining immune tolerance to confirmed allergens (such as house dust mites or pollens) for multi-year symptom remission.',
      },
    ],
    visitWorkflow: [
      {
        step: '01',
        title: 'Symptom Pattern & Allergy Mapping',
        detail:
          'Correlating home, workplace, seasonal, and dietary exposures to choose only the most relevant test panel.',
      },
      {
        step: '02',
        title: 'Painless Skin Prick or Patch Testing',
        detail:
          'Standardized allergen extracts applied gently to the forearm or upper back with same-day measurement for prick tests.',
      },
      {
        step: '03',
        title: 'Avoidance Blueprint & Immunotherapy Review',
        detail:
          'Actionable trigger checklist, targeted medications, and evaluation of whether long-term immunotherapy fits your profile.',
      },
    ],
    relatedTests: [
      'Respiratory Inhalant Allergy Prick Panel',
      'Comprehensive 40+ Food & Environmental Panel',
      'Dermatology Contact Patch Testing',
      'Computerized Spirometry (for Allergic Asthma overlap)',
    ],
    faqs: [
      {
        q: 'Do I need to stop my allergy tablets before Skin Prick Testing?',
        a: 'Yes—oral antihistamines (like cetirizine, levocetirizine, or fexofenadine) are usually paused 48–72 hours prior so skin reactions are not masked. Always confirm with our clinic desk first.',
      },
      {
        q: 'How is Immunotherapy different from daily allergy tablets?',
        a: 'Antihistamines only block symptoms for 24 hours. Allergen immunotherapy addresses the immune root cause, progressively reducing your sensitivity for long-term remission.',
      },
    ],
  },
]

export const ALLERGEN_PANELS = [
  {
    id: 'indoor',
    label: 'Indoor & Dust',
    count: '12+ Allergens',
    summary: 'Most common triggers behind morning sneezing, night cough, and perennial asthma.',
    items: [
      'House Dust Mite (D. pteronyssinus)',
      'House Dust Mite (D. farinae)',
      'Storage Mites',
      'Cockroach Allergen',
      'Indoor Mold (Aspergillus)',
      'Indoor Mold (Alternaria)',
      'Cladosporium Spores',
      'Cat Dander',
      'Dog Dander',
      'Pigeon Feather & Droppings',
      'Cotton & Kapok Dust',
      'Damp Wall Fungal Spores',
    ],
  },
  {
    id: 'outdoor',
    label: 'Pollens & Seasonal',
    count: '12+ Allergens',
    summary: 'Airborne grass, weed, and tree pollens driving seasonal rhinitis and wheezing.',
    items: [
      'Parthenium (Congress Grass)',
      'Bermuda Grass Pollen',
      'Johnson Grass Pollen',
      'Amaranthus Weed',
      'Chenopodium (Bathua)',
      'Ricinus (Castor) Pollen',
      'Neem Tree Pollen',
      'Eucalyptus Pollen',
      'Prosopis Juliflora',
      'Coconut & Palm Pollen',
      'Acacia Tree Pollen',
      'Ragweed & Wild Grass Mix',
    ],
  },
  {
    id: 'food',
    label: 'Common Food Triggers',
    count: '14+ Allergens',
    summary: 'Evaluated selectively for hives (urticaria), atopic eczema flares, and oral itching.',
    items: [
      'Cow’s Milk & Dairy Protein',
      'Egg White & Yolk',
      'Peanut',
      'Tree Nuts (Almond / Cashew)',
      'Wheat & Gluten',
      'Soybean',
      'Prawns & Shellfish',
      'Fish (Mackerel / Tuna)',
      'Sesame Seed',
      'Mustard',
      'Brinjal / Eggplant',
      'Chickpea & Lentils',
      'Banana / Citrus',
      'Chocolate / Cocoa',
    ],
  },
  {
    id: 'contact',
    label: 'Contact & Skin Patch',
    count: '12+ Triggers',
    summary: 'Assessed via patch testing for localized eczema, hand dermatitis, and cosmetic rashes.',
    items: [
      'Nickel Sulfate (Jewellery / Watch)',
      'PPD (Hair Dye Chemical)',
      'Fragrance Mix I & II',
      'Parabens & Preservatives',
      'Potassium Dichromate (Cement/Leather)',
      'Cobalt Chloride',
      'Rubber / Latex Accelerators',
      'Formaldehyde Resins',
      'Lanolin Alcohol',
      'Colophony (Adhesives)',
      'Topical Antibiotic (Neomycin)',
      'Epoxy & Industrial Resins',
    ],
  },
]

export const CARE_TEAM_CARDS = [
  {
    num: '01',
    name: 'Dr. Babu, MD',
    specialty: 'Pulmonary Medicine & Allergy',
    location: 'Chief Consultant · Mon – Sat',
    image: '/images/clinic-consultation.jpg',
    to: '/about',
    topic: 'Consultation with Dr. Babu',
  },
  {
    num: '02',
    name: 'Spirometry & PFT Lab',
    specialty: 'Computerized Lung Diagnostics',
    location: 'In-House Suite · Same-Day Reports',
    image: '/images/clinic-lab-suite.jpg',
    to: '/allergy-testing#spirometry',
    topic: 'Spirometry (PFT) Lung Function Test',
  },
  {
    num: '03',
    name: 'Dermatology & Skin Desk',
    specialty: 'Eczema, Hives & Barrier Care',
    location: 'Dedicated Skin Suite · All Ages',
    image: '/images/cardia-heart-preview.jpg',
    to: '/services/skin-dermatology',
    topic: 'Skin & Dermatology Specialist Consultation',
  },
  {
    num: '04',
    name: 'Allergy Testing Suite',
    specialty: '40+ Prick & Patch Panels',
    location: 'Supervised Bay · Pediatric Safe',
    image: '/images/cardia-lungs-preview.jpg',
    to: '/allergy-testing',
    topic: 'Allergy Testing (Skin Prick / Patch)',
  },
]

export const HEALTH_ARTICLES = [
  {
    slug: 'allergic-cough-vs-seasonal-cold',
    category: 'Chest & Asthma',
    date: '14 Dec 2026',
    readTime: '4 min read',
    image: '/images/clinic-lab-suite.jpg',
    title: 'How to Tell an Allergic Cough Apart from a Seasonal Cold',
    excerpt:
      'Lingering night-time cough lasting beyond three weeks is rarely a simple viral infection. Learn the key clinical signs of cough-variant asthma and dust allergy.',
    takeaways: [
      'Viral colds generally resolve within 7–10 days; allergic cough persists for weeks and worsens at night or early morning.',
      'Triggers like AC drafts, bedroom dust, perfumes, or seasonal weather shifts strongly point toward airway hyper-reactivity.',
      'A painless 15-minute computerized Spirometry (PFT) test confirms whether subtle asthma is present.',
    ],
    sections: [
      {
        heading: 'Why chronic cough gets misdiagnosed',
        body: 'Many adults and children cycle through repeated antibiotic courses or cough syrups for months when the actual driver is untreated airway inflammation. Unlike bacterial bronchitis, allergic cough produces clear phlegm or a dry tickle without high fever.',
      },
      {
        heading: 'When to schedule Spirometry (PFT)',
        body: 'If your cough lasts more than 3 weeks, wakes you up at night, or flares after exercise or dust exposure, computerized Spirometry measures exact airflow curves (FEV₁/FVC) and bronchodilator response in a single 15-minute visit.',
      },
      {
        heading: 'Long-term calm without over-medication',
        body: 'Once the underlying trigger is mapped—whether dust mites, mold, or seasonal pollen—targeted preventive care calms the bronchial lining so you sleep soundly without reaching for rescue syrups.',
      },
    ],
    relatedServiceSlug: 'chest-pulmonology',
  },
  {
    slug: 'preparing-for-skin-prick-allergy-testing',
    category: 'Allergy Testing',
    date: '06 Dec 2026',
    readTime: '3 min read',
    image: '/images/clinic-consultation.jpg',
    title: 'What to Expect During Painless Skin Prick Allergy Testing',
    excerpt:
      'A step-by-step walkthrough of how standardized 40+ allergen prick testing identifies dust, pollen, and food triggers cleanly within 40 minutes.',
    takeaways: [
      'Uses ultra-fine micro-lancets that touch only the top epidermal layer—no needles, no bleeding, and safe for children.',
      'Oral antihistamines are paused 48–72 hours prior so skin responses remain clear and accurate.',
      'Results are measured and explained by Dr. Babu during the very same appointment.',
    ],
    sections: [
      {
        heading: 'Gentle, needle-free precision',
        body: 'Patients are often relieved to learn that modern Skin Prick Testing does not involve injections. Tiny droplets of purified allergen extracts are placed on the forearm and lightly tapped on the skin surface.',
      },
      {
        heading: 'Reading the results in 20 minutes',
        body: 'If your immune system is sensitized to a specific trigger—such as house dust mites, Parthenium pollen, or shellfish—a tiny, localized hive appears within 15–20 minutes and fades naturally shortly afterward.',
      },
      {
        heading: 'Turning test results into an everyday plan',
        body: 'Testing alone is only the first step. Dr. Babu correlates your test panel directly with your symptom history to design practical home adjustments, targeted therapy, or allergen immunotherapy.',
      },
    ],
    relatedServiceSlug: 'allergy-immunology',
  },
  {
    slug: 'managing-eczema-hives-without-steroid-rebound',
    category: 'Skin & Dermatology',
    date: '28 Nov 2026',
    readTime: '5 min read',
    image: '/images/cardia-heart-preview.jpg',
    title: 'Managing Eczema & Chronic Hives Without Steroid Rebound',
    excerpt:
      'Why over-the-counter steroid creams cause recurring flare cycles—and how barrier repair paired with trigger detection delivers lasting skin relief.',
    takeaways: [
      'Unmonitored high-potency steroid creams thin the skin barrier and trigger rebound redness when stopped.',
      'Contact Patch Testing identifies hidden culprits like nickel, hair dye (PPD), fragrances, and preservatives.',
      'Consistent ceramide barrier repair plus targeted non-steroidal anti-inflammatory care restores long-term comfort.',
    ],
    sections: [
      {
        heading: 'Breaking the temporary-cream cycle',
        body: 'Patients with eczema or chronic urticaria (hives) often notice rashes disappear for a week on strong creams only to return more intensely. True remission requires calming skin inflammation while stopping repeated allergen exposure.',
      },
      {
        heading: 'The hidden chest–skin allergy link',
        body: 'Because atopic eczema, allergic rhinitis, and asthma share immune pathways, evaluating skin and airborne triggers together frequently uncovers why seasonal weather or indoor dust sparks skin flare-ups.',
      },
      {
        heading: 'Safe, sustainable dermatology protocols',
        body: 'Our dermatology desk builds clean, fragrance-free daily routines tailored for sensitive pediatric and adult skin—minimizing flares while keeping your skin barrier strong.',
      },
    ],
    relatedServiceSlug: 'skin-dermatology',
  },
]

export function getArticleBySlug(slug) {
  return HEALTH_ARTICLES.find((item) => item.slug === slug) || null
}

export function getSpecialtyBySlug(slug) {
  return SPECIALTIES.find((item) => item.slug === slug) || null
}

export function getLiveClinicStatus() {
  const now = new Date()
  const day = now.getDay()
  const mins = now.getHours() * 60 + now.getMinutes()
  const isWeekday = day >= 1 && day <= 5
  const isSat = day === 6
  const isOpenNow =
    (isWeekday && mins >= 570 && mins <= 1170) || (isSat && mins >= 570 && mins <= 1110)
  return { todayIdx: day, isOpenNow }
}
