let RAZORPAY_KEY_ID = "";

fetch("/api/config")
  .then((res) => res.json())
  .then((data) => {
    RAZORPAY_KEY_ID = data.razorpayKey;
  });

let currentLang = "ml";
let userData = { name: "", dob: "", gender: "Male" };

let freeUsed = localStorage.getItem("astro_free_used") === "true";
let usedFreeQuestionId = localStorage.getItem("astro_free_qid") || null;
let unlockedAll = localStorage.getItem("astro_unlocked_all") === "true";

let activeQuestionId = null;
let cachedAnswers = {};

const content = {
  ml: {
    langBtn: "English",
    heroTitle: "നിങ്ങളുടെ കോസ്മിക് വൈബ് അറിയാം 🔮",
    heroSub: "പേരും ജനനത്തീയതിയും നൽകൂ, നിങ്ങളുടെ രഹസ്യങ്ങൾ AI വെളിപ്പെടുത്തും.",
    labelName: "നിങ്ങളുടെ പേര്",
    placeholderName: "ഉദാ: അർജുൻ / ദിയ",
    labelDob: "ജനനത്തീയതി (DOB)",
    labelGender: "ലിംഗം (Gender)",
    genderMale: "Male (പുരുഷൻ)",
    genderFemale: "Female (സ്ത്രീ)",
    startBtn: "എന്റെ ഭാവി പരിശോധിക്കൂ ✨",
    editBtn: "മാറ്റുക",
    freeHeading: "🎁 സൗജന്യ ചോദ്യങ്ങൾ (ഏതെങ്കിലും ഒരെണ്ണം തിരഞ്ഞെടുക്കൂ)",
    freeSub: "ഒരെണ്ണം മാത്രമേ സൗജന്യമായി തുറക്കാൻ കഴിയൂ!",
    paidHeading: "🔒 പ്രീമിയം രഹസ്യങ്ങൾ (എല്ലാ ചോദ്യങ്ങൾക്കും കൂടി ആകെ ₹11 മാത്രം)",
    unlockBtn: "₹11 (Total) നൽകി എല്ലാം ഒരുമിച്ച് തുറക്കൂ 🔓",
    unlockedBadge: "✅ എല്ലാം അൺലോക്ക് ചെയ്തു!",
    lockedTag: "🔒 ലോക്ക്ഡ്",
    loading: "✨ AI നിങ്ങളുടെ നക്ഷത്രങ്ങൾ വായിക്കുന്നു...",
    freeQuestions: [
      { id: "f1", text: "നിങ്ങളെ ആരെങ്കിലും നിങ്ങൾ അറിയാതെ പ്രണയിക്കുന്നുണ്ടോ?" },
      { id: "f2", text: "നിങ്ങളുടെ ഇപ്പോഴത്തെ അവസ്ഥ (Happy or Not Happy)?" },
      { id: "f3", text: "എന്റെ സ്വഭാവത്തിലെ ഏറ്റവും വലിയ പ്രത്യേകത എന്താണ്?" }
    ],
    paidQuestions: [
      { id: "p1", text: "എന്റെ പങ്കാളിയുടെ പേര് എന്തായിരിക്കും? (ആദ്യാക്ഷരം)" },
      { id: "p2", text: "എന്റെ കല്യാണം (Marriage) എപ്പോൾ നടക്കും?" },
      { id: "p3", text: "ഞാൻ എപ്പോൾ കമ്മിറ്റഡ് (Committed) ആകും?" },
      { id: "p4", text: "ഞാൻ എത്രാം വയസ്സിൽ ലൈഫിൽ സെറ്റിൽഡ് (Settled) ആകും?" },
      { id: "p5", text: "എനിക്ക് പറ്റിയ ജോലി അല്ലെങ്കിൽ ബിസിനസ്സ് ഏതാണ്?" },
      { id: "p6", text: "എന്റെ ജീവിതത്തിലെ ഏറ്റവും വലിയ ഭാഗ്യസമയം (Lucky Era) എപ്പോഴാണ്?" },
      { id: "p7", text: "എന്റെ കൂട്ടുകാരിൽ ആരെയാണ് ഞാൻ ഏറ്റവും കൂടുതൽ സൂക്ഷിക്കേണ്ടത്?" }
    ]
  },
  en: {
    langBtn: "മലയാളം",
    heroTitle: "Decode Your Cosmic Vibe 🔮",
    heroSub: "Enter your name & DOB, let AI reveal your hidden truths.",
    labelName: "Your Name",
    placeholderName: "e.g., Arjun / Diya",
    labelDob: "Date of Birth (DOB)",
    labelGender: "Gender",
    genderMale: "Male",
    genderFemale: "Female",
    startBtn: "Decode My Vibe ✨",
    editBtn: "Edit",
    freeHeading: "🎁 Free Vibe Check (Pick Any 1)",
    freeSub: "You can only unlock ONE question for free!",
    paidHeading: "🔒 Premium Secrets (Total ₹11 Only for All Questions)",
    unlockBtn: "Unlock Everything for ₹11 Total 🔓",
    unlockedBadge: "✅ All Secrets Unlocked!",
    lockedTag: "🔒 Locked",
    loading: "✨ AI is reading your cosmic chart...",
    freeQuestions: [
      { id: "f1", text: "Does someone secretly have a crush on you?" },
      { id: "f2", text: "Your current emotional state: Happy or Not Happy?" },
      { id: "f3", text: "What is the biggest unique trait in my personality?" }
    ],
    paidQuestions: [
      { id: "p1", text: "What will my future partner's name/initial be?" },
      { id: "p2", text: "When will my marriage happen?" },
      { id: "p3", text: "When will I get committed in a relationship?" },
      { id: "p4", text: "At what age will I get settled in life?" },
      { id: "p5", text: "Which job or business is best suited for me?" },
      { id: "p6", text: "When is my biggest lucky era starting?" },
      { id: "p7", text: "Who in my friend circle should I be most careful about?" }
    ]
  }
};
function updateLanguageUI() {
  const t = content[currentLang];
  document.getElementById("langToggle").innerText = t.langBtn;
  document.getElementById("heroTitle").innerText = t.heroTitle;
  document.getElementById("heroSub").innerText = t.heroSub;
  document.getElementById("labelName").innerText = t.labelName;
  document.getElementById("userName").placeholder = t.placeholderName;
  document.getElementById("labelDob").innerText = t.labelDob;
  document.getElementById("labelGender").innerText = t.labelGender;
  document.getElementById("genderMale").innerText = t.genderMale;
  document.getElementById("genderFemale").innerText = t.genderFemale;
  document.getElementById("startBtn").innerText = t.startBtn;
  document.getElementById("editBtn").innerText = t.editBtn;
  document.getElementById("freeHeading").innerText = t.freeHeading;
  document.getElementById("freeSub").innerText = t.freeSub;
  document.getElementById("paidHeading").innerText = t.paidHeading;
  
  const unlockBtn = document.getElementById("unlockAllBtn");
  if (unlockedAll) {
    unlockBtn.innerText = t.unlockedBadge;
    unlockBtn.disabled = true;
  } else {
    unlockBtn.innerText = t.unlockBtn;
  }

  renderQuestions();
}

document.getElementById("langToggle").addEventListener("click", () => {
  currentLang = currentLang === "ml" ? "en" : "ml";
  cachedAnswers = {};
  document.getElementById("answerBox").classList.add("hidden");
  updateLanguageUI();
});

document.getElementById("astroForm").addEventListener("submit", (e) => {
  e.preventDefault();
  userData.name = document.getElementById("userName").value.trim();
  userData.dob = document.getElementById("userDob").value;
  userData.gender = document.querySelector('input[name="gender"]:checked').value;

  document.getElementById("displayUserInfo").innerText = `${userData.name} • ${userData.dob} • ${userData.gender}`;
  document.getElementById("inputSection").classList.add("hidden");
  document.getElementById("decodeSection").classList.remove("hidden");
  renderQuestions();
});

document.getElementById("editBtn").addEventListener("click", () => {
  document.getElementById("decodeSection").classList.add("hidden");
  document.getElementById("inputSection").classList.remove("hidden");
  document.getElementById("answerBox").classList.add("hidden");
});

function renderQuestions() {
  const t = content[currentLang];
  const freeGrid = document.getElementById("freeQuestionsGrid");
  const paidGrid = document.getElementById("paidQuestionsGrid");
  freeGrid.innerHTML = "";
  paidGrid.innerHTML = "";

  t.freeQuestions.forEach((q) => {
    const isUnlocked = unlockedAll || !freeUsed || usedFreeQuestionId === q.id;
    const btn = document.createElement("button");
    btn.className = `q-card ${!isUnlocked ? "locked" : ""} ${activeQuestionId === q.id ? "active" : ""}`;
    btn.innerHTML = `<span>${q.text}</span><span>${isUnlocked ? "✨" : t.lockedTag}</span>`;
    btn.onclick = () => handleQuestionClick(q, true, isUnlocked);
    freeGrid.appendChild(btn);
  });

  t.paidQuestions.forEach((q) => {
    const btn = document.createElement("button");
    btn.className = `q-card ${!unlockedAll ? "locked" : ""} ${activeQuestionId === q.id ? "active" : ""}`;
    btn.innerHTML = `<span>${q.text}</span><span>${unlockedAll ? "✨" : t.lockedTag}</span>`;
    btn.onclick = () => handleQuestionClick(q, false, unlockedAll);
    paidGrid.appendChild(btn);
  });
}

async function handleQuestionClick(questionObj, isFreeCategory, isAllowed) {
  if (!isAllowed) {
    triggerRazorpayPayment();
    return;
  }

  if (isFreeCategory && !freeUsed && !unlockedAll) {
    freeUsed = true;
    usedFreeQuestionId = questionObj.id;
    localStorage.setItem("astro_free_used", "true");
    localStorage.setItem("astro_free_qid", questionObj.id);
    activeQuestionId = questionObj.id;
    renderQuestions();
  } else {
    activeQuestionId = questionObj.id;
    renderQuestions();
  }

  const answerBox = document.getElementById("answerBox");
  const loader = document.getElementById("loader");
  const answerText = document.getElementById("answerText");
  const activeTitle = document.getElementById("activeQuestionTitle");

  answerBox.classList.remove("hidden");
  activeTitle.innerText = questionObj.text;
  answerBox.scrollIntoView({ behavior: "smooth", block: "nearest" });

  const cacheKey = `${currentLang}_${questionObj.id}`;
  if (cachedAnswers[cacheKey]) {
    loader.classList.add("hidden");
    answerText.innerText = cachedAnswers[cacheKey];
    return;
  }

  loader.innerText = content[currentLang].loading;
  loader.classList.remove("hidden");
  answerText.innerText = "";

  try {
    const response = await fetch("/api/decode", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: userData.name,
        dob: userData.dob,
        gender: userData.gender,
        question: questionObj.text,
        lang: currentLang
      })
    });

    const data = await response.json();
    loader.classList.add("hidden");

    if (data.answer) {
      cachedAnswers[cacheKey] = data.answer;
      answerText.innerText = data.answer;
    } else {
      answerText.innerText = "Error: " + (data.error || "Unknown error");
    }
  } catch (err) {
    loader.classList.add("hidden");
    answerText.innerText = "Network error: " + err.message;
  }
}

document.getElementById("unlockAllBtn").addEventListener("click", triggerRazorpayPayment);

async function triggerRazorpayPayment() {
  if (unlockedAll) return;

  if (typeof Razorpay === "undefined") {
    await new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = ["https:/", "/checkout.", "razorpay.com", "/v1/checkout.js"].join("");
      s.onload = resolve;
      document.head.appendChild(s);
    });
  }

  if (!RAZORPAY_KEY_ID) {
    try {
      const res = await fetch("/api/config");
      const data = await res.json();
      RAZORPAY_KEY_ID = data.razorpayKey;
    } catch (e) {
      alert("Payment config error. Please refresh.");
      return;
    }
  }

  if (!RAZORPAY_KEY_ID) {
    alert("Razorpay Key not found! Check Vercel Environment Variables.");
    return;
  }

  const options = {
    key: RAZORPAY_KEY_ID,
    amount: 1100,
    currency: "INR",
    name: "Astro-Decode",
    description: "Total ₹11 - Unlock All 9 Cosmic Secrets",
    prefill: {
      name: userData.name || "User",
      email: "user@astrodecode.in",
      contact: "9847012345"
    },
    theme: { color: "#8b5cf6" },
    handler: function (response) {
      if (response.razorpay_payment_id) {
        unlockedAll = true;
        localStorage.setItem("astro_unlocked_all", "true");
        updateLanguageUI();
        alert(currentLang === "ml" ? "🎉 പേയ്മെന്റ് വിജയിച്ചു! എല്ലാ ചോദ്യങ്ങളും അൺലോക്ക് ആയി." : "🎉 Payment Successful! All questions unlocked.");
      }
    }
  };

  const rzp = new Razorpay(options);
  rzp.open();
}

updateLanguageUI();
