import { Treatment, Review, Stat, GalleryItem, FeatureItem } from './types';

export const clinicInfo = {
  name: "DBG Gastro Care",
  tagline: "Best Gastroenterologist & Advanced Digestive Care",
  rating: "4.8",
  reviewCount: "139+",
  address: "1533, C and B, Anikethana Rd, Kuvempu Nagara, Mysuru, Karnataka 570023",
  phone: "+91 90192 70985",
  phoneDisplay: "+91 90192 70985",
  timings: "Open Daily – Opens at 6 PM",
  emergencyPhone: "+91 90192 70985",
  email: "info@dbggastrocare.com",
  features: [
    "LGBTQ+ Friendly",
    "Advanced Gastro & Liver Care",
    "Modern Surgical Treatments",
    "Patient-Centered Consultation"
  ]
};

export const stats: Stat[] = [
  {
    id: "stat-1",
    value: "4.8",
    label: "Patient Rating",
    iconName: "Star",
    description: "Based on 139+ Google Maps verified reviews"
  },
  {
    id: "stat-2",
    value: "1,000+",
    label: "Successful Treatments",
    iconName: "CheckCircle",
    description: "Advanced solutions for gastro and liver issues"
  },
  {
    id: "stat-3",
    value: "Advanced",
    label: "Gastro & Laparoscopic Care",
    iconName: "ShieldCheck",
    description: "Cutting-edge diagnosis and keyhole surgery"
  },
  {
    id: "stat-4",
    value: "100%",
    label: "Trusted by Families",
    iconName: "Heart",
    description: "Highly rated for patient clarity & gentle care"
  }
];

export const doctorInfo = {
  name: "Dr. Deepak Gowda",
  title: "Lead Gastroenterologist & Laparoscopic Specialist",
  qualifications: "MBBS, MD (General Medicine), DM (Gastroenterology)",
  portraitUrl: "/src/assets/images/doctor_portrait_1779451522557.png",
  bio: "Dr. Deepak Gowda is renowned for expert, compassionate patient care and state-of-the-art gastroenterology treatments. Known for his methodical diagnostic clarity, calm bedside manner, and dedication to successful patient recovery, he is trusted by families across Mysuru as a premier private specialist.",
  highlights: [
    "Expertise in High-Resolution Diagnostic & Therapeutic Endoscopy",
    "Advanced Management of Acute & Chronic Liver Diseases",
    "Specialist in Minimally Invasive Laparoscopic & General surgeries",
    "Comprehensive Care for Irritable Bowel Syndrome & Gastrointestinal Disorders"
  ],
  experienceYears: 12,
  consultationsDone: "15,000+"
};

export const treatments: Treatment[] = [
  {
    id: "gastric",
    title: "Gastric Issues",
    iconName: "Activity",
    description: "Reliable relief from severe acid reflux, persistent bloating, heartburn, chronic acidity, and gas disorders.",
    symptoms: ["GERD / Heartburn", "Stomach Bloating", "Indigestion", "Nausea after meals"],
    details: "Using highly tailored dietary mapping, modern prokinetics, and diagnostic checks, we identify the exact roots of acidity, GERD, or functional stomach problems to provide dynamic, long-lasting comfort."
  },
  {
    id: "liver",
    title: "Liver Infections",
    iconName: "ShieldAlert",
    description: "Comprehensive medical management for Hepatitis, fatty liver, jaundice, and advanced alcoholic liver conditions.",
    symptoms: ["Jaundice / Yellowing", "Chronic Fatigue", "Abdominal swelling", "Elevated Liver Enzymes"],
    details: "Our liver care plans integrate progressive clinical evaluation, fibroscan guidance, lifestyle optimization, and advanced antivirals to safeguard and restore optimal liver function."
  },
  {
    id: "endoscopy",
    title: "Diagnostic Endoscopy",
    iconName: "Eye",
    description: "State-of-the-art upper GI endoscopy and colonoscopy performed with optimal patient safety and zero discomfort.",
    symptoms: ["Difficult swallowing", "Unexplained weight loss", "Persistent abdominal pain", "Unclear digestive bleeding"],
    details: "Equipped with high-definition digital scoping technology, we conduct precise diagnostic reviews, screen for pre-cancerous lesions, and execute biopsy samplings in a highly hygienic, premium environment."
  },
  {
    id: "hernia",
    title: "Hernia Surgery",
    iconName: "Shield",
    description: "Affordable and highly durable repair operations for inguinal, umbilical, femoral, or incisional hernias.",
    symptoms: ["Visible pain-prone bulging", "Abdominal pressure", "Discomfort when bending", "Heavy-lifting pain"],
    details: "Specializing in both laparoscopic and open hernioplasties using high-grade lightweight bio-compatible meshes, ensuring swift recovery and extremely low recurrence rates."
  },
  {
    id: "laparoscopy",
    title: "Laparoscopic Surgery",
    iconName: "Scissors",
    description: "Minimally invasive keyhole procedures for advanced digestive system surgeries and gallstone removals.",
    symptoms: ["Gallstones pain", "Recurrent abdominal cramps", "Biliary colic", "Need for low-scar recovery"],
    details: "Benefit from advanced laparoscopic cholecystectomy or colectomy. Tiny 0.5-1cm portals lead to significantly reduced post-operative pain, microscopic scarring, and rapid return to everyday life within days."
  },
  {
    id: "appendicitis",
    title: "Appendicitis Treatment",
    iconName: "HeartPulse",
    description: "Swift diagnosis and keyhole appendectomy services designed to prevent ruptures and support seamless healing.",
    symptoms: ["Sharp right lower belly pain", "Fever and mild chills", "Loss of appetite", "Nausea & vomiting"],
    details: "We offer immediate, highly priority visual triage and emergency laparoscopic appendectomies, enabling a pain-free recovery and high-standard clinical support."
  },
  {
    id: "disorders",
    title: "Digestive Disorders",
    iconName: "Sparkles",
    description: "Targeted disease care for Irritable Bowel Syndrome (IBS), Crohn's, Ulcerative Colitis, and chronic constipation.",
    symptoms: ["Irregular bowel patterns", "Alternating diarrhea / constipation", "Abdominal cramps", "Blood in stools"],
    details: "We map out personalized, gut-microbiome and anti-inflammatory strategies that quiet active flare-ups and dramatically enhance your daily quality of life."
  },
  {
    id: "consultation",
    title: "Gastro Consultation",
    iconName: "UserCheck",
    description: "Extremely thorough private second opinions and physical examinations focusing on complete patient clarity.",
    symptoms: ["Chronic stomach discomforts", "Prior inconclusive diagnostics", "Queries on surgical choices", "Routine preventive checks"],
    details: "Sit down with Dr. Deepak Gowda for a meticulous, patient-first session where your lifestyle, medical history, and specific diagnostic data are clearly discussed with zero rush."
  }
];

export const features: FeatureItem[] = [
  {
    id: "feat-1",
    title: "Expert Gastro Care",
    description: "Clinical excellence led by Dr. Deepak Gowda, leveraging MD & DM specialist training to solve complex digestive issues.",
    iconName: "Award"
  },
  {
    id: "feat-2",
    title: "Advanced Diagnostics",
    description: "Equipped with pristine high-definition digital scopes, ensuring incredibly precise detection and early intervention.",
    iconName: "Zap"
  },
  {
    id: "feat-3",
    title: "Compassionate Consultation",
    description: "We explain every symptom and action plan in clear, humble terms, providing a deeply reassuring environment.",
    iconName: "MessageCircle"
  },
  {
    id: "feat-4",
    title: "Minimally Invasive Surgery",
    description: "Elite keyhole techniques with microscopic incisions, minimal post-op discomfort, and quicker return to work.",
    iconName: "Sparkles"
  },
  {
    id: "feat-5",
    title: "Trusted Patient Care",
    description: "Honored with a verified 4.8 Rating from families looking for safe, high-integrity medical counseling.",
    iconName: "Users"
  },
  {
    id: "feat-6",
    title: "Modern Treatment Methods",
    description: "Adherence to globally approved gastro-treatment protocols, emphasizing gut-wellness and long-term vitality.",
    iconName: "Database"
  }
];

export const reviews: Review[] = [
  {
    id: "rev-1",
    name: "Mahanth Gowda",
    rating: 5,
    text: "I am absolutely happy to share my experience with one of the best doctors in town. Dr. Deepak Gowda sir analyzed my stomach bloating issue and prescribed very precise medicine. He is incredibly patient and clear in explanations.",
    date: "2 weeks ago",
    verified: true,
    diseaseTreat: "Severe Gastritis & Bloating"
  },
  {
    id: "rev-2",
    name: "Ravi Kumar S.",
    rating: 5,
    text: "Dr. Deepak sir provided exceptional care during my appendicitis treatment. The laparoscopic laparoscopic appendectomy was entirely pain-free, with minimal scars. I walked out of the clinic feeling very secure and healthy.",
    date: "1 month ago",
    verified: true,
    diseaseTreat: "Laparoscopic Appendectomy"
  },
  {
    id: "rev-3",
    name: "Anusha Gowda",
    rating: 5,
    text: "He analysed my husband's severe liver fatty pain and gave the best treatment without writing unwanted costly tests. His calm approach alone cures half the patient's worry. High-standard private clinic, strongly recommended.",
    date: "1 month ago",
    verified: true,
    diseaseTreat: "Fatty Liver & Jaundice Consultation"
  },
  {
    id: "rev-4",
    name: "Narasimha Prasad",
    rating: 5,
    text: "The clinic atmosphere is very calm, ultra-hygienic, and looks extremely premium like private health luxury. I got my diagnostic endoscopy completed with zero pain. The explanation of the results was highly comforting.",
    date: "3 weeks ago",
    verified: true,
    diseaseTreat: "Diagnostic Upper GI Endoscopy"
  },
  {
    id: "rev-5",
    name: "Priyanka M. N.",
    rating: 5,
    text: "Wonderful experience. He listens very carefully, does not rush, and suggests minimal medication. Exceptional clinical wisdom for general digestive issue resolution. Outstanding hospitality, LGBTQ+ safe and fully inclusive.",
    date: "2 months ago",
    verified: true,
    diseaseTreat: "Chronic Acid Reflux (GERD)"
  }
];

export const galleryItems: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Clinic Exterior View",
    imageUrl: "/src/assets/images/clinic_exterior_1779451540257.png",
    category: "exterior"
  },
  {
    id: "gal-2",
    title: "Consultation & Diagnostics Suite",
    imageUrl: "/src/assets/images/clinic_interior_1779451555899.png",
    category: "consultation"
  },
  {
    id: "gal-3",
    title: "Modern Premium Reception Lobby",
    // We can use a high-quality relevant Unsplash image or Picsum with medical filter
    imageUrl: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1000",
    category: "interior"
  },
  {
    id: "gal-4",
    title: "Advanced Scoping & Medical Endoscopes",
    imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000",
    category: "equipment"
  }
];
