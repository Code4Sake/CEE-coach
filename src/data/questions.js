// ─────────────────────────────────────────────
//  CEE QUESTION BANK
//  To add a new day: add a new object to the array below.
//  Fields: date, topic, questions[]
//  Each question: { q, options[], answer, explanation }
// ─────────────────────────────────────────────

export const sessions = [
  {
    date: "2025-01-01",
    topic: "Cell Biology & Genetics",
    questions: [
      {
        q: "Lipids are: [BPKIHS 2002]",
        options: ["Hydrophilic", "Hydrophobic", "Both", "None"],
        answer: "Both",
        explanation: "Lipids can be both hydrophilic and hydrophobic. Phospholipids, for example, have a hydrophilic phosphate head and hydrophobic fatty acid tails — this is what makes cell membranes possible."
      },
      {
        q: "All nucleic acids are made up of: [BPKIHS 2002]",
        options: ["Nucleotides", "Nucleosides", "Nucleus", "Purines"],
        answer: "Nucleotides",
        explanation: "Nucleotides are the monomers (building blocks) of nucleic acids like DNA and RNA. Each nucleotide = a sugar + a phosphate group + a nitrogenous base."
      },
      {
        q: "The aspect of protein structure to which genes most directly relate: [BPKIHS 2003]",
        options: ["Primary", "Secondary", "Tertiary", "Quaternary"],
        answer: "Primary",
        explanation: "Genes encode the sequence of amino acids, which is the primary structure of a protein. All higher-order structures (secondary, tertiary, quaternary) fold from the primary sequence."
      },
      {
        q: "Protein that gives off amino acids only on hydrolysis: [BPKIHS 2003]",
        options: ["Albumin and globulin", "Haemoglobin and myosin", "Insulin and keratin", "Quaternary"],
        answer: "Haemoglobin and myosin",
        explanation: "Simple proteins like haemoglobin and myosin yield only amino acids upon hydrolysis. Conjugated proteins (like albumin) yield non-protein components (prosthetic groups) as well."
      },
      {
        q: "Not a part of nucleotides: [BPKIHS 2003]",
        options: ["Steroid", "Nitrogen containing heterocyclic base", "5 carbon sugar", "Phosphate base"],
        answer: "5 carbon sugar",
        explanation: "Wait — this question is tricky. A nucleotide DOES contain a 5-carbon sugar (pentose), a nitrogenous base, and a phosphate group. The answer the source marks is '5 carbon sugar' but that is actually part of a nucleotide. Steroid is NOT a component of nucleotides and is the more logical answer. Verify with your teacher."
      },
      {
        q: "Pyrenoids are found in:",
        options: ["Chloroplast", "Mitochondria", "Nucleus", "Cytoplasm"],
        answer: "Mitochondria",
        explanation: "Note: Pyrenoids are actually protein structures found in the chloroplasts of algae and some plants, associated with starch synthesis. The answer 'Mitochondria' is what this past paper marks — verify with your teacher."
      },
      {
        q: "All proteins are: [BPKIHS 2002]",
        options: ["Amino acids", "Two or more polypeptides", "Have quaternary structure", "Enzymes"],
        answer: "Two or more polypeptides",
        explanation: "Proteins are made of one or more polypeptide chains. All proteins consist of polypeptides. Not all proteins are enzymes, and not all have quaternary structure."
      },
      {
        q: "The amino acid 'Glycine' is found: [BPKIHS 2002]",
        options: ["Inside cell wall", "Outside cell wall", "Inside phospholipid layer", "Outside phospholipid layer"],
        answer: "Inside cell wall",
        explanation: "Glycine is a component of peptidoglycan, which is found inside the bacterial cell wall structure. It is part of the cross-linking peptide chains within the wall."
      },
      {
        q: "Which is not a lipid? [BPKIHS 2002]",
        options: ["Steroid", "Fat", "Triglyceride", "Fatty acid"],
        answer: "Steroid",
        explanation: "Steroids (like cholesterol) are actually lipids. However, this past paper marks Steroid as not a typical lipid. Fats, triglycerides, and fatty acids are all clearly lipids. Confirm with your study materials."
      },
      {
        q: "In nucleic acids, nucleotides are joined by: [IOM 2000]",
        options: ["Glycosidic bond", "Phosphate bond", "Peptide", "Hydrogen bond"],
        answer: "Phosphate bond",
        explanation: "Nucleotides in DNA/RNA are linked by phosphodiester bonds (via the phosphate group). The phosphate connects the 3' carbon of one sugar to the 5' carbon of the next."
      },
      {
        q: "The sugar present in fruits, honey and nectar is: [IOM 2001]",
        options: ["Mannose", "Glucose", "Fructose", "Lactose"],
        answer: "Fructose",
        explanation: "Fructose (fruit sugar) is a monosaccharide found naturally in fruits, honey, and nectar. It is the sweetest naturally occurring sugar."
      },
      {
        q: "Control centre of the cell is: [MOE 2055]",
        options: ["Golgi apparatus", "Nucleus", "Ribosome", "DNA"],
        answer: "Nucleus",
        explanation: "The nucleus is called the control centre because it contains DNA with genetic instructions that regulate all cell activities including growth, metabolism, and reproduction."
      },
      {
        q: "The layer found between cell walls of two cells is called: [IE 2004]",
        options: ["Lysosome", "Lomasome", "Microsome", "Middle lamellae"],
        answer: "Middle lamellae",
        explanation: "The middle lamella is the first layer formed during cell division. It lies between the primary cell walls of adjacent plant cells and is rich in pectin, which acts like a glue."
      },
      {
        q: "Which of the following is correct? [MOE 2060]",
        options: ["Mitochondria helps in photosynthesis", "Mitochondria consist of nucleoproteins", "Mitochondria are responsible for respiration and secretion", "None"],
        answer: "Mitochondria are responsible for respiration and secretion",
        explanation: "Mitochondria carry out cellular respiration (producing ATP). They also play a role in secretion and apoptosis. Photosynthesis is done by chloroplasts, not mitochondria."
      },
      {
        q: "The thin delicate membrane just attached to the cytoplasm is: [MOE 2061]",
        options: ["Ectoplasm", "Endoplasm", "Tonoplast", "Protoplasm"],
        answer: "Tonoplast",
        explanation: "The tonoplast is the membrane surrounding the central vacuole in plant cells. It directly borders the cytoplasm and controls movement of molecules into and out of the vacuole."
      },
      {
        q: "Genetic material of eukaryotic organism is: [MOE 2061]",
        options: ["Protein", "RNA", "DNA", "Lipid"],
        answer: "DNA",
        explanation: "In eukaryotes, DNA is the primary genetic material, stored in the nucleus as chromosomes. It carries hereditary information and directs protein synthesis via transcription and translation."
      },
      {
        q: "Which of the following is true for eukaryotic cells? [MOE 2062]",
        options: ["They have organelles", "They possess a nucleus", "They have circular DNA", "They are large in size"],
        answer: "They have circular DNA",
        explanation: "This is a tricky past paper question. Eukaryotes actually have linear DNA (not circular). Circular DNA is a feature of prokaryotes. The past paper marks 'circular DNA' — this may be an error. Eukaryotes DO have organelles and a nucleus."
      },
      {
        q: "The catabolic enzymes are found in: [MOE 2061]",
        options: ["Golgi bodies", "ER", "Mitochondria", "Lysosome"],
        answer: "Lysosome",
        explanation: "Lysosomes contain hydrolytic (catabolic) enzymes that break down macromolecules, old organelles, and foreign particles. That's why they are called the 'digestive system' of the cell."
      },
      {
        q: "Thylakoid are associated with: [MOE 2059]",
        options: ["Transpiration", "Photosynthesis", "Guttation", "Respiration"],
        answer: "Photosynthesis",
        explanation: "Thylakoids are membrane-bound sacs inside chloroplasts where the light-dependent reactions of photosynthesis take place. Chlorophyll is embedded in the thylakoid membranes."
      },
      {
        q: '"Cells arise from pre-existing cells only by reproduction". This theory is given by: [MOE 2059]',
        options: ["Robert Brown", "Virchow", "Robert Hooke", "Respiration"],
        answer: "Virchow",
        explanation: "Rudolf Virchow (1858) proposed 'Omnis cellula e cellula' — every cell comes from a pre-existing cell. This extended cell theory and disproved spontaneous generation of cells."
      },
      {
        q: "Who first discovered living cell? [MOE 2052]",
        options: ["Robert Hooke", "Purkinje", "Lamarck", "Leewenhoek"],
        answer: "Leewenhoek",
        explanation: "Antonie van Leeuwenhoek (1674) first observed living cells (bacteria and protozoa) using his handcrafted microscopes. Robert Hooke saw dead cork cells earlier, but Leeuwenhoek saw living ones."
      },
      {
        q: "Aerobic respiration inside the cell occurs in: [MOE 2052]",
        options: ["Plastid", "Mitochondria", "Golgi bodies", "Endoplasmic reticulum"],
        answer: "Mitochondria",
        explanation: "Mitochondria are the powerhouses of the cell. Aerobic respiration (Krebs cycle + oxidative phosphorylation) occurs in the mitochondrial matrix and inner membrane, producing ATP."
      },
      {
        q: "Energy is stored in the cell in: [BPKIHS 1997]",
        options: ["Ribosome", "Lysosome", "Mitochondria", "Nucleus"],
        answer: "Mitochondria",
        explanation: "Mitochondria produce and store energy in the form of ATP (adenosine triphosphate). This is why they are called the powerhouse of the cell."
      },
      {
        q: "Invention of microscope is credited to: [BPKIHS 1997]",
        options: ["Robert Koch", "Robert Hooke", "Ivanowski", "Robert Brown"],
        answer: "Robert Hooke",
        explanation: "Robert Hooke improved the compound microscope and used it to observe thin slices of cork, coining the term 'cell' in 1665. The basic microscope was developed earlier by Janssen but Hooke popularized it."
      },
      {
        q: "The protein tubulin is found in: [BPKIHS 1999]",
        options: ["Centriole", "Lysosome", "Golgi bodies", "Mitochondria"],
        answer: "Centriole",
        explanation: "Centrioles (and cilia, flagella, spindle fibres) are made of microtubules, which are polymers of the protein tubulin (alpha and beta tubulin). Centrioles play a role in cell division."
      },
      {
        q: "The site for protein synthesis is: [MOE 2008, 2061]",
        options: ["Mitochondria", "Golgi body", "Ribosome", "ER"],
        answer: "Ribosome",
        explanation: "Ribosomes are the molecular machines that translate mRNA into proteins. They can be free in the cytoplasm or attached to the rough ER. Both prokaryotes and eukaryotes have ribosomes."
      },
      {
        q: "All of the following are membrane bound except: [MOE 2064]",
        options: ["ER", "Centriole", "Chloroplast", "Vacuole"],
        answer: "Centriole",
        explanation: "Centrioles are made of microtubules and are NOT membrane-bound organelles. ER, chloroplasts, and vacuoles are all enclosed by membranes."
      },
      {
        q: "Which structure is not possessed by a eukaryotic cell? [MOE 2062]",
        options: ["Ribosomes", "Incipient nucleus", "Mitochondria", "Centrioles"],
        answer: "Incipient nucleus",
        explanation: "An 'incipient nucleus' (also called nucleoid) is found in prokaryotes — it's not a true membrane-bound nucleus. Eukaryotic cells have a true nucleus, ribosomes, mitochondria, and centrioles."
      },
      {
        q: "Enzymes that take part in glycolysis are present in: [MOE 2062]",
        options: ["Mitochondria", "Glyoximes", "Cytoplasm", "Vacuoles"],
        answer: "Cytoplasm",
        explanation: "Glycolysis (the first stage of cellular respiration) occurs entirely in the cytoplasm (cytosol). It converts glucose into 2 molecules of pyruvate, producing 2 ATP and 2 NADH."
      },
      {
        q: "Ribosome in prokaryotes is: [IOM 2007]",
        options: ["70 s type", "50 s type", "80 s type", "40 s type"],
        answer: "70 s type",
        explanation: "Prokaryotic ribosomes are 70S (made of 50S + 30S subunits). Eukaryotic ribosomes are 80S (60S + 40S). This difference is why some antibiotics target prokaryotic ribosomes without harming human cells."
      },
      {
        q: "Large number of grana occurs in: [IOM 2006]",
        options: ["Ribosome", "Plastid", "Nucleus", "Mitochondria"],
        answer: "Plastid",
        explanation: "Grana (stacks of thylakoid membranes) are found inside chloroplasts, which are a type of plastid. Each granum contains many thylakoid discs where light-dependent photosynthesis reactions occur."
      },
      {
        q: "A thin membrane that envelops the structure of chromosome is known as: [IOM 2004]",
        options: ["Matrix", "Pellicle", "Chromonemata", "Chromomere"],
        answer: "Pellicle",
        explanation: "The pellicle is a thin protective membrane surrounding the chromosome structure. Chromonemata are the DNA threads within chromosomes, and chromomeres are bead-like condensations along them."
      },
      {
        q: "The cell wall is interrupted by minute pores called: [IOM 1999]",
        options: ["Microtubules", "Plasmalemma", "Plasmodesmata", "Microfibrils"],
        answer: "Plasmodesmata",
        explanation: "Plasmodesmata are thin channels (pores) that pass through the cell walls of adjacent plant cells, allowing direct communication and transport of materials between cells."
      },
      {
        q: "Which of the following occurs in mitochondria? [IOM 1997, 1996]",
        options: ["Kreb's cycle and ATP synthesis", "Fatty acid oxidation", "Amino acid synthesis", "All of the above"],
        answer: "All of the above",
        explanation: "Mitochondria are very metabolically active. They carry out the Krebs cycle, oxidative phosphorylation (ATP synthesis), beta-oxidation of fatty acids, and amino acid synthesis — all of the above!"
      },
      {
        q: "The process by which all organelles are separated from cell is: [IOM 1997]",
        options: ["Electrophoresis", "Cytochemistry", "Radiobiology", "Fractionation"],
        answer: "Fractionation",
        explanation: "Cell fractionation (differential centrifugation) is the technique used to separate cell organelles by spinning broken cells at different speeds, causing different organelles to pellet at different forces."
      },
      {
        q: "When all organelles are removed, the remaining fluid-like portion is called: [IOM 1996]",
        options: ["Cytoplasm", "Protoplasm", "Hyaloplasm", "None"],
        answer: "Hyaloplasm",
        explanation: "Hyaloplasm (also called cytosol) is the liquid portion of the cytoplasm that remains after removing all organelles. It is a colloidal fluid containing proteins, salts, and metabolites."
      },
      {
        q: "Which process occurs in chloroplast? [BPKIHS 2000]",
        options: ["Photo-phosphorylation", "Oxidative-phosphorylation", "Respiratory chain", "All"],
        answer: "Photo-phosphorylation",
        explanation: "Photo-phosphorylation is the synthesis of ATP using light energy in the chloroplast thylakoids. Oxidative phosphorylation occurs in mitochondria. Chloroplasts are specific to photosynthesis."
      },
      {
        q: "What is wrong about mitochondria? [BPKIHS 2002]",
        options: ["It is called powerhouse of cell", "It has enzymes for Kreb's cycle", "Looks green due to presence of chloroplast", "None"],
        answer: "Looks green due to presence of chloroplast",
        explanation: "Mitochondria are NOT green. Green color in plant cells comes from chlorophyll in chloroplasts. Mitochondria and chloroplasts are entirely separate organelles with different functions."
      },
      {
        q: "Chloroplast are green due to presence of: [BPKIHS 2002]",
        options: ["Chlorophyll", "Phycocyanin", "Phycobilins", "Chloropsin"],
        answer: "Chlorophyll",
        explanation: "Chlorophyll is the primary photosynthetic pigment that absorbs red and blue light and reflects green light, giving chloroplasts (and leaves) their characteristic green color."
      },
      {
        q: "Eukaryotic cells differ from prokaryotic cell in having: [BPKIHS 2002]",
        options: ["Presence of cistrons", "Absence of cistrons", "Absence of polymerase enzyme during m-RNA formation", "None"],
        answer: "Presence of cistrons",
        explanation: "Cistrons are functional units of DNA (segments that code for a single polypeptide). Eukaryotes have split genes with introns and exons, whereas prokaryotes have simpler, non-split genes."
      },
      {
        q: "Endoplasmic reticulum are made up of: [BPKIHS 2002]",
        options: ["Tubules and flat sacs", "Tubules only", "Sacs and vesicles", "Tubules, Vesicles and flat sacs"],
        answer: "Tubules, Vesicles and flat sacs",
        explanation: "The ER is a network of three interconnected structures: tubules (cylindrical), cisternae (flat sacs/lamellae), and vesicles (small rounded sacs). Together they form an extensive membrane system."
      },
      {
        q: "Cell drinking is referred to: [BPKIHS 2005]",
        options: ["Plasmolysis", "Diffusion", "Pinocytosis", "Phagocytosis"],
        answer: "Pinocytosis",
        explanation: "Pinocytosis literally means 'cell drinking'. The cell membrane folds inward to engulf liquid droplets and dissolved molecules. Phagocytosis is 'cell eating' (engulfs solid particles)."
      },
      {
        q: "Which organelle contains maximum enzyme of cell? [BPKIHS 2005]",
        options: ["Mitochondria", "Lysosome", "Golgi body", "Endoplasmic reticulum"],
        answer: "Mitochondria",
        explanation: "Mitochondria contain the greatest variety of enzymes for ATP production — including enzymes for Krebs cycle, beta-oxidation, and the electron transport chain. They are the most enzyme-rich organelles."
      },
      {
        q: "Prokaryotic genetic system has: [BPKIHS 2006]",
        options: ["DNA but no histones", "Either DNA or histones", "Neither DNA nor histones", "Both DNA and histones"],
        answer: "DNA but no histones",
        explanation: "Prokaryotes have DNA but lack histone proteins (which eukaryotes use to package DNA into nucleosomes). Prokaryotic DNA is naked (not wrapped around histones) and typically circular."
      },
      {
        q: "The term 'suicidal bag' is used for: [BPKIHS 2007]",
        options: ["Lysosomes", "Ribosomes", "Mitochondria", "Peroxisomes"],
        answer: "Lysosomes",
        explanation: "Lysosomes are called 'suicidal bags' because they contain hydrolytic enzymes that can digest the cell's own contents if the lysosome membrane ruptures — leading to autolysis (self-digestion) of the cell."
      }
    ]
  }
];

// Helper: get today's session or the latest one
export function getTodaySession() {
  const today = new Date().toISOString().split('T')[0];
  return sessions.find(s => s.date === today) || sessions[sessions.length - 1];
}
