import { advancedWeeks } from './advancedWeeks';

const coreWeeks = [
  {
    week: 1,
    title: "Foundations & The 'Why' of Food Safety",
    goal: "Understand the real-world impact of foodborne illness and the manager's role in prevention.",
    icon: "Shield",
    color: "teal",
    topics: [
      {
        id: "w1-pathogens",
        title: "The Big 6 Pathogens",
        description: "Focusing on Salmonella Typhi, Shigella, and E. coli",
        content: `The "Big 6" pathogens are responsible for most severe foodborne illnesses:\n\n1. **Salmonella Typhi** - Found in ready-to-eat foods, beverages. Prevention: Exclude infected workers.\n\n2. **Shigella spp.** - Spread through fecal-oral route. Prevention: Proper handwashing.\n\n3. **E. coli O157:H7** - Found in undercooked ground beef. Prevention: Cook to 155°F.\n\n4. **Norovirus** - Most common cause of foodborne illness. Prevention: No bare-hand contact with ready-to-eat foods.\n\n5. **Hepatitis A** - Spread through contaminated water/food. Prevention: Exclude infected workers.\n\n6. **Nontyphoidal Salmonella** - Found in poultry, eggs. Prevention: Cook to proper temperatures.`
      },
      {
        id: "w1-highrisk",
        title: "High-Risk Populations",
        description: "Why children, elderly, and immunocompromised are most at risk",
        content: `Highly Susceptible Populations (HSP) include:\n\n• **Children under 5** - Immune systems not fully developed\n• **Elderly (65+)** - Weakened immune response\n• **Pregnant women** - Compromised immunity\n• **Immunocompromised** - Those on chemotherapy, HIV/AIDS patients\n\nFacilities serving these populations (hospitals, nursing homes, daycares) have stricter requirements and should NEVER serve:\n- Raw or undercooked eggs, meat, fish\n- Unpasteurized dairy or juice\n- Raw sprouts`
      },
      {
        id: "w1-manager",
        title: "Managerial Responsibility & Food Safety Culture",
        description: "Building a strong food safety culture and active managerial control",
        content: `As a Food Service Manager, you are responsible for:\n\n**Active Managerial Control (2022 FDA Food Code):**\n• Identify food safety risks and hazards\n• Monitor critical control points (CCPs)\n• Implement corrective actions when problems arise\n• Verify that food safety systems work\n• Document and maintain records\n• Train and retrain staff regularly\n\n**Building Food Safety Culture (9th Edition):**\n• **Management Commitment:** Lead by example - managers set the tone\n• **Employee Engagement:** Empower staff to report issues without fear\n• **Open Communication:** Create channels for food safety discussions\n• **Continuous Improvement:** Regular self-inspections and audits\n• **Resource Allocation:** Provide proper equipment, time, and training\n\n**The Seven HACCP Principles:**\n1. Conduct hazard analysis\n2. Identify critical control points (CCPs)\n3. Establish critical limits\n4. Monitor CCPs\n5. Establish corrective actions\n6. Verify the system works\n7. Keep records and documentation\n\n**The Cost of Failure:**\n• Lawsuits averaging $75,000+ per outbreak\n• Loss of business reputation\n• Potential criminal charges\n• Business closure and permit revocation`
      },
      {
        id: "w1-allergens",
        title: "Food Allergen Awareness",
        description: "NEW: Cross-contact prevention and allergen protocols (9th Edition)",
        content: `**The Big 9 Major Food Allergens (2022 FDA):**\n1. Milk\n2. Eggs\n3. Fish\n4. Shellfish\n5. Tree nuts\n6. Peanuts\n7. Wheat\n8. Soybeans\n9. Sesame (added 2023)\n\n**Cross-Contact Prevention:**\nCross-contact occurs when allergens are transferred from one food to another.\n\n**Prevention Strategies:**\n• Use separate cutting boards for allergen-free prep\n• Wash hands after handling allergens\n• Clean and sanitize surfaces between prep\n• Store allergen-free items separately\n• Use dedicated utensils and equipment when possible\n• Never pick off allergens - remake the dish\n\n**NEW: Written Allergen Notification (9th Edition):**\n• Post clear allergen statements on menus\n• Train staff to answer allergen questions accurately\n• Document allergen information for all menu items\n• When cross-contact occurs, discard food immediately\n• Have procedures for handling allergen emergencies\n\n**Communication is Critical:**\n• Ask customers about allergies upfront\n• Verify ingredients with kitchen staff\n• Alert the chef when preparing allergen-free meals\n• Never minimize allergy concerns`
      }
    ],
    infographic: {
      title: "The Cost of a Sick Customer",
      type: "outbreak-cost"
    },
    quizQuestions: [
      {
        question: "Which pathogen is the most common cause of foodborne illness?",
        options: ["Salmonella Typhi", "Norovirus", "E. coli", "Hepatitis A"],
        correct: 1,
        explanation: "Norovirus causes more foodborne illness than any other pathogen."
      },
      {
        question: "At what temperature must ground beef be cooked to kill E. coli?",
        options: ["145°F", "155°F", "165°F", "135°F"],
        correct: 1,
        explanation: "Ground beef must reach 155°F for 17 seconds to kill E. coli O157:H7."
      },
      {
        question: "Which population is NOT considered highly susceptible?",
        options: ["Children under 5", "Healthy adults ages 20-40", "Pregnant women", "Elderly over 65"],
        correct: 1,
        explanation: "Healthy adults have stronger immune systems and are not considered highly susceptible."
      },
      {
        question: "What is 'Active Managerial Control'?",
        options: ["Hiring more staff", "Proactively preventing food safety hazards", "Increasing food prices", "Reducing portion sizes"],
        correct: 1,
        explanation: "Active Managerial Control means taking proactive steps to prevent foodborne illness."
      },
      {
        question: "Which of the Big 6 pathogens is spread through the fecal-oral route?",
        options: ["E. coli", "Shigella", "Norovirus", "All of the above"],
        correct: 3,
        explanation: "All Big 6 pathogens can be spread through the fecal-oral route, emphasizing the importance of handwashing."
      },
      {
        question: "What are the Seven HACCP Principles used for?",
        options: ["Decorating the kitchen", "Systematic approach to food safety management", "Hiring employees", "Setting menu prices"],
        correct: 1,
        explanation: "HACCP provides a systematic approach to identifying and controlling food safety hazards."
      },
      {
        question: "When allergen cross-contact occurs, what should you do?",
        options: ["Pick off the allergen", "Serve anyway with a warning", "Discard the food and remake it", "Charge the customer less"],
        correct: 2,
        explanation: "When cross-contact occurs, food must be discarded and remade - never pick off allergens."
      }
    ]
  },
  {
    week: 2,
    title: "Personal Hygiene & The Safe Food Handler",
    goal: "Mastering the first line of defense—the staff.",
    icon: "Hand",
    color: "blue",
    topics: [
      {
        id: "w2-handwashing",
        title: "Handwashing Protocols",
        description: "The exact 20-second process and when it must happen",
        content: `**The 20-Second Handwashing Process:**\n\n1. Wet hands with warm running water (at least 100°F)\n2. Apply soap\n3. Scrub hands and arms vigorously for 10-15 seconds\n4. Clean under fingernails and between fingers\n5. Rinse thoroughly under running water\n6. Dry hands with single-use paper towel or air dryer\n\n**When to Wash Hands:**\n• Before starting work\n• After using the restroom\n• After touching raw meat, poultry, fish\n• After touching your face, hair, or body\n• After sneezing, coughing, or using tissue\n• After eating, drinking, or smoking\n• After handling chemicals\n• After taking out garbage\n• After handling money\n• Before putting on gloves`
      },
      {
        id: "w2-health",
        title: "Staff Health Policies",
        description: "When to 'Restrict' vs. 'Exclude' an employee",
        content: `**EXCLUDE from work entirely if employee has:**\n• Jaundice (yellowing of skin/eyes)\n• Vomiting or diarrhea\n• Diagnosed with Big 6 illness\n• Sore throat with fever (if serving HSP)\n\n**RESTRICT from working with food if employee has:**\n• Sore throat with fever (general operations)\n• Infected wound that cannot be covered\n• Persistent sneezing, coughing, runny nose\n\n**Reporting Requirements:**\nEmployees MUST report to management if they:\n• Have any Big 6 illness symptoms\n• Are diagnosed with a foodborne illness\n• Have been exposed to a foodborne illness\n• Have an infected cut or wound`
      },
      {
        id: "w2-grooming",
        title: "Grooming Standards",
        description: "Correct dress codes, hair restraints, and jewelry policies",
        content: `**Hair Restraints:**\n• Hair nets, caps, or other approved hair covers\n• Beard restraints for facial hair\n• Keep hair clean and secured\n\n**Clothing:**\n• Clean uniform or apron\n• No street clothes in food prep areas\n• Closed-toe, non-slip shoes\n• Apron removed before using restroom\n\n**Jewelry Policy:**\n• Remove watches, bracelets, rings (except plain wedding band)\n• No earrings, necklaces in food prep areas\n• Medical alert bracelets may be worn if covered\n\n**Personal Behaviors to Avoid:**\n• Eating or drinking in prep areas\n• Chewing gum or tobacco\n• Touching face, hair, or body\n• Wiping hands on apron`
      }
    ],
    infographic: {
      title: "The 20-Second Scrub",
      type: "handwashing"
    },
    quizQuestions: [
      {
        question: "How long should you scrub your hands when washing?",
        options: ["5 seconds", "10-15 seconds", "30 seconds", "1 minute"],
        correct: 1,
        explanation: "Scrub hands vigorously for at least 10-15 seconds."
      },
      {
        question: "An employee has jaundice. What action should the manager take?",
        options: ["Restrict them to non-food tasks", "Exclude them from work", "Let them work with gloves", "Send them to the doctor after shift"],
        correct: 1,
        explanation: "Jaundice (symptom of Hepatitis A) requires immediate exclusion from work."
      },
      {
        question: "Which jewelry is allowed in a food prep area?",
        options: ["Watch", "Plain wedding band", "Dangling earrings", "Bracelet"],
        correct: 1,
        explanation: "Only a plain wedding band is permitted in food preparation areas."
      },
      {
        question: "What is the minimum water temperature for handwashing?",
        options: ["80°F", "90°F", "100°F", "110°F"],
        correct: 2,
        explanation: "Water should be at least 100°F (38°C) for effective handwashing."
      },
      {
        question: "When should you wash hands BEFORE and AFTER?",
        options: ["Handling raw meat", "Using the restroom", "Taking out garbage", "All of the above"],
        correct: 3,
        explanation: "All these activities require handwashing both before and after."
      }
    ]
  },
  {
    week: 3,
    title: "Flow of Food: Purchasing to Storage",
    goal: "Ensuring safety starts at the back door.",
    icon: "Truck",
    color: "green",
    topics: [
      {
        id: "w3-receiving",
        title: "Receiving Criteria",
        description: "Temperature standards and rejecting damaged goods",
        content: `**Temperature Requirements at Receiving:**\n\n• **Cold TCS Foods:** 41°F (5°C) or lower\n• **Frozen Foods:** Solid, no signs of thawing\n• **Hot TCS Foods:** 135°F (57°C) or higher\n• **Live Shellfish:** Air temp 45°F, internal 50°F\n\n**Reject Deliveries If:**\n• Temperature is in the danger zone (41°F-135°F)\n• Packaging is damaged, torn, or leaking\n• Cans are dented, swollen, or rusted\n• Food has unusual color, texture, or odor\n• Use-by dates have passed\n• Frozen food shows ice crystals (refrozen)\n• Raw meat/poultry color is off\n• Shellfish tags are missing\n\n**Best Practices:**\n• Inspect deliveries immediately\n• Use calibrated thermometers\n• Document temperatures on receiving log\n• Store items promptly after inspection`
      },
      {
        id: "w3-storage",
        title: "Storage Hierarchy",
        description: "Organizing the walk-in cooler to prevent cross-contamination",
        content: `**The Fridge Pyramid (Top to Bottom):**\n\n1. **TOP SHELF:** Ready-to-eat foods (salads, cooked foods, deli items)\n2. **SECOND SHELF:** Seafood (cooking temp: 145°F)\n3. **THIRD SHELF:** Whole cuts of beef/pork (cooking temp: 145°F)\n4. **FOURTH SHELF:** Ground meat (cooking temp: 155°F)\n5. **BOTTOM SHELF:** Poultry (cooking temp: 165°F)\n\n**Why This Order?**\nFoods are stored based on required cooking temperature. Higher cooking temps go lower because if juices drip, the food below will be cooked to a higher temperature anyway.\n\n**Additional Storage Rules:**\n• Keep food 6 inches off the floor\n• Store raw foods below and away from ready-to-eat\n• Never overload refrigerator (blocks airflow)\n• Store food in airtight containers\n• Cover all food items`
      },
      {
        id: "w3-labeling",
        title: "Labeling & Dating",
        description: "The 7-day rule for prepared TCS foods and container refilling",
        content: `**The 7-Day Rule:**\nReady-to-eat TCS food prepared in-house can be stored for a maximum of 7 days at 41°F or lower.\n\nDay 1 = Day it was prepared\n\n**Label Must Include:**\n• Name of the food\n• Date prepared (or received if supplier)\n• Use-by date\n• Special storage instructions if applicable\n• Allergen information (if applicable)\n\n**FIFO - First In, First Out:**\n• Older products in front, newer in back\n• Use oldest inventory first\n• Check dates during receiving and rotation\n• Reduces food waste and ensures freshness\n\n**NEW: Refilling Returnable Containers (9th Edition):**\n• Only refill containers designed for reuse\n• Beverages in personal containers: customer must handle, not staff\n• Single-use containers (takeout boxes) cannot be refilled\n• Sanitize returnable containers between uses\n• Document refilling procedures\n\n**Shellfish Tags:**\n• Keep 90 days from last sale date\n• Must include harvest location, date, dealer info\n• Critical for tracing outbreaks`
      }
    ],
    infographic: {
      title: "The Fridge Pyramid",
      type: "fridge-pyramid"
    },
    quizQuestions: [
      {
        question: "At what temperature must cold TCS food be received?",
        options: ["51°F or lower", "41°F or lower", "45°F or lower", "35°F or lower"],
        correct: 1,
        explanation: "Cold TCS food must be received at 41°F (5°C) or lower."
      },
      {
        question: "Where should raw poultry be stored in the refrigerator?",
        options: ["Top shelf", "Middle shelf", "Bottom shelf", "Anywhere if covered"],
        correct: 2,
        explanation: "Raw poultry goes on the bottom shelf because it requires the highest cooking temperature (165°F)."
      },
      {
        question: "How long can ready-to-eat TCS food be stored at 41°F?",
        options: ["3 days", "5 days", "7 days", "10 days"],
        correct: 2,
        explanation: "The 7-day rule: ready-to-eat TCS food can be stored for a maximum of 7 days at 41°F."
      },
      {
        question: "Which is a valid reason to reject a delivery?",
        options: ["Dented cans", "Food at 45°F", "Frozen food with ice crystals", "All of the above"],
        correct: 3,
        explanation: "All of these are valid reasons to reject a delivery."
      },
      {
        question: "What does FIFO stand for?",
        options: ["First In, Fast Out", "First In, First Out", "Food In, Food Out", "Fresh In, Fresh Out"],
        correct: 1,
        explanation: "FIFO means First In, First Out - use older products before newer ones."
      }
    ]
  },
  {
    week: 4,
    title: "Flow of Food: Preparation to Service",
    goal: "Navigating the 'Danger Zone'.",
    icon: "Flame",
    color: "orange",
    topics: [
      {
        id: "w4-cooking",
        title: "Cooking Temperatures",
        description: "Memorizing critical limits for different proteins",
        content: `**Critical Cooking Temperatures:**\n\n**165°F (74°C) for 1 second:**\n• Poultry (chicken, turkey, duck)\n• Stuffing and stuffed foods\n• Reheated leftovers\n• Casseroles\n\n**155°F (68°C) for 17 seconds:**\n• Ground meat (beef, pork, lamb)\n• Injected/mechanically tenderized meat\n• Ground seafood\n• Ratites (ostrich, emu)\n\n**145°F (63°C) for 15 seconds:**\n• Whole cuts of beef, pork, lamb, veal\n• Seafood (fish, shellfish)\n• Steaks/chops\n• Eggs served immediately\n\n**145°F (63°C) for 4 minutes:**\n• Roasts (beef, pork, lamb)\n\n**135°F (57°C):**\n• Fruits and vegetables for hot holding\n• Ready-to-eat foods from packages being hot held`
      },
      {
        id: "w4-cooling",
        title: "Cooling & Reheating",
        description: "The two-stage cooling process",
        content: `**Two-Stage Cooling Process:**\n\n**Stage 1:** Cool from 135°F to 70°F within 2 hours\n**Stage 2:** Cool from 70°F to 41°F within 4 additional hours\n\n**Total time: 6 hours maximum**\n\n**Cooling Methods:**\n• Ice water bath (stir frequently)\n• Ice paddle or cooling wands\n• Blast chiller or tumble chiller\n• Divide into smaller portions\n• Use shallow containers (no more than 4 inches deep)\n\n**Reheating Requirements:**\nFood must be reheated to **165°F within 2 hours**\n\n**Important:**\n• Only reheat once\n• Use rapid heating methods (stove, oven, microwave)\n• Steam tables are NOT for reheating (only holding)\n• Discard food not properly cooled or reheated`
      },
      {
        id: "w4-service",
        title: "Service & Holding Standards",
        description: "NEW: Updated holding requirements without temperature control (9th Edition)",
        content: `**Hot Holding:**\n• Maintain food at **135°F (57°C) or higher**\n• Check temperatures every 2 hours\n• Never use holding equipment to reheat food\n• Cover food to retain heat and prevent contamination\n\n**Cold Holding:**\n• Maintain food at **41°F (5°C) or lower**\n• Keep food covered\n• Use ice baths properly (ice level with food level)\n\n**NEW: Updated Time as a Control (2022 FDA Code):**\n\n**Option 1 - Cold Food Without Temperature Control:**\n• Start at 41°F or lower\n• Hold up to 6 hours\n• Label with discard time (not exceed 6 hours)\n• Discard if reaches 70°F before 6 hours\n• Must have written procedures\n\n**Option 2 - Hot Food Without Temperature Control:**\n• Start at 135°F or higher\n• Hold up to 4 hours\n• Mark with discard time\n• Discard after 4 hours (no exceptions)\n• Document procedures\n\n**IMPORTANT:** Food held without temperature control cannot be returned to temperature control and re-served.\n\n**Self-Service/Buffet Rules:**\n• Use sneeze guards (prevent contamination)\n• Provide serving utensils for each item\n• Never refill containers - use new ones\n• Monitor temperatures continuously\n• Post allergen information clearly\n• Customers must use clean plates for return trips`
      }
    ],
    infographic: {
      title: "The Temperature Roadmap",
      type: "temperature-danger-zone"
    },
    quizQuestions: [
      {
        question: "What is the minimum internal temperature for cooking poultry?",
        options: ["145°F", "155°F", "165°F", "175°F"],
        correct: 2,
        explanation: "Poultry must reach 165°F for at least 1 second."
      },
      {
        question: "In two-stage cooling, how quickly must food go from 135°F to 70°F?",
        options: ["1 hour", "2 hours", "4 hours", "6 hours"],
        correct: 1,
        explanation: "Stage 1 requires cooling from 135°F to 70°F within 2 hours."
      },
      {
        question: "Hot food must be held at what minimum temperature?",
        options: ["125°F", "135°F", "145°F", "155°F"],
        correct: 1,
        explanation: "Hot foods must be held at 135°F or higher."
      },
      {
        question: "To what temperature must food be reheated, and in how much time?",
        options: ["145°F in 1 hour", "155°F in 2 hours", "165°F in 2 hours", "165°F in 4 hours"],
        correct: 2,
        explanation: "Food must be reheated to 165°F within 2 hours."
      },
      {
        question: "What is the 'Danger Zone' temperature range?",
        options: ["32°F - 100°F", "41°F - 135°F", "50°F - 150°F", "40°F - 140°F"],
        correct: 1,
        explanation: "The Danger Zone is 41°F to 135°F where bacteria grow most rapidly."
      }
    ]
  },
  {
    week: 5,
    title: "Operations, Sanitation, & Pest Management",
    goal: "Managing the physical environment.",
    icon: "SprayCan",
    color: "purple",
    topics: [
      {
        id: "w5-cleaning",
        title: "Cleaning, Sanitizing & Chemical Safety",
        description: "NEW: Disinfectant use, SDS requirements & vomit/diarrhea protocols (9th Edition)",
        content: `**Cleaning vs. Sanitizing vs. Disinfecting:**\n• **Cleaning:** Removes food and dirt from a surface\n• **Sanitizing:** Reduces pathogens to safe levels (food contact surfaces)\n• **Disinfecting (NEW 9th Edition):** Kills more pathogens (non-food surfaces like floors, restrooms)\n\n**5-Step Warewashing Process (3-Compartment Sink):**\n\n1. **SCRAPE** - Remove food debris\n2. **WASH** - Use warm water (110°F) with detergent\n3. **RINSE** - Clean, warm water to remove detergent\n4. **SANITIZE** - Chemical sanitizer OR hot water (171°F for 30 seconds)\n5. **AIR DRY** - Never use towels to dry\n\n**Chemical Sanitizer Concentrations:**\n• **Chlorine:** 50-100 ppm, water temp at least 75°F, 7 sec contact\n• **Quat (QUAT):** 200-400 ppm, water temp at least 75°F, 30 sec contact\n• **Iodine:** 12.5-25 ppm, water temp at least 68°F, 30 sec contact\n\n**Test Strips Required:**\nUse test strips to verify sanitizer concentration every use.\n\n**NEW: Chemical Safety Requirements (9th Edition):**\n\n**Safety Data Sheets (SDS):**\n• Must be accessible to all employees\n• Keep SDS for every chemical on-site\n• Train staff on chemical hazards\n• Review SDS during orientation\n\n**Chemical Storage:**\n• Store away from food and prep areas\n• Keep in original containers with labels\n• Never mix chemicals unless directed\n• Ensure proper ventilation\n\n**NEW: Disinfectant Use (9th Edition):**\n• Use EPA-registered disinfectants\n• Follow label instructions for dilution\n• Apply to high-touch surfaces (door handles, light switches)\n• Allow proper contact time (usually 5-10 minutes)\n• Do not use on food contact surfaces (use sanitizers instead)

**NEW: Managing Vomit & Diarrhea Incidents (9th Edition):**\n\n**Immediate Response:**\n• Evacuate the area immediately\n• Block off contaminated area with barriers\n• Do NOT attempt to clean without proper PPE\n• Notify manager immediately

**Cleaning Protocol:**\n• Wear disposable gloves and protective equipment\n• Remove visible matter with disposable towels\n• Clean the area with detergent and water\n• Disinfect with EPA-registered disinfectant (5,000 ppm chlorine solution)\n• Allow proper contact time (10+ minutes)\n• Dispose of all cleaning materials properly\n• Wash hands thoroughly after removal of PPE

**Food Safety Impact:**\n• Discard any exposed food within 25 feet\n• Clean and sanitize all surfaces in the area\n• Document the incident (date, time, location, response)`
      },
      {
        id: "w5-pest",
        title: "Pest Control",
        description: "NEW: Updated IPM protocols and animal regulations (9th Edition)",
        content: `**Integrated Pest Management (IPM) - Updated 9th Edition:**\n\n**1. DENY ACCESS:**\n• Seal cracks and holes in walls/floors\n• Keep doors closed; use air curtains\n• Screen windows and vents\n• Repair gaps around pipes\n\n**2. DENY FOOD:**\n• Store food properly in sealed containers\n• Clean up spills immediately\n• Empty garbage regularly\n• Keep dumpsters clean and closed\n\n**3. DENY SHELTER:**\n• Eliminate clutter\n• Store items off floor, away from walls\n• Fix plumbing leaks\n• Remove cardboard (pest habitat)\n\n**Working with a PCO (Pest Control Operator):**\n• Use licensed professionals only\n• Keep records of all treatments\n• Only PCO should apply pesticides\n• Never store pesticides near food areas

**NEW: Animals on Premises (9th Edition):**\n\n**Prohibited Animals:**\n• Live animals are generally prohibited in food establishments\n• No pets, emotional support animals in prep/storage areas

**Permitted Animals:**\n• **Service animals:** Guide dogs, signal animals (allowed in dining areas only, not in kitchen)\n• **Patrol dogs:** Security dogs (only when facility closed to public)\n• **Shellfish/Crustacea:** In display tanks if properly maintained\n• **Fish in aquariums:** For ambiance only, if maintained properly

**Requirements for Service Animals:**\n• Must be under handler's control at all times\n• Not allowed in food prep, storage, or warewashing areas\n• Staff cannot ask for documentation but can ask: "Is this a service animal?" and "What task is it trained to perform?"
• If animal is disruptive, handler may be asked to remove it`
      },
      {
        id: "w5-facility",
        title: "Facility, Equipment & Regulatory Compliance",
        description: "NEW: Plan reviews, permits, equipment standards & employee training (9th Edition)",
        content: `**NEW: Plan Review & Permits (9th Edition):**\n• Submit construction/remodeling plans to health department\n• Obtain valid operating permit before opening\n• Permit must be posted in public view\n• Renewal required per local regulations\n• Major equipment changes require plan review\n\n**Equipment Standards & Replacement:**\n• Use only commercial-grade, NSF-certified equipment\n• Replace equipment when: damaged, cannot be cleaned/sanitized, or obsolete\n• Maintain equipment per manufacturer specifications\n• Keep maintenance logs\n• Thermometers required in all coolers/freezers\n\n**Plumbing - Backflow Prevention:**\nBackflow occurs when contaminated water flows backward into clean water supply.\n\n**Prevention Methods:**\n• **Air Gap:** Physical space between water supply and potential contamination (most effective)\n• **Vacuum Breaker:** Prevents back-siphonage\n\n**Lighting Requirements:**\n• **50 foot-candles:** Food prep areas\n• **20 foot-candles:** Work areas, equipment storage\n• **10 foot-candles:** Walk-in coolers, dry storage\n• Shatterproof bulbs or protective covers required\n\n**Other Requirements:**\n• Ventilation to remove heat, smoke, odors\n• Proper grease trap maintenance\n• Sewage and wastewater properly disposed\n• Handwashing sinks in all prep areas

**NEW: Employee Training Requirements (9th Edition - Enhanced Focus):**\n\n**Initial Training:**\n• All food handlers must receive training before working with food\n• Topics: Personal hygiene, cross-contamination, time/temperature control\n• Document training completion and date

**Ongoing Training:**\n• Refresher training at least annually\n• Additional training when introducing new procedures, equipment, or menu items\n• Training after food safety violations or incidents

**Training Documentation:**\n• Keep records of all training sessions\n• Include: Date, topics covered, trainer name, employee signatures\n• Make records available to health inspectors

**Effective Training Methods:**\n• Hands-on demonstrations (show proper handwashing, knife skills)\n• Scenario-based learning (What would you do if...?)\n• Job shadowing with experienced employees\n• Regular competency assessments
• Multilingual materials when needed`
      },
      {
        id: "w5-inspections",
        title: "Self-Inspections & Regulatory Preparedness",
        description: "NEW: Conducting effective self-inspections (9th Edition)",
        content: `**Why Self-Inspections Matter:**\n• Catch problems before health inspectors do\n• Demonstrate active managerial control\n• Reduce violations and potential closures\n• Build food safety culture\n\n**Self-Inspection Frequency:**\n• Weekly: Quick walkthrough (30 minutes)\n• Monthly: Comprehensive audit (2-3 hours)\n• Before official inspections\n• After employee turnover or incidents\n\n**What to Inspect:**\n\n**1. Temperature Control:**\n• Cooler/freezer temps within range\n• Food stored at proper temperatures\n• Calibrated thermometers available\n\n**2. Personal Hygiene:**\n• Staff wearing proper attire\n• Handwashing compliance\n• No bare-hand contact with RTE foods\n\n**3. Cross-Contamination Prevention:**\n• Proper food storage order\n• Clean and sanitized surfaces\n• Separate equipment for allergens\n\n**4. Cleaning & Sanitizing:**\n• 3-compartment sink setup correct\n• Test strips available and used\n• Chemical concentrations correct\n\n**5. Pest Control:**\n• No signs of pests\n• PCO records up to date\n• Pest exclusion measures in place\n\n**Preparing for Health Inspections:**\n• Keep all records accessible (temps, training, maintenance)\n• Designate a staff member to accompany inspector\n• Address violations immediately\n• Request clarification if needed\n• Follow up on inspection report promptly\n\n**Food Defense (NEW emphasis 9th Edition):**\n• Restrict access to food prep areas\n• Monitor deliveries and visitors\n• Secure chemicals and cleaners\n• Report suspicious activity\n• Have emergency contact numbers posted`
      }
    ],
    infographic: {
      title: "Sink Success",
      type: "sink-steps"
    },
    quizQuestions: [
      {
        question: "What is the correct order for manual warewashing?",
        options: ["Wash, Scrape, Rinse, Sanitize, Dry", "Scrape, Wash, Rinse, Sanitize, Air Dry", "Rinse, Wash, Sanitize, Scrape, Dry", "Sanitize, Wash, Rinse, Scrape, Dry"],
        correct: 1,
        explanation: "The correct order is: Scrape, Wash, Rinse, Sanitize, Air Dry."
      },
      {
        question: "What is the minimum hot water temperature for sanitizing in a 3-compartment sink?",
        options: ["145°F", "155°F", "165°F", "171°F"],
        correct: 3,
        explanation: "Hot water sanitizing requires water at 171°F for at least 30 seconds."
      },
      {
        question: "Who should apply pesticides in a food establishment?",
        options: ["Any trained employee", "The manager", "A licensed PCO", "Anyone with the product"],
        correct: 2,
        explanation: "Only a licensed Pest Control Operator (PCO) should apply pesticides."
      },
      {
        question: "What is an air gap used for?",
        options: ["Ventilation", "Preventing backflow", "Cooling food", "Pest control"],
        correct: 1,
        explanation: "An air gap prevents backflow of contaminated water into the clean water supply."
      },
      {
        question: "How many foot-candles of light are required in food prep areas?",
        options: ["10", "20", "50", "100"],
        correct: 2,
        explanation: "Food prep areas require 50 foot-candles of light."
      },
      {
        question: "What is required for all chemicals used in a food establishment?",
        options: ["Nothing special", "Safety Data Sheets (SDS) accessible to employees", "A lock and key", "Manager approval only"],
        correct: 1,
        explanation: "Safety Data Sheets (SDS) must be accessible to all employees for every chemical on-site."
      },
      {
        question: "How often should self-inspections be conducted?",
        options: ["Never", "Only when inspector arrives", "Weekly quick checks, monthly comprehensive", "Once a year"],
        correct: 2,
        explanation: "Effective food safety programs include weekly quick inspections and monthly comprehensive audits."
      },
      {
        question: "What must be obtained before opening a new food establishment?",
        options: ["Just start cooking", "A valid operating permit", "Customer reviews", "A loan"],
        correct: 1,
        explanation: "A valid operating permit must be obtained and posted before opening a food establishment."
      }
    ]
  }
];

export const curriculumData = [...coreWeeks, ...advancedWeeks];

export const flashcards = {
  pathogens: [
    { id: "p1", front: "Salmonella Typhi", back: "Found in ready-to-eat foods and beverages. Prevention: Exclude infected workers." },
    { id: "p2", front: "Shigella spp.", back: "Spread through fecal-oral route. Found in foods contaminated by infected handler. Prevention: Proper handwashing." },
    { id: "p3", front: "E. coli O157:H7", back: "Found in undercooked ground beef. Prevention: Cook to 155°F." },
    { id: "p4", front: "Norovirus", back: "Most common cause of foodborne illness. Prevention: No bare-hand contact with ready-to-eat foods." },
    { id: "p5", front: "Hepatitis A", back: "Spread through contaminated water/food. Symptom: Jaundice. Prevention: Exclude infected workers." },
    { id: "p6", front: "Nontyphoidal Salmonella", back: "Found in poultry, eggs, meat, dairy. Prevention: Cook to proper temperatures." }
  ],
  temperatures: [
    { id: "t1", front: "Poultry cooking temp", back: "165°F (74°C) for 1 second" },
    { id: "t2", front: "Ground meat cooking temp", back: "155°F (68°C) for 17 seconds" },
    { id: "t3", front: "Whole cuts of meat cooking temp", back: "145°F (63°C) for 15 seconds" },
    { id: "t4", front: "Cold TCS food receiving temp", back: "41°F (5°C) or lower" },
    { id: "t5", front: "Hot holding minimum temp", back: "135°F (57°C) or higher" },
    { id: "t6", front: "Danger Zone", back: "41°F - 135°F (5°C - 57°C)" },
    { id: "t7", front: "Reheating temperature", back: "165°F within 2 hours" },
    { id: "t8", front: "Hot water sanitizing temp", back: "171°F for 30 seconds" },
    { id: "t9", front: "Cooling Stage 1", back: "135°F to 70°F in 2 hours" },
    { id: "t10", front: "Cooling Stage 2", back: "70°F to 41°F in 4 hours" }
  ],
  procedures: [
    { id: "pr1", front: "Handwashing duration", back: "Scrub for 10-15 seconds with soap, total process about 20 seconds" },
    { id: "pr2", front: "FIFO", back: "First In, First Out - Use oldest products first" },
    { id: "pr3", front: "7-Day Rule", back: "Ready-to-eat TCS food stored at 41°F can be kept for 7 days max" },
    { id: "pr4", front: "Two-Stage Cooling", back: "Stage 1: 135°F to 70°F in 2 hrs. Stage 2: 70°F to 41°F in 4 hrs." },
    { id: "pr5", front: "3-Compartment Sink Steps", back: "Scrape, Wash, Rinse, Sanitize, Air Dry" },
    { id: "pr6", front: "Shellfish tag retention", back: "Keep tags for 90 days from last sale date" }
  ],
  definitions: [
    { id: "d1", front: "TCS Food", back: "Time/Temperature Control for Safety food - requires time and temp control to prevent bacterial growth" },
    { id: "d2", front: "Cross-Contamination", back: "Transfer of harmful organisms from one food/surface to another" },
    { id: "d3", front: "Cross-Contact (NEW)", back: "Transfer of allergens from one food to another - different from cross-contamination" },
    { id: "d4", front: "HSP", back: "Highly Susceptible Populations - elderly, children, pregnant, immunocompromised" },
    { id: "d5", front: "Active Managerial Control", back: "Proactive approach to identifying and preventing food safety hazards using HACCP principles" },
    { id: "d6", front: "Food Safety Culture (NEW)", back: "Shared values, beliefs, and norms that affect mindset and behavior toward food safety" },
    { id: "d7", front: "HACCP", back: "Hazard Analysis Critical Control Point - systematic approach to food safety" },
    { id: "d8", front: "PCO", back: "Pest Control Operator - licensed professional who handles pest management" },
    { id: "d9", front: "Air Gap", back: "Physical space between water supply and potential contamination source - prevents backflow" },
    { id: "d10", front: "SDS (NEW)", back: "Safety Data Sheets - documents with chemical hazard information, must be accessible to employees" },
    { id: "d11", front: "Exclude", back: "Remove employee from work entirely (for jaundice, vomiting, diarrhea, Big 6 diagnosis)" },
    { id: "d12", front: "Restrict", back: "Limit employee from working with food (for sore throat with fever, infected wounds)" },
    { id: "d13", front: "Big 9 Allergens (NEW)", back: "Milk, Eggs, Fish, Shellfish, Tree nuts, Peanuts, Wheat, Soy, Sesame" },
    { id: "d14", front: "Plan Review (NEW)", back: "Required submission of construction/remodeling plans to health department before work begins" }
  ]
};