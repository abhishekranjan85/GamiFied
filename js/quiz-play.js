// DOM Elements
let currentQuestionSpan = document.getElementById("currentQuestion");
let currentScoreSpan = document.getElementById("currentScore");
let clockWrapper = document.getElementById("clockWrapper");
let scorePercentage = document.getElementById("scorePercentage");
let scoreBar = document.getElementById("scoreBar");
let totalQuestionsSpan = document.getElementById("totalQuestions");

function calculateLevel(score) {
  if (score < 25) return 0; // Below 25 - No level (or you can adjust this)
if (score >= 25 && score <= 70) return 1; // First level: 25-70
if (score >= 71 && score <= 85) return 2; // Second level: 71-85
if (score >= 86 && score <= 95) return 3; // Third level: 86-95
if (score > 95) return 4; // Fourth level: 96-100
}

const quizzes = {
  climate: [
    {
      q: "What is the primary greenhouse gas responsible for global warming?",
      a: [
        "Carbon Dioxide (CO₂)",
        "Methane (CH₄)",
        "Water Vapor (H₂O)",
        "Nitrous Oxide (N₂O)"
      ],
      c: 0 // a
    },
    {
      q: "Which human activity contributes the most to climate change?",
      a: [
        "Burning fossil fuels",
        "Deforestation",
        "Agriculture",
        "Industrial processes"
      ],
      c: 1 // b
    },
    {
      q: "What is the main cause of rising sea levels?",
      a: [
        "Melting glaciers and ice caps",
        "Increased rainfall",
        "Underwater volcanic activity",
        "Ocean currents changing"
      ],
      c: 0 // a
    },
    {
      q: "What does 'carbon footprint' refer to?",
      a: [
        "Total greenhouse gases emitted by human activities",
        "Amount of carbon in soil",
        "Carbon dioxide in the atmosphere",
        "Carbon stored in forests"
      ],
      c: 2 // c
    },
    {
      q: "Which of these is a renewable energy source?",
      a: [
        "Solar power",
        "Coal",
        "Natural gas",
        "Nuclear energy"
      ],
      c: 0 // a
    },
    {
      q: "What is the Paris Agreement's main goal?",
      a: [
        "Limit global warming to well below 2°C",
        "Eliminate all fossil fuels by 2050",
        "Plant 1 trillion trees worldwide",
        "Reduce plastic use by 50%"
      ],
      c: 0 // a
    },
    {
      q: "Which ecosystem is most effective at absorbing carbon dioxide?",
      a: [
        "Rainforests",
        "Oceans",
        "Grasslands",
        "Tundra"
      ],
      c: 1 // b
    },
    {
      q: "What does 'net zero emissions' mean?",
      a: [
        "Balancing emitted and removed greenhouse gases",
        "No emissions at all",
        "Only using solar energy",
        "Planting trees for every emission"
      ],
      c: 3 // d
    },
    {
      q: "Which of these is NOT a consequence of climate change?",
      a: [
        "Increased oxygen levels",
        "More extreme weather events",
        "Ocean acidification",
        "Loss of biodiversity"
      ],
      c: 0 // a
    },
    {
      q: "What percentage of climate scientists agree humans cause climate change?",
      a: [
        "Over 97%",
        "About 50%",
        "Less than 30%",
        "Exactly 75%"
      ],
      c: 0 // a
    },
    {
      q: "Which gas is released when permafrost melts?",
      a: [
        "Methane",
        "Oxygen",
        "Nitrogen",
        "Helium"
      ],
      c: 0 // a
    },
    {
      q: "What is albedo effect?",
      a: [
        "Reflection of sunlight by Earth's surface",
        "Absorption of heat by oceans",
        "Greenhouse gas trapping heat",
        "Carbon cycling in ecosystems"
      ],
      c: 2 // c
    },
    {
      q: "Which industry is the largest contributor to greenhouse gases?",
      a: [
        "Energy production",
        "Transportation",
        "Agriculture",
        "Manufacturing"
      ],
      c: 1 // b
    },
    {
      q: "What is coral bleaching caused by?",
      a: [
        "Warmer ocean temperatures",
        "Overfishing",
        "Plastic pollution",
        "Oil spills"
      ],
      c: 0 // a
    },
    {
      q: "Which country currently emits the most greenhouse gases?",
      a: [
        "China",
        "United States",
        "India",
        "Russia"
      ],
      c: 0 // a
    },
    {
      q: "What does IPCC stand for?",
      a: [
        "Intergovernmental Panel on Climate Change",
        "International Pollution Control Committee",
        "Institute for Planetary Climate Care",
        "International Panel for Climate Conservation"
      ],
      c: 0 // a
    },
    {
      q: "Which of these is a carbon sink?",
      a: [
        "Forests",
        "Coal mines",
        "Oil refineries",
        "Cement factories"
      ],
      c: 0 // a
    },
    {
      q: "What is the main cause of the ozone hole?",
      a: [
        "CFCs (Chlorofluorocarbons)",
        "Carbon dioxide",
        "Methane",
        "Water vapor"
      ],
      c: 2 // c
    },
    {
      q: "Which renewable energy source uses heat from within the Earth?",
      a: [
        "Geothermal",
        "Hydroelectric",
        "Wind",
        "Biomass"
      ],
      c: 0 // a
    },
    {
      q: "What is the Keeling Curve?",
      a: [
        "Graph showing rising CO₂ levels",
        "Sea level rise measurement",
        "Global temperature record",
        "Ice melt tracking"
      ],
      c: 0 // a
    }
  ],
  
  pollution: [
    {
      q: "Which type of pollution causes the most human deaths worldwide?",
      a: [
        "Air pollution",
        "Water pollution",
        "Soil pollution",
        "Noise pollution"
      ],
      c: 0 // a
    },
    {
      q: "What are microplastics?",
      a: [
        "Tiny plastic particles less than 5mm",
        "Biodegradable plastics",
        "Plastic recycling pellets",
        "Plastic manufacturing waste"
      ],
      c: 0 // a
    },
    {
      q: "Which river is considered the most polluted in the world?",
      a: [
        "Ganges River",
        "Nile River",
        "Amazon River",
        "Yangtze River"
      ],
      c: 1 // b
    },
    {
      q: "What is the Great Pacific Garbage Patch?",
      a: [
        "A massive collection of marine debris",
        "A polluted fishing area",
        "An oil spill location",
        "A toxic algae bloom"
      ],
      c: 0 // a
    },
    {
      q: "Which air pollutant causes acid rain?",
      a: [
        "Sulfur dioxide",
        "Carbon monoxide",
        "Ozone",
        "Particulate matter"
      ],
      c: 0 // a
    },
    {
      q: "What is eutrophication?",
      a: [
        "Excess nutrients causing algae blooms",
        "Water turning acidic",
        "Oil spill contamination",
        "Heavy metal accumulation"
      ],
      c: 0 // a
    },
    {
      q: "Which plastic item is most commonly found in ocean pollution?",
      a: [
        "Fishing nets",
        "Plastic bags",
        "Plastic bottles",
        "Food wrappers"
      ],
      c: 3 // d
    },
    {
      q: "What does PM2.5 refer to?",
      a: [
        "Fine particulate matter 2.5 micrometers or smaller",
        "Pollution measurement at 2.5 meters height",
        "Water pollution index",
        "Noise pollution level"
      ],
      c: 0 // a
    },
    {
      q: "Which heavy metal causes Minamata disease?",
      a: [
        "Mercury",
        "Lead",
        "Cadmium",
        "Arsenic"
      ],
      c: 0 // a
    },
    {
      q: "What is light pollution?",
      a: [
        "Excessive artificial light",
        "Light from pollution fires",
        "Reflected pollution light",
        "Natural light disruption"
      ],
      c: 0 // a
    },
    {
      q: "Which chemical was responsible for the Bhopal disaster?",
      a: [
        "Methyl isocyanate",
        "Cyanide",
        "Dioxin",
        "PCB"
      ],
      c: 2 // c
    },
    {
      q: "What is bioremediation?",
      a: [
        "Using organisms to clean pollution",
        "Chemical treatment of waste",
        "Physical removal of pollutants",
        "Burning waste at high temperatures"
      ],
      c: 0 // a
    },
    {
      q: "Which pollutant causes 'blue baby syndrome'?",
      a: [
        "Nitrates in water",
        "Lead in paint",
        "Mercury in fish",
        "Arsenic in soil"
      ],
      c: 0 // a
    },
    {
      q: "What is thermal pollution?",
      a: [
        "Discharge of heated water into water bodies",
        "Pollution causing temperature rise",
        "Heat from industrial processes",
        "Global warming effects"
      ],
      c: 1 // b
    },
    {
      q: "Which gas is primarily responsible for indoor air pollution from cooking?",
      a: [
        "Carbon monoxide",
        "Methane",
        "Ozone",
        "Radon"
      ],
      c: 0 // a
    },
    {
      q: "What does DDT stand for?",
      a: [
        "Dichlorodiphenyltrichloroethane",
        "Dioxin Derivative Toxin",
        "Dangerous Developmental Toxin",
        "Degradable Detergent Type"
      ],
      c: 0 // a
    },
    {
      q: "Which pollution type affects whales and dolphins most?",
      a: [
        "Noise pollution",
        "Plastic pollution",
        "Chemical pollution",
        "Oil pollution"
      ],
      c: 0 // a
    },
    {
      q: "What is the main source of ocean plastic pollution?",
      a: [
        "Land-based sources (rivers, coastline)",
        "Ships and boats",
        "Offshore drilling",
        "Natural sources"
      ],
      c: 0 // a
    },
    {
      q: "Which country has the world's worst air pollution?",
      a: [
        "Bangladesh",
        "China",
        "India",
        "Pakistan"
      ],
      c: 2 // c
    },
    {
      q: "What is smog?",
      a: [
        "Smoke + fog air pollution",
        "Soil contamination",
        "Water pollution foam",
        "Industrial smoke"
      ],
      c: 0 // a
    }
  ],
  
  recycling: [
    {
      q: "Which material takes the longest to decompose in a landfill?",
      a: [
        "Glass",
        "Plastic",
        "Paper",
        "Aluminum"
      ],
      c: 0 // a
    },
    {
      q: "What does the recycling symbol with three arrows represent?",
      a: [
        "Reduce, Reuse, Recycle",
        "Collect, Process, Manufacture",
        "Paper, Plastic, Glass",
        "Home, Factory, Store"
      ],
      c: 0 // a
    },
    {
      q: "Which plastic recycling number indicates PET (polyethylene terephthalate)?",
      a: [
        "1",
        "2",
        "3",
        "4"
      ],
      c: 1 // b
    },
    {
      q: "What is composting?",
      a: [
        "Decomposing organic waste into fertilizer",
        "Burning waste for energy",
        "Melting plastic for reuse",
        "Sorting recyclables"
      ],
      c: 0 // a
    },
    {
      q: "Which item is NOT typically accepted in curbside recycling?",
      a: [
        "Pizza boxes with grease stains",
        "Clean glass bottles",
        "Aluminum cans",
        "Newspapers"
      ],
      c: 0 // a
    },
    {
      q: "What percentage of plastic ever produced has been recycled?",
      a: [
        "Less than 10%",
        "About 25%",
        "Around 50%",
        "Over 75%"
      ],
      c: 2 // c
    },
    {
      q: "Which country recycles the highest percentage of its waste?",
      a: [
        "Germany",
        "Sweden",
        "Japan",
        "South Korea"
      ],
      c: 1 // b
    },
    {
      q: "What is upcycling?",
      a: [
        "Turning waste into higher-value products",
        "Basic recycling processes",
        "Downcycling materials",
        "Composting at home"
      ],
      c: 0 // a
    },
    {
      q: "Which material is infinitely recyclable without quality loss?",
      a: [
        "Aluminum",
        "Plastic",
        "Paper",
        "Glass"
      ],
      c: 3 // d
    },
    {
      q: "What does EPR stand for in recycling?",
      a: [
        "Extended Producer Responsibility",
        "Environmental Protection Recycling",
        "Eco-Friendly Product Recovery",
        "Efficient Plastic Reuse"
      ],
      c: 0 // a
    },
    {
      q: "Which item should never be put in recycling bins?",
      a: [
        "Batteries",
        "Clean cardboard",
        "Metal cans",
        "Plastic bottles"
      ],
      c: 2 // c
    },
    {
      q: "What is wishcycling?",
      a: [
        "Putting non-recyclables in recycling hoping they'll be recycled",
        "Wishing for better recycling facilities",
        "Recycling only certain items",
        "Hoping recycled items get reused"
      ],
      c: 0 // a
    },
    {
      q: "How many times can paper typically be recycled?",
      a: [
        "5-7 times",
        "1-2 times",
        "10-12 times",
        "Unlimited times"
      ],
      c: 0 // a
    },
    {
      q: "What is the main benefit of recycling aluminum?",
      a: [
        "Saves 95% of energy compared to new production",
        "Creates better quality aluminum",
        "It's easier than other materials",
        "No sorting required"
      ],
      c: 0 // a
    },
    {
      q: "Which plastic is most commonly recycled?",
      a: [
        "PET (plastic bottles)",
        "PVC (pipes)",
        "Polystyrene (foam)",
        "LDPE (plastic bags)"
      ],
      c: 1 // b
    },
    {
      q: "What does MRF stand for?",
      a: [
        "Materials Recovery Facility",
        "Municipal Recycling Factory",
        "Mixed Resource Facility",
        "Main Recycling Facility"
      ],
      c: 0 // a
    },
    {
      q: "Which country invented the first curbside recycling program?",
      a: [
        "United States",
        "Germany",
        "Japan",
        "Sweden"
      ],
      c: 1 // b
    },
    {
      q: "What is the circular economy?",
      a: [
        "Eliminating waste through continual use of resources",
        "Recycling everything possible",
        "Using only renewable resources",
        "Trading recycled materials globally"
      ],
      c: 3 // d
    },
    {
      q: "Which city has the highest recycling rate in the world?",
      a: [
        "San Francisco, USA",
        "Tokyo, Japan",
        "Berlin, Germany",
        "Seoul, South Korea"
      ],
      c: 0 // a
    },
    {
      q: "What percentage of electronic waste gets recycled globally?",
      a: [
        "Less than 20%",
        "About 40%",
        "Around 60%",
        "Over 80%"
      ],
      c: 2 // c
    }
  ],
  
  biodiversity: [
    {
      q: "How many known species are there on Earth?",
      a: [
        "About 1.5 million",
        "About 8.7 million",
        "About 500,000",
        "About 50 million"
      ],
      c: 1 // b
    },
    {
      q: "Which habitat has the highest biodiversity?",
      a: [
        "Tropical rainforests",
        "Coral reefs",
        "Savannas",
        "Temperate forests"
      ],
      c: 0 // a
    },
    {
      q: "What does IUCN stand for?",
      a: [
        "International Union for Conservation of Nature",
        "International United Conservation Network",
        "Institute for Understanding Climate Nature",
        "International Union of Conservation Needs"
      ],
      c: 0 // a
    },
    {
      q: "Which is the most biodiverse country in the world?",
      a: [
        "Brazil",
        "Indonesia",
        "Colombia",
        "China"
      ],
      c: 2 // c
    },
    {
      q: "What is an endemic species?",
      a: [
        "Species found only in one specific location",
        "Species that migrate seasonally",
        "Species that adapt easily",
        "Species found worldwide"
      ],
      c: 0 // a
    },
    {
      q: "Which group of animals is most threatened with extinction?",
      a: [
        "Amphibians",
        "Birds",
        "Mammals",
        "Reptiles"
      ],
      c: 0 // a
    },
    {
      q: "What is the main cause of biodiversity loss?",
      a: [
        "Habitat destruction",
        "Climate change",
        "Pollution",
        "Overhunting"
      ],
      c: 0 // a
    },
    {
      q: "How many mass extinctions has Earth experienced?",
      a: [
        "5",
        "3",
        "7",
        "10"
      ],
      c: 0 // a
    },
    {
      q: "What is a biodiversity hotspot?",
      a: [
        "Region with many endemic species facing threat",
        "Area with highest species count",
        "Place where new species are discovered",
        "Protected natural reserve"
      ],
      c: 1 // b
    },
    {
      q: "Which animal is a keystone species?",
      a: [
        "Sea otter",
        "Panda",
        "Tiger",
        "Elephant"
      ],
      c: 3 // d
    },
    {
      q: "What percentage of insect species are declining?",
      a: [
        "Over 40%",
        "Less than 10%",
        "About 25%",
        "Exactly 50%"
      ],
      c: 0 // a
    },
    {
      q: "Which treaty protects endangered species from international trade?",
      a: [
        "CITES",
        "CBD",
        "UNFCCC",
        "Ramsar"
      ],
      c: 2 // c
    },
    {
      q: "What is the current rate of species extinction compared to natural rate?",
      a: [
        "100-1000 times higher",
        "About the same",
        "10-50 times higher",
        "Slightly lower"
      ],
      c: 0 // a
    },
    {
      q: "Which is the world's most trafficked mammal?",
      a: [
        "Pangolin",
        "Rhino",
        "Elephant",
        "Tiger"
      ],
      c: 0 // a
    },
    {
      q: "What does CBD stand for in conservation?",
      a: [
        "Convention on Biological Diversity",
        "Conservation Biodiversity Directive",
        "Center for Biological Diversity",
        "Committee for Biodiversity Development"
      ],
      c: 1 // b
    },
    {
      q: "Which coral reef system is the largest in the world?",
      a: [
        "Great Barrier Reef",
        "Mesoamerican Reef",
        "Red Sea Coral Reef",
        "New Caledonia Barrier Reef"
      ],
      c: 0 // a
    },
    {
      q: "What percentage of the world's plants are used in medicine?",
      a: [
        "About 25%",
        "Less than 5%",
        "Over 50%",
        "Nearly 75%"
      ],
      c: 2 // c
    },
    {
      q: "Which animal went extinct in 2016?",
      a: [
        "Bramble Cay melomys (rodent)",
        "Dodo bird",
        "Passenger pigeon",
        "Tasmanian tiger"
      ],
      c: 0 // a
    },
    {
      q: "What is genetic diversity?",
      a: [
        "Variety of genes within a species",
        "Number of different species",
        "Different ecosystems in an area",
        "Variety of plant species"
      ],
      c: 0 // a
    },
    {
      q: "Which country has the most UNESCO World Heritage natural sites?",
      a: [
        "China",
        "United States",
        "Australia",
        "Brazil"
      ],
      c: 3 // d
    }
  ]
};

const domain = localStorage.getItem("quizDomain");
const data = quizzes[domain];

let index = 0;
let score = 0;
let wrong = 0;
let unattempted = 0;
let locked = false;
let timerInterval = null;
let answerSelected = false;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const resultEl = document.getElementById("result");
const timerEl = document.getElementById("timer");

// Initialize total questions display
if (totalQuestionsSpan) {
  totalQuestionsSpan.innerText = data.length;
}

function startTimer() {
  let timeLeft = 20;
  timerEl.innerText = timeLeft;
  answerSelected = false;
  
  // Remove warning class initially
  if (clockWrapper) {
    clockWrapper.classList.remove('warning');
  }
  
  timerInterval = setInterval(() => {
    timeLeft--;
    timerEl.innerText = timeLeft;
    
    // Add warning class for last 2 seconds
    if (timeLeft <= 2 && clockWrapper) {
      clockWrapper.classList.add('warning');
    }
    
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      if (!locked && !answerSelected) {
        // Time's up - no answer selected
        locked = true;
        unattempted++;
        
        // Update score display
        if (currentScoreSpan) {
          currentScoreSpan.innerText = score;
        }
        
        // Highlight the correct answer
        if (optionsEl.children[data[index].c]) {
          optionsEl.children[data[index].c].style.background = "green";
        }
        
        setTimeout(() => {
          nextQuestion();
        }, 800);
      }
    }
  }, 1000);
}

function loadQuestion() {
  // Clear any existing timer
  if (timerInterval) {
    clearInterval(timerInterval);
  }
  
  locked = false;
  answerSelected = false;
  questionEl.innerText = data[index].q;
  optionsEl.innerHTML = "";
  
  // Reset timer display
  timerEl.innerText = "5";
  if (clockWrapper) {
    clockWrapper.classList.remove('warning');
  }
  
  // Update question counter
  if (currentQuestionSpan) {
    currentQuestionSpan.innerText = index + 1;
  }
  
  // Start timer for new question
  startTimer();

  data[index].a.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.innerText = opt;
    btn.setAttribute('data-option', String.fromCharCode(65 + i)); // A, B, C, D
    btn.onclick = () => selectAnswer(btn, i);
    optionsEl.appendChild(btn);
  });
}

function selectAnswer(btn, selected) {
  if (locked || answerSelected) return;
  
  // Clear the timer since answer was selected
  clearInterval(timerInterval);
  
  locked = true;
  answerSelected = true;

  if (selected === data[index].c) {
    btn.style.background = "green";
    score += 1;
  } else {
    btn.style.background = "red";
    if (optionsEl.children[data[index].c]) {
      optionsEl.children[data[index].c].style.background = "green";
    }
    wrong += 1;
  }
  
  // Update score display
  if (currentScoreSpan) {
    currentScoreSpan.innerText = score;
  }

  setTimeout(() => {
    nextQuestion();
  }, 800);
}

function nextQuestion() {
  index++;
  if (index < data.length) {
    loadQuestion();
  } else {
    finishQuiz();
  }
}

async function finishQuiz() {
  // Clear any running timer
  if (timerInterval) {
    clearInterval(timerInterval);
  }
  
  // Hide timer and other UI elements
  const timerContainer = document.querySelector('.timer-container');
  const questionCounter = document.querySelector('.question-counter');
  const scoreDisplay = document.querySelector('.score-display');
  
  if (timerContainer) timerContainer.style.display = "none";
  if (questionCounter) questionCounter.style.display = "none";
  if (scoreDisplay) scoreDisplay.style.display = "none";
  
  questionEl.style.display = "none";
  optionsEl.style.display = "none";
  resultEl.style.display = "block";
  
  // Display detailed results
  document.getElementById("finalScore").innerText = score;
  document.getElementById("correctCount").innerText = score;
  document.getElementById("wrongCount").innerText = wrong;
  document.getElementById("unattemptedCount").innerText = unattempted;
  document.getElementById("totalQuestions").innerText = data.length;
  
  // Calculate and display percentage
  const percentage = Math.round((score / data.length) * 100);
  if (scorePercentage) {
    scorePercentage.innerText = percentage + '%';
  }
  if (scoreBar) {
    scoreBar.style.width = percentage + '%';
  }

  // Parse currentUser properly
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!currentUser) {
    alert("User not logged in");
    return;
  }

  try {
    const res = await fetch("http://127.0.0.1:8000/quiz/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: currentUser.username,
        domain: domain,
        score: score
      })
    });

    const responseData = await res.json();

    if (!res.ok) {
      alert(responseData.detail || "Quiz submit failed");
      return;
    }

    // Refresh user after quiz
    await refreshUser();

    alert("Quiz completed!");
  } catch (error) {
    console.error("Error submitting quiz:", error);
    alert("Failed to submit quiz. Please check your connection.");
  }
}

async function refreshUser() {
  const localUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!localUser) return;

  try {
    const res = await fetch(`http://127.0.0.1:8000/user/${localUser.username}`);
    const updatedUser = await res.json();
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));
  } catch (error) {
    console.error("Error refreshing user:", error);
  }
}

function goDashboard() {
  window.location.href = "dashboard.html";
}

// Start the quiz
loadQuestion();