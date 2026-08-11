// Weeks 6-10: Advanced ServSafe Manager curriculum
// Builds on the Weeks 1-5 foundations with HACCP, crisis response,
// regulatory compliance, leadership, and final certification review.

export const advancedWeeks = [
  {
    week: 6,
    title: "HACCP & Active Managerial Control",
    goal: "Build and run a documented food safety management system.",
    icon: "ClipboardCheck",
    color: "teal",
    topics: [
      {
        id: "w6-haccp-principles",
        title: "The Seven HACCP Principles",
        description: "Building a hazard analysis system from the ground up",
        content: `**HACCP = Hazard Analysis Critical Control Point**\n\nA HACCP plan is a written, science-based system that identifies where food safety hazards can occur and how you will control them.\n\n**The Seven Principles in Order:**\n\n**1. Conduct a Hazard Analysis**\nIdentify biological, chemical, and physical hazards at each step of the flow of food (purchasing → receiving → storage → prep → cooking → holding → cooling → reheating → service).\n\n**2. Determine Critical Control Points (CCPs)**\nA CCP is the LAST step where you can prevent, eliminate, or reduce a hazard to a safe level. Cooking is almost always a CCP because it is the last chance to kill pathogens.\n\n**3. Establish Critical Limits**\nA measurable boundary that must be met. Example: "Chicken must reach 165°F for 1 second."\n\n**4. Establish Monitoring Procedures**\nWho checks, what they check, how often, and with what tool. Example: "Line cook probes every batch of chicken with a calibrated thermometer."\n\n**5. Identify Corrective Actions**\nWhat happens when a critical limit is NOT met. Example: "Continue cooking until 165°F is reached; discard if the food has been in the danger zone over 4 hours."\n\n**6. Verify That the System Works**\nManagers review logs, calibrate thermometers, and observe staff. Verification proves the plan is actually being followed.\n\n**7. Establish Record-Keeping Procedures**\nTemperature logs, corrective action reports, receiving logs, training records. If it isn't documented, an inspector treats it as if it never happened.\n\n**When a HACCP Plan Is REQUIRED:**\n• Smoking food as a method of preservation\n• Curing food\n• Using additives (like vinegar) to preserve food or alter it so it's no longer TCS\n• Custom-processing animals\n• Packaging food with Reduced Oxygen Packaging (ROP/sous vide/vacuum packing)\n• Offering live shellfish from a display tank\n• Sprouting seeds or beans`
      },
      {
        id: "w6-ccp-limits",
        title: "Critical Control Points & Critical Limits",
        description: "Identifying the exact steps where safety is won or lost",
        content: `**Finding the CCP:**\nAsk: "Is this the LAST point where I can control this hazard?" If yes, it's a CCP.\n\n**Common CCPs and Their Critical Limits:**\n\n| Process Step | Critical Limit |\n|---|---|\n| Cooking poultry | 165°F for 1 second |\n| Cooking ground meat | 155°F for 17 seconds |\n| Cooking whole cuts/seafood | 145°F for 15 seconds |\n| Cooling | 135°F→70°F in 2 hrs, 70°F→41°F in 4 more |\n| Hot holding | 135°F or higher |\n| Cold holding | 41°F or lower |\n| Reheating | 165°F within 2 hours |\n| Hot water sanitizing | 171°F for 30 seconds |\n\n**Three Approaches to Food Safety Management:**\n\n**1. Process Approach (most common)**\nGroup menu items by how many times they pass through the danger zone:\n• **No-Cook:** Food never cooked (salads, deli sandwiches). Control = cold holding + no bare-hand contact.\n• **Same-Day:** Cooked and served immediately (grilled chicken to order). Control = cooking temp.\n• **Complex:** Cooked, cooled, reheated, served (soups, chili, stews). Control = cooking, cooling, reheating, holding. Highest risk.\n\n**2. Active Managerial Control**\nThe manager proactively designs systems, trains staff, monitors compliance, and corrects problems BEFORE an inspector or customer finds them.\n\n**3. Traditional/Reactive**\nWaiting for the health inspector to find issues. This is the failing approach.\n\n**Corrective Action Examples:**\n• Cooler reading 48°F → move product to a working unit, check the last log entry, evaluate whether food exceeded 4 hours in the danger zone\n• Sanitizer testing at 20 ppm chlorine → remake the solution, retest, rewash affected items\n• Chicken pulled at 158°F → continue cooking; do not serve`
      },
      {
        id: "w6-documentation",
        title: "Record-Keeping & Documentation Systems",
        description: "The logs that prove your system works",
        content: `**Required and Recommended Logs:**\n\n**Temperature Logs**\n• Cooler/freezer temps: at least twice per shift\n• Cooking temps: every batch of TCS food\n• Hot/cold holding: every 2 hours (4-hour maximum by code, but 2 hours gives you time to correct)\n• Cooling logs: record the 2-hour and 6-hour checkpoints\n\n**Receiving Logs**\n• Date, time, supplier, item, temperature, accept/reject decision\n• Reason for any rejection\n\n**Cleaning & Sanitizing Logs**\n• Sanitizer concentration test results\n• Master cleaning schedule sign-offs\n• Dish machine temperature/chemical checks\n\n**Employee Health & Training Records**\n• Signed employee health reporting agreements\n• Training dates, topics, and signatures\n• Illness/exclusion documentation\n\n**Shellfish Tags:** 90 days from the last date served.\n\n**Retention Guidelines:**\n• Temperature and cooling logs: minimum 6 months (check local code)\n• Training records: duration of employment + 1 year\n• Pest control service reports: 2 years\n• Shellfish tags: 90 days\n\n**Making Logs Actually Work:**\n• Keep logs at the point of use — a cooler log belongs on the cooler door\n• Pre-print the critical limit on the form so staff know the target\n• Require initials, not checkmarks — accountability matters\n• Managers must review and initial logs daily\n• Never "pencil-whip" (fill in fake numbers) — this is fraud and destroys your legal defense in an outbreak\n\n**Why Documentation Protects You:**\nIn a foodborne illness lawsuit, complete records are your strongest evidence that you exercised active managerial control. Missing records are treated as an admission of negligence.`
      }
    ],
    infographic: {
      title: "The Temperature Roadmap",
      type: "temperature-danger-zone"
    },
    quizQuestions: [
      {
        question: "What does the 'CCP' in HACCP stand for?",
        options: ["Chemical Control Process", "Critical Control Point", "Cooking Compliance Procedure", "Certified Cleaning Protocol"],
        correct: 1,
        explanation: "A Critical Control Point is the last step where a hazard can be prevented, eliminated, or reduced to a safe level."
      },
      {
        question: "Which HACCP principle comes FIRST?",
        options: ["Establish critical limits", "Conduct a hazard analysis", "Keep records", "Monitor CCPs"],
        correct: 1,
        explanation: "Principle 1 is conducting a hazard analysis — you must identify hazards before you can control them."
      },
      {
        question: "Which process has the HIGHEST risk in the process approach?",
        options: ["No-cook", "Same-day service", "Complex food preparation", "All are equal"],
        correct: 2,
        explanation: "Complex preparation passes through the danger zone multiple times (cook, cool, reheat, hold), creating the most opportunities for pathogen growth."
      },
      {
        question: "Which operation REQUIRES an approved HACCP plan?",
        options: ["Grilling steaks to order", "Using Reduced Oxygen Packaging (ROP)", "Serving pre-made salads", "Making coffee"],
        correct: 1,
        explanation: "ROP, smoking for preservation, curing, sprouting seeds, and live shellfish tanks all require a variance and HACCP plan."
      },
      {
        question: "A cook records 158°F for a chicken breast. What is the correct corrective action?",
        options: ["Serve it - close enough", "Continue cooking until it reaches 165°F", "Cool it and reheat later", "Log it and serve"],
        correct: 1,
        explanation: "The critical limit for poultry is 165°F. The corrective action is to continue cooking until the limit is met."
      },
      {
        question: "How long must shellfish tags be kept?",
        options: ["7 days", "30 days", "90 days from last date served", "1 year"],
        correct: 2,
        explanation: "Shellfish tags must be retained for 90 days from the last date the shellfish was served, for outbreak traceback."
      }
    ]
  },
  {
    week: 7,
    title: "Food Defense, Crisis Management & Outbreak Response",
    goal: "Respond correctly when something goes wrong — and prevent intentional contamination.",
    icon: "ShieldAlert",
    color: "orange",
    topics: [
      {
        id: "w7-outbreak",
        title: "Responding to a Foodborne Illness Outbreak",
        description: "The exact steps to take when customers report illness",
        content: `**What Defines an Outbreak:**\nTwo or more people experience the same illness after eating the same food. Confirmation requires a laboratory analysis by the health department.\n\n**Step-by-Step Response:**\n\n**1. Gather Information**\n• Take the complaint seriously and stay calm\n• Record: name, contact info, date/time of the meal, foods eaten, symptoms, onset time, whether they saw a doctor\n• Never admit fault or guess at a cause\n\n**2. Notify Management & Ownership Immediately**\nEscalate to the person authorized to speak for the operation.\n\n**3. Segregate the Suspect Product**\n• Pull the suspect food from service immediately\n• Label it clearly: "DO NOT USE — DO NOT DISCARD"\n• Store it separately at proper temperature — the health department may need it for testing\n\n**4. Contact the Regulatory Authority**\nCooperate fully. Provide logs, invoices, staff schedules, and shellfish tags.\n\n**5. Identify Staff Who Handled the Food**\nInterview them about health status and procedures. Exclude anyone symptomatic.\n\n**6. Cooperate With the Investigation**\nThe health department will interview, inspect, and possibly test food and staff.\n\n**7. Review Procedures and Retrain**\nFind the failure point in your system and fix it. Document the corrective actions.\n\n**Common Onset Times (helps identify the pathogen):**\n• **30 min – 6 hrs:** Staphylococcus aureus, Bacillus cereus (toxin — usually poor handling/temperature abuse)\n• **12 – 48 hrs:** Norovirus, Salmonella\n• **1 – 3 days:** Shigella, E. coli\n• **2 – 6 weeks:** Hepatitis A\n\n**What NOT to Do:**\n• Do not discard the suspect food\n• Do not admit liability or offer settlements\n• Do not talk to the media without authorization\n• Do not retaliate against the employee who reported it`
      },
      {
        id: "w7-crisis",
        title: "Imminent Health Hazards & Emergency Closure",
        description: "Water outages, power loss, fires, floods, and sewage backups",
        content: `**An Imminent Health Hazard requires you to STOP service immediately and notify the regulatory authority.**\n\n**Water Service Interruption:**\n• Stop all food prep that requires water\n• You cannot operate without potable running water and handwashing capability\n• Notify the health department; you may need approval to reopen\n• A **boil-water advisory** means: use bottled/boiled water only, shut down drink machines and ice machines, discard ice made during the advisory\n\n**Power Outage:**\n• Keep cooler and freezer doors CLOSED — a full freezer holds temperature roughly 48 hours, a cooler about 4 hours\n• Record the time the power failed\n• Move product to a refrigerated truck if the outage extends\n• **The 4-hour rule:** TCS food above 41°F for more than 4 cumulative hours must be discarded\n• When in doubt, throw it out — never taste to check\n\n**Sewage Backup:**\n• Immediate closure of the affected area\n• Discard all exposed food and single-use items\n• Clean, sanitize, and disinfect before reopening\n• Regulatory approval required to resume\n\n**Fire or Flood:**\n• Discard food exposed to smoke, chemicals, or floodwater — smoke residue and floodwater contamination cannot be washed off\n• Discard damaged packaging and any container that cannot be effectively cleaned\n• Have the facility inspected before reopening\n\n**Reopening Requirements:**\n1. Correct the hazard\n2. Clean, sanitize, and disinfect affected areas\n3. Discard all affected food\n4. Obtain approval from the regulatory authority\n5. Document everything — cause, response, discards, and approval\n\n**Build a Crisis Plan BEFORE You Need It:**\n• Emergency contact list posted (health dept, utility, owner, insurance)\n• Backup supplier and refrigerated storage contacts\n• Flashlights, backup thermometers, and log sheets on hand\n• A designated spokesperson for media/customers`
      },
      {
        id: "w7-food-defense",
        title: "Food Defense & Intentional Contamination",
        description: "Protecting food from deliberate tampering using the FDA A.L.E.R.T. system",
        content: `**Food Defense** protects food from INTENTIONAL contamination — by disgruntled employees, vandals, activists, or terrorists. This is different from food safety, which addresses unintentional hazards.\n\n**The FDA A.L.E.R.T. Tool:**\n\n**A — ASSURE**\nMake sure products received are from safe, approved sources. Verify deliveries against purchase orders. Inspect for signs of tampering.\n\n**L — LOOK**\nMonitor the security of products and ingredients. Keep storage areas locked or supervised. Watch for anything out of place.\n\n**E — EMPLOYEES**\nKnow who is in your facility. Verify identity and background. Restrict employee access to areas required for their job. Watch for behavior changes in disgruntled staff.\n\n**R — REPORTS**\nKeep records: receiving logs, security audits, visitor logs, and food defense self-inspections.\n\n**T — THREAT**\nIdentify what to do and who to contact if a threat occurs. Hold suspect product, do not discard it, and call the authorities.\n\n**Practical Security Measures:**\n• Lock all exterior doors and storage sheds\n• Restrict access to prep areas — no unauthorized visitors\n• Secure chemicals in a locked area away from food\n• Supervise all deliveries; never let a driver into storage unattended\n• Install lighting and cameras at receiving areas\n• Require employees to store personal items in designated lockers, not in prep areas\n\n**Responding to a Tampering Threat:**\n1. Hold the suspect product and isolate it\n2. Do NOT discard it — it's evidence\n3. Notify management and law enforcement\n4. Notify the regulatory authority\n5. Preserve records and surveillance footage\n\n**Recall Procedures:**\nWhen a supplier issues a recall:\n• Identify the recalled product by lot number, code, and product name\n• Remove it from inventory and service immediately\n• Store it separately, clearly labeled "DO NOT USE"\n• Inform staff not to use or sell it\n• Refer to the vendor's notification for return/disposal instructions\n• Document the quantity and disposition of all recalled product`
      }
    ],
    infographic: {
      title: "The Cost of a Sick Customer",
      type: "outbreak-cost"
    },
    quizQuestions: [
      {
        question: "How many people must be ill from the same food for an incident to be considered an outbreak?",
        options: ["1", "2 or more", "5 or more", "10 or more"],
        correct: 1,
        explanation: "Two or more people experiencing the same illness after eating the same food constitutes an outbreak, confirmed by lab analysis."
      },
      {
        question: "A customer reports illness. What should you do with the suspect food?",
        options: ["Throw it away immediately", "Serve it to test it", "Label it 'DO NOT USE' and store it separately", "Cook it to a higher temperature"],
        correct: 2,
        explanation: "Never discard suspect food — the health department may need it for laboratory testing. Segregate and label it."
      },
      {
        question: "What does the 'T' in the A.L.E.R.T. food defense system stand for?",
        options: ["Temperature", "Threat", "Training", "Tracking"],
        correct: 1,
        explanation: "T stands for Threat — knowing what to do and who to contact if a food defense threat occurs."
      },
      {
        question: "During a power outage, TCS food above 41°F for more than how long must be discarded?",
        options: ["1 hour", "2 hours", "4 hours", "8 hours"],
        correct: 2,
        explanation: "TCS food held above 41°F for more than 4 cumulative hours must be discarded."
      },
      {
        question: "What must happen after a sewage backup in a food establishment?",
        options: ["Mop it up and continue service", "Close the area, discard exposed food, and get regulatory approval to reopen", "Only clean at closing time", "Spray air freshener"],
        correct: 1,
        explanation: "A sewage backup is an imminent health hazard requiring closure, discarding exposed food, cleaning/disinfecting, and regulatory approval to reopen."
      },
      {
        question: "During a boil-water advisory, what must you do with the ice machine?",
        options: ["Keep using it normally", "Shut it down and discard ice made during the advisory", "Just rinse it out", "Use half the normal amount"],
        correct: 1,
        explanation: "Ice machines must be shut down and all ice made during the advisory discarded, since it was made with unsafe water."
      },
      {
        question: "When a supplier issues a recall, what is the correct action?",
        options: ["Sell remaining stock quickly", "Remove it, store it separately labeled 'DO NOT USE', and document disposition", "Throw it in the dumpster", "Ignore it if no one got sick"],
        correct: 1,
        explanation: "Recalled product must be removed from service, segregated and labeled, staff informed, and disposition documented."
      }
    ]
  },
  {
    week: 8,
    title: "Regulatory Compliance & Health Inspections",
    goal: "Understand the regulatory system and pass inspections with confidence.",
    icon: "FileCheck",
    color: "green",
    topics: [
      {
        id: "w8-regulatory",
        title: "The Regulatory System & FDA Food Code",
        description: "Who regulates what, and how the Food Code becomes local law",
        content: `**The FDA Food Code**\n• Published by the U.S. Food and Drug Administration\n• Updated every 4 years (2022 edition is current), with supplements in between\n• It is a **model code** — a science-based recommendation, NOT federal law by itself\n• States, counties, and cities adopt it (sometimes with modifications) to create enforceable local law\n• **Always follow your local regulatory authority** — local rules can be stricter than the Food Code, never weaker\n\n**Who Regulates What:**\n\n**FDA (Food and Drug Administration)**\n• Issues the Food Code\n• Regulates most foods, including seafood, dairy, and produce\n• Inspects food processing plants that cross state lines\n\n**USDA (U.S. Department of Agriculture)**\n• Inspects and grades meat, poultry, and eggs\n• The USDA inspection stamp on meat means it was inspected for wholesomeness\n• Grading (Prime, Choice, Select) is about quality — NOT safety\n\n**CDC (Centers for Disease Control and Prevention)**\n• Investigates foodborne illness outbreaks\n• Conducts research and publishes illness data\n• Does NOT inspect restaurants\n\n**State & Local Health Departments**\n• Write and enforce the actual regulations that apply to your operation\n• Conduct inspections, issue permits, and can close operations\n• This is who walks in your door\n\n**Approved Suppliers:**\nAll food must come from an approved, reputable supplier — one that has been inspected and meets applicable laws. You may never serve food prepared in a private home. Foraged mushrooms require approval from the regulatory authority.`
      },
      {
        id: "w8-inspections",
        title: "Surviving the Health Inspection",
        description: "What inspectors check, your rights, and how to respond to violations",
        content: `**Why Inspections Happen:**\n• Routine, unannounced inspections (typically 1–3 times a year based on risk level)\n• Complaint-driven follow-ups\n• Pre-opening and license renewal inspections\n\n**Your Rights and Responsibilities:**\n\n**You MUST:**\n• Allow the inspector access during operating hours\n• Provide records they request (temperature logs, training, shellfish tags, pest reports)\n• Answer questions honestly\n\n**You MAY:**\n• Ask for identification before granting access\n• Ask the inspector to explain any violation and cite the code section\n• Take your own notes and photos alongside them\n• Request a re-inspection or appeal a finding you believe is incorrect\n\n**Best Practice During an Inspection:**\n• Accompany the inspector at all times — never let them tour alone\n• Take notes on every item mentioned\n• Correct violations on the spot when possible (this is often noted favorably)\n• Do not argue; ask clarifying questions instead\n• Sign the report — signing acknowledges receipt, NOT agreement\n• Request a copy of the report before the inspector leaves\n\n**Types of Violations:**\n\n**Critical / Priority Violations**\nDirectly contribute to foodborne illness. Must be corrected immediately or within 72 hours.\n• Improper holding or cooking temperatures\n• Poor employee hygiene / no handwashing\n• Cross-contamination\n• Food from unapproved sources\n• Chemical contamination\n\n**Non-Critical / Core Violations**\nRelate to maintenance and cleanliness. Typically corrected within 90 days.\n• Dirty floors and walls\n• Missing thermometer in a non-TCS unit\n• Improper storage of single-use items\n\n**When an Operation Is Closed:**\n• Significant lack of refrigeration\n• Sewage backup\n• No potable/running water\n• Pest infestation\n• Foodborne illness outbreak linked to the operation\n• Long-term power failure\n\n**After the Inspection:**\n• Post the inspection report where required by local law\n• Create a written corrective action plan with deadlines and responsible staff\n• Retrain employees on the specific violations found\n• Conduct a self-inspection before the follow-up visit`
      },
      {
        id: "w8-certification",
        title: "Certification, Permits & Legal Responsibilities",
        description: "Manager certification requirements, PIC duties, and liability",
        content: `**Person in Charge (PIC):**\nA PIC must be present at the operation during ALL hours of operation. The PIC must be able to demonstrate knowledge of food safety and is legally responsible for:\n• Ensuring employees are trained and following procedures\n• Excluding and restricting ill employees\n• Ensuring products come from approved sources\n• Monitoring temperatures and correcting problems\n• Preventing cross-contamination\n• Restricting unauthorized persons from prep areas\n\n**Certified Food Protection Manager (CFPM):**\n• Most jurisdictions require at least one certified manager per establishment\n• Earned by passing an accredited exam (such as ServSafe Manager)\n• **Typically valid for 5 years** — check your local requirement\n• Certificate must usually be posted or available on-site\n\n**Food Handler Cards:**\nMany jurisdictions require all food employees to hold a food handler card, typically valid 2–3 years. This is separate from and less rigorous than manager certification.\n\n**Employee Health Policy — A Legal Requirement:**\n• Every operation must have a written employee health policy\n• Employees must sign an agreement to report illnesses and symptoms\n• Managers must know the reportable symptoms and Big 6 pathogens\n• Documentation of exclusions and restrictions must be kept\n\n**Permits & Plan Review:**\n• A valid permit must be obtained before opening and posted in public view\n• Plan review is required for new construction, remodeling, and major equipment changes\n• Operating without a valid permit can result in immediate closure and fines\n\n**Legal Consequences of Non-Compliance:**\n• **Civil liability:** Outbreak lawsuits average $75,000+, and large outbreaks have cost operations millions\n• **Criminal liability:** Managers have been criminally charged for knowingly serving unsafe food\n• **Regulatory action:** Fines, permit suspension, mandatory closure, public posting of violations\n• **Business impact:** Loss of reputation, insurance increases, and permanent closure\n\n**Your Ethical Duty:**\nAs a certified manager, you are the last line of defense between a hazard and a guest. When a business decision conflicts with food safety, food safety wins — every time.`
      }
    ],
    infographic: {
      title: "Sink Success",
      type: "sink-steps"
    },
    quizQuestions: [
      {
        question: "Is the FDA Food Code federal law?",
        options: ["Yes, it applies nationwide automatically", "No, it is a model code that states and localities adopt", "Only in coastal states", "Only for chain restaurants"],
        correct: 1,
        explanation: "The FDA Food Code is a science-based model. It becomes enforceable only when adopted by state or local regulatory authorities."
      },
      {
        question: "Which agency inspects and grades meat and poultry?",
        options: ["FDA", "CDC", "USDA", "EPA"],
        correct: 2,
        explanation: "The USDA inspects and grades meat, poultry, and eggs. Grading reflects quality, not safety."
      },
      {
        question: "Which agency investigates foodborne illness outbreaks but does NOT inspect restaurants?",
        options: ["CDC", "USDA", "Local health department", "OSHA"],
        correct: 0,
        explanation: "The CDC investigates outbreaks and conducts research; local health departments handle restaurant inspections."
      },
      {
        question: "When a health inspector arrives, what should you do FIRST?",
        options: ["Ask them to come back later", "Ask for identification, then accompany them throughout", "Hide the violations", "Call your lawyer"],
        correct: 1,
        explanation: "Always verify identification, then accompany the inspector for the entire inspection and take notes."
      },
      {
        question: "Signing the inspection report means:",
        options: ["You agree with every finding", "You acknowledge receipt of the report", "You waive your right to appeal", "You accept a fine"],
        correct: 1,
        explanation: "Signing acknowledges that you received the report — it does not mean you agree with the findings, and you may still appeal."
      },
      {
        question: "Which situation would typically require immediate closure?",
        options: ["A dirty floor in dry storage", "A sewage backup in the kitchen", "A missing ceiling tile", "An unlabeled spray bottle"],
        correct: 1,
        explanation: "A sewage backup is an imminent health hazard requiring immediate closure and regulatory approval to reopen."
      },
      {
        question: "How long is a Certified Food Protection Manager certification typically valid?",
        options: ["1 year", "3 years", "5 years", "Lifetime"],
        correct: 2,
        explanation: "Manager certification is typically valid for 5 years, though you should always verify your local requirement."
      },
      {
        question: "Who must be present during all hours of operation?",
        options: ["The owner", "A Person in Charge (PIC)", "A health inspector", "An accountant"],
        correct: 1,
        explanation: "A Person in Charge must be present at all times and be able to demonstrate food safety knowledge."
      }
    ]
  },
  {
    week: 9,
    title: "Staff Training, Leadership & Food Safety Culture",
    goal: "Turn food safety knowledge into daily behavior across your whole team.",
    icon: "Users",
    color: "blue",
    topics: [
      {
        id: "w9-training",
        title: "Building an Effective Training Program",
        description: "Onboarding, ongoing training, and proving competency",
        content: `**Training Is a Regulatory Requirement, Not a Nice-to-Have.**\n\n**Three Phases of Training:**\n\n**1. Orientation (before touching food)**\n• Employee health policy and reporting agreement (signed)\n• Handwashing procedure and when to wash\n• Personal hygiene and dress code\n• No bare-hand contact with ready-to-eat food\n• Reporting problems to the PIC\n\n**2. Job-Specific Training**\n• Line cooks: cooking temps, thermometer use, cooling procedures\n• Dish room: 3-compartment sink setup, sanitizer testing, machine temps\n• Servers: allergen communication, no bare-hand contact, clean plates for buffet returns\n• Receiving: temperature checks, rejection criteria, log completion\n\n**3. Ongoing / Refresher Training**\n• At least annually for all staff\n• Whenever a new menu item, procedure, or piece of equipment is introduced\n• Immediately after a violation, complaint, or incident\n• Seasonal reminders (holiday volume, summer temperatures)\n\n**Training Methods That Actually Work:**\n• **Demonstration + return demonstration:** Show them, then have them show you\n• **Hands-on practice:** Let them probe a real chicken breast and read a real thermometer\n• **Scenario training:** "The cooler reads 47°F at 8 a.m. What do you do?"\n• **Job shadowing** with a strong performer\n• **Micro-training:** 5-minute pre-shift topics beat one long annual lecture\n• **Multilingual materials and visual job aids** for diverse teams\n\n**Verifying Competency (not just attendance):**\n• Observe the task being performed correctly\n• Use a short skills checklist signed by the trainer\n• Spot-check knowledge during shifts\n• Re-train anyone who fails a check — don't just re-lecture\n\n**Required Documentation:**\nDate • Topic • Trainer name • Employee names and signatures • Method used • Competency verification. Keep these accessible for inspectors.`
      },
      {
        id: "w9-culture",
        title: "Creating a Food Safety Culture",
        description: "The shared values and behaviors that keep standards alive when you're not watching",
        content: `**Food Safety Culture** is the shared attitudes, values, and beliefs that shape food safety behavior in your operation. It's what employees do when no manager is looking.\n\n**The Five Pillars:**\n\n**1. Management Commitment**\n• Leaders visibly follow every rule themselves — no exceptions for the boss\n• Food safety is discussed in every pre-shift meeting\n• Budget and time are allocated for training, thermometers, and equipment\n• Never pressure staff to cut corners for speed\n\n**2. Employee Empowerment**\n• Any employee can stop a process they believe is unsafe, without fear\n• "See something, say something" is genuinely safe to do\n• Employees are thanked — not punished — for reporting problems and illnesses\n• Front-line staff are consulted when procedures are written\n\n**3. Clear, Constant Communication**\n• Pre-shift food safety huddles\n• Visual reminders at the point of use (temp charts at the grill, handwash signs at sinks)\n• Two-way feedback: managers ask staff what's getting in the way of compliance\n\n**4. Accountability & Recognition**\n• Consistent standards applied to everyone equally\n• Recognize and reward correct behavior publicly\n• Correct unsafe behavior privately, immediately, and constructively\n• Tie food safety performance into reviews\n\n**5. Continuous Improvement**\n• Regular self-inspections with findings shared openly\n• Review every incident for the system failure behind it, not just the person\n• Update procedures when the code or the menu changes\n\n**Warning Signs of a Weak Culture:**\n• Logs filled out at the end of the shift from memory\n• Staff hiding problems from managers\n• "We've always done it this way"\n• Sick employees coming to work because they can't afford to miss a shift\n• Food safety treated as the manager's job alone\n\n**Removing Barriers to Compliance:**\nMost violations come from broken systems, not bad people. If handwashing compliance is low, check whether the sink is blocked, out of soap, or 40 feet away. Fix the system and behavior follows.`
      },
      {
        id: "w9-leadership",
        title: "Coaching, Accountability & Managing Change",
        description: "Correcting behavior and leading a team through new standards",
        content: `**Coaching in the Moment:**\nWhen you observe an unsafe behavior, correct it immediately — delay signals that it doesn't matter.\n\n**The 4-Step Correction Model:**\n1. **Stop the unsafe action** — safely and without embarrassing the employee in front of guests\n2. **Explain the WHY** — "Ground beef needs 155°F because E. coli lives throughout the meat, not just on the surface"\n3. **Demonstrate the correct method** and have them repeat it back\n4. **Follow up** — check again later that shift and again that week\n\n**Progressive Discipline for Repeat Issues:**\n• Verbal coaching (documented)\n• Written warning with a retraining plan\n• Final warning\n• Termination\n\nCritical violations that knowingly endanger guests may justify skipping steps. Document every step.\n\n**Managing Sick Employees Compassionately:**\nThe single biggest driver of employees working sick is fear of lost income or lost shifts. Address it directly:\n• Make the reporting process simple and private\n• Never retaliate against someone who reports illness\n• Cross-train staff so a call-out doesn't cripple the shift\n• Maintain an on-call list so coverage is always available\n\n**Leading Through Change (new code, new menu, new equipment):**\n1. **Explain the reason** for the change before the change\n2. **Train before launch,** not during service\n3. **Provide the tools** — new procedure means new job aids and possibly new equipment\n4. **Pilot it** with one shift, gather feedback, then roll out\n5. **Reinforce for 30 days** — new habits need repetition to stick\n\n**Delegating Food Safety Duties:**\nYou can delegate the TASK, but never the RESPONSIBILITY.\n• Assign specific owners: "Marcus checks and logs cooler temps at open and close"\n• Give them the authority and tools to act\n• Verify their work — review logs daily and initial them\n• Rotate assignments so knowledge is redundant across the team\n\n**Measuring Your Program:**\n• Self-inspection scores over time\n• Health inspection violation counts and repeat violations\n• Training completion percentage\n• Log completion and accuracy rates\n• Customer complaint trends`
      }
    ],
    infographic: {
      title: "The 20-Second Scrub",
      type: "handwashing"
    },
    quizQuestions: [
      {
        question: "What is 'food safety culture'?",
        options: ["The menu style of a restaurant", "The shared values and behaviors that shape food safety practices", "A required government form", "The cleaning schedule"],
        correct: 1,
        explanation: "Food safety culture is the shared attitudes, values, and beliefs that drive what employees do even when no manager is watching."
      },
      {
        question: "How often should refresher food safety training occur at minimum?",
        options: ["Never after hiring", "Annually", "Every 5 years", "Only after a failed inspection"],
        correct: 1,
        explanation: "Refresher training should occur at least annually, plus whenever procedures, equipment, or menu items change."
      },
      {
        question: "Training records should include all of the following EXCEPT:",
        options: ["Date of training", "Topics covered", "Employee signatures", "Employee home addresses"],
        correct: 3,
        explanation: "Records should document date, topics, trainer, and employee signatures — personal addresses are not part of training documentation."
      },
      {
        question: "An employee repeatedly skips handwashing. What is the BEST first response?",
        options: ["Fire them immediately", "Ignore it if they're busy", "Stop the behavior, explain why, demonstrate, and follow up", "Post their name on the board"],
        correct: 2,
        explanation: "Immediate coaching — stop, explain the why, demonstrate, and follow up — is the most effective first correction."
      },
      {
        question: "What is the most common reason employees come to work sick?",
        options: ["They enjoy work", "Fear of lost income or shifts", "They don't know they're sick", "The food is free"],
        correct: 1,
        explanation: "Fear of lost income drives employees to work sick. Removing that barrier is a core management responsibility."
      },
      {
        question: "As a manager, what can you delegate?",
        options: ["The task, but never the responsibility", "Both the task and the responsibility", "Neither", "Only paperwork"],
        correct: 0,
        explanation: "You can assign food safety tasks to staff, but the legal and ethical responsibility always remains with the manager."
      },
      {
        question: "Which is a warning sign of a WEAK food safety culture?",
        options: ["Pre-shift safety huddles", "Temperature logs filled in from memory at end of shift", "Employees reporting problems freely", "Managers following the same rules as staff"],
        correct: 1,
        explanation: "Logs completed from memory ('pencil-whipping') indicate monitoring isn't really happening — a hallmark of weak culture."
      }
    ]
  },
  {
    week: 10,
    title: "Final Review & Certification Readiness",
    goal: "Consolidate everything and walk into the exam prepared.",
    icon: "GraduationCap",
    color: "purple",
    topics: [
      {
        id: "w10-numbers",
        title: "The Numbers You Must Know Cold",
        description: "Every critical temperature, time, and concentration in one place",
        content: `**TEMPERATURES**\n\n**Danger Zone:** 41°F – 135°F (bacteria grow fastest 70°F – 125°F)\n\n**Cooking Minimums:**\n• **165°F, <1 sec:** Poultry, stuffing, stuffed foods, reheated TCS, casseroles, dishes combining raw and cooked TCS\n• **155°F, 17 sec:** Ground meat, ground seafood, injected/mechanically tenderized meat, ratites, eggs held for service\n• **145°F, 15 sec:** Whole cuts of beef/pork/veal/lamb, seafood, eggs served immediately\n• **145°F, 4 min:** Roasts (may use alternate time/temp per code)\n• **135°F:** Fruits, vegetables, grains, legumes cooked for hot holding\n\n**Holding:**\n• Hot holding: **135°F or higher**\n• Cold holding: **41°F or lower**\n• Check temps at least every 4 hours (best practice: every 2)\n\n**Cooling (two stages, 6 hours total):**\n• Stage 1: **135°F → 70°F within 2 hours**\n• Stage 2: **70°F → 41°F within 4 more hours**\n\n**Reheating:** **165°F within 2 hours** (for hot holding)\n\n**Receiving:**\n• Cold TCS: 41°F or lower\n• Hot TCS: 135°F or higher\n• Frozen: solid, no ice crystals\n• Live shellfish: 45°F air / 50°F internal\n• Shell eggs: 45°F or lower\n• Milk: 45°F or lower, cooled to 41°F within 4 hours\n\n**TIMES**\n• Handwashing scrub: **10–15 seconds** (20 seconds total process)\n• 7-day rule: RTE TCS held at 41°F max **7 days** (day of prep = day 1)\n• Shellfish tags: **90 days** from last date served\n• Time as a control: **4 hours** hot without temp control, **6 hours** cold (discard at 70°F)\n• Danger zone cumulative limit: **4 hours**\n\n**SANITIZER CONCENTRATIONS**\n• **Chlorine:** 50–99 ppm, water ≥75°F, **7 seconds** contact\n• **Iodine:** 12.5–25 ppm, water ≥68°F, **30 seconds** contact\n• **Quats:** per manufacturer (typically 200–400 ppm), water ≥75°F, **30 seconds** contact\n• Hot water sanitizing (3-comp sink): **171°F for 30 seconds**\n• Dish machine final rinse: **180°F** (165°F for stationary rack single-temp machines)\n\n**FACILITY NUMBERS**\n• Handwashing water: **100°F minimum**\n• Lighting: 50 fc prep areas • 20 fc work/handwashing/storage • 10 fc walk-ins & dry storage\n• Food storage: **6 inches** off the floor\n• Thermometer accuracy: ±2°F (±1°C)\n• Ice-point calibration: **32°F** • Boiling-point calibration: **212°F**`
      },
      {
        id: "w10-exam-strategy",
        title: "Exam Strategy & Question Techniques",
        description: "How to read ServSafe questions and avoid the traps",
        content: `**Exam Format (ServSafe Manager):**\n• **90 multiple-choice questions** (80 scored + 10 unscored pilot questions)\n• **2 hours** to complete\n• **Passing score: 75%** (you need 60 of the 80 scored questions correct)\n• Results are typically available immediately for computer-based exams\n• Certification is valid for **5 years**\n\n**The Six Content Domains:**\n1. Foodborne Microorganisms & Allergens\n2. Personal Hygiene\n3. Purchasing, Receiving & Storage\n4. Preparation, Cooking & Serving\n5. Facilities, Cleaning & Sanitizing\n6. Management & Training (food safety management systems, regulations)\n\n**Reading the Question:**\n• **Read the LAST sentence first** — it tells you what's actually being asked, then read the scenario with purpose\n• Watch for qualifiers: **"minimum," "maximum," "first," "best," "except," "NOT"**\n• Questions with "EXCEPT" or "NOT" are asking for the wrong answer — mark them mentally\n• The scenario often contains irrelevant detail designed to distract; ignore what doesn't affect safety\n\n**Eliminating Wrong Answers:**\n• Cross out answers that violate a temperature or time you know cold\n• Absolute words ("always," "never") in an answer are often — but not always — wrong\n• When two answers are opposites, one is usually correct\n• If two answers mean the same thing, neither is correct\n\n**The ServSafe Mindset (when stuck, pick the answer that):**\n• Protects the guest over convenience or cost\n• Follows the strictest safe standard\n• Involves discarding questionable food rather than serving it\n• Involves notifying the manager or regulatory authority\n• Prevents the problem rather than reacting to it\n\n**Time Management:**\n• 2 hours ÷ 90 questions ≈ **80 seconds per question**\n• First pass: answer everything you know immediately (aim for 60 minutes)\n• Second pass: work the flagged questions with your remaining time\n• **Never leave a question blank** — there's no penalty for guessing\n• Change an answer only if you find a concrete reason; first instincts are usually right\n\n**Common Traps:**\n• Confusing **cross-contamination** (pathogens) with **cross-contact** (allergens)\n• Confusing **exclude** (send home) with **restrict** (no food handling)\n• Confusing **sanitizing** (food-contact surfaces) with **disinfecting** (non-food surfaces)\n• Mixing up 155°F (ground) with 145°F (whole cut) — remember: more grinding = more surface area = higher temp\n• Forgetting that cooling has TWO stages with different limits`
      },
      {
        id: "w10-study-plan",
        title: "Your Final Week Study Plan",
        description: "A day-by-day plan for the week before your exam",
        content: `**7 Days Out — Diagnose**\n• Take one full 90-question practice exam under real conditions (timed, no notes)\n• Record your score by domain — this tells you exactly where to spend the week\n• Do not study anything else today; just measure honestly\n\n**6 Days Out — Weakest Domain**\n• Re-read the lessons for your lowest-scoring domain\n• Run domain-specific practice for that area until you're above 85%\n\n**5 Days Out — Second Weakest Domain**\n• Same process: lessons, then targeted practice\n• Write down every question you miss and WHY you missed it\n\n**4 Days Out — Temperature Mastery**\n• Drill the temperature flashcards until you get 100% twice in a row\n• Write the full temperature chart from memory on a blank page\n• Practice the cooling and reheating scenarios\n\n**3 Days Out — Full Practice Exam #2**\n• Timed, 90 questions, no notes\n• Compare domain scores to Day 7 — you should see clear improvement\n• Review every missed question thoroughly\n\n**2 Days Out — Management & Regulations**\n• HACCP's seven principles in order\n• Inspection process, PIC duties, exclusion vs. restriction\n• Crisis and outbreak response steps\n\n**1 Day Out — Light Review Only**\n• Skim the "Numbers You Must Know Cold" lesson twice\n• Run through flashcards once\n• **Do NOT take a full exam or cram new material**\n• Prepare logistics: confirm location/time, print or save your confirmation, prepare valid photo ID\n• Sleep 7–8 hours — sleep improves recall more than one more hour of studying\n\n**Exam Day**\n• Eat a real meal beforehand — hunger costs you focus\n• Arrive 30 minutes early\n• Bring valid government-issued photo ID (required)\n• Breathe. You've done the work.\n\n**You're Ready When You Can:**\n☑ Recite every cooking temperature without hesitation\n☑ Explain both cooling stages with times and temperatures\n☑ List the Big 6 pathogens and the Big 9 allergens\n☑ Explain when to exclude vs. restrict an employee\n☑ Name the seven HACCP principles in order\n☑ Score 85%+ on two consecutive full practice exams\n\nAim for 85%+ on practice exams, not 75%. The buffer absorbs exam-day nerves.`
      }
    ],
    infographic: {
      title: "The Temperature Roadmap",
      type: "temperature-danger-zone"
    },
    quizQuestions: [
      {
        question: "How many questions are on the ServSafe Manager exam and how many are scored?",
        options: ["80 total, all scored", "90 total, 80 scored", "100 total, 90 scored", "75 total, all scored"],
        correct: 1,
        explanation: "The exam has 90 questions; 80 are scored and 10 are unscored pilot questions."
      },
      {
        question: "What score do you need to pass the ServSafe Manager exam?",
        options: ["70%", "75%", "80%", "85%"],
        correct: 1,
        explanation: "You need 75% to pass — 60 of the 80 scored questions correct."
      },
      {
        question: "Which minimum internal cooking temperature applies to a whole beef steak?",
        options: ["135°F", "145°F for 15 seconds", "155°F for 17 seconds", "165°F"],
        correct: 1,
        explanation: "Whole cuts of beef, pork, veal, lamb, and seafood require 145°F for 15 seconds."
      },
      {
        question: "What is the required chlorine sanitizer concentration and contact time?",
        options: ["25 ppm for 30 seconds", "50-99 ppm for 7 seconds", "200-400 ppm for 30 seconds", "500 ppm for 1 minute"],
        correct: 1,
        explanation: "Chlorine sanitizer requires 50-99 ppm with water at least 75°F for 7 seconds of contact."
      },
      {
        question: "What is the difference between cross-contamination and cross-contact?",
        options: ["They are the same thing", "Cross-contamination involves pathogens; cross-contact involves allergens", "Cross-contact involves pathogens; cross-contamination involves allergens", "Neither applies to food service"],
        correct: 1,
        explanation: "Cross-contamination transfers pathogens between foods/surfaces. Cross-contact transfers allergens — a common exam trap."
      },
      {
        question: "A question asks for the 'minimum' internal temperature. What does this signal?",
        options: ["Pick the highest number listed", "Pick the lowest safe temperature required by code", "The question is unanswerable", "Temperature doesn't matter"],
        correct: 1,
        explanation: "'Minimum' asks for the lowest temperature that still meets the code requirement — read qualifiers carefully."
      },
      {
        question: "How long is the ServSafe Manager exam?",
        options: ["1 hour", "1.5 hours", "2 hours", "3 hours"],
        correct: 2,
        explanation: "You have 2 hours for 90 questions — roughly 80 seconds per question."
      },
      {
        question: "What is the BEST strategy for the day before your exam?",
        options: ["Cram new material all night", "Take three full practice exams", "Light review of key numbers, then rest and sleep well", "Skip studying entirely and stay out late"],
        correct: 2,
        explanation: "Light review plus good sleep improves recall far more than last-minute cramming."
      }
    ]
  }
];