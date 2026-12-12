// Show the clicked folder and hide the others
function openFolder(folderName, clickedBtn) {
  const allFolders = document.querySelectorAll(".folder-box");
  const allStars = document.querySelectorAll(".star-item");
  const selectedFolder = document.getElementById(folderName);

  const isAlreadyOpen = selectedFolder && selectedFolder.style.display === "block";

// Hide all folders first and reset star active state
  for (let i = 0; i < allFolders.length; i++) {
    allFolders[i].style.display = "none";
  }
  for (let i = 0; i < allStars.length; i++) {
    allStars[i].classList.remove("active");
  }

  // Show only the one that was clicked (unless it was already open)
  if (selectedFolder && !isAlreadyOpen) {
    selectedFolder.style.display = "block";
    selectedFolder.scrollIntoView({ behavior: "smooth", block: "nearest" });
    if (clickedBtn) {
      clickedBtn.classList.add("active");
    }
  }
}

function goToSection(sectionId) {
  const hello = document.getElementById("hello");
  const content = document.getElementById("PFcontent");

  if (sectionId === "bio" || sectionId === "files") {
    if (hello) {
      hello.style.display = "none";
    }
    if (content) {
      content.style.display = "block";
    }
  }

  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior: "smooth" });
  }
}

function goToHome() {
  const hello = document.getElementById("hello");
  const content = document.getElementById("PFcontent");

  if (content) {
    content.style.display = "none";
  }
  if (hello) {
    hello.style.display = "block";
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}


// Simple English <-> Arabic switch for main headings
const langbtn = document.getElementById("langbtn");
let isArabic = false;

const textMap = [
  { selector: "header h2", en: "Doha Ahmed", ar: "ضحى أحمد" },
  { selector: "nav button:nth-child(1)", en: "Bio", ar: "نبذة" },
  { selector: "nav button:nth-child(2)", en: "Content", ar: "المحتوى" },
  { selector: "nav button:nth-child(3)", en: "Contact", ar: "للتواصل" },
  { selector: "nav button:nth-child(4)", en: "Home", ar: "الرئيسية" },
  { selector: "#hello h1", en: "Welcome to my portfolio!!", ar: "أهلاً بك في البورتفوليو الخاص بي!!" },
  { selector: "#hello .mainbtn strong", en: "Know me Better!", ar: "تعرّف علي أكثر!" },
  { selector: "#bio h2", en: "Hey there!", ar: "أهلاً بك!" },
  {
    selector: "#bio p",
    en: "I'm Doha, a Computer Science student at Shaqra University with a lifelong passion for art and design. My goal is to bridge creativity and technology merging visual design with software development to build impactful projects.",
    ar: "أنا ضحى، طالبة علوم حاسب في جامعة شقراء بشغف يمتد منذ الصغر للفن والتصميم. هدفي هو الدمج بين الإبداع والتقنية من خلال جمع التصميم البصري مع تطوير البرمجيات لبناء مشاريع مؤثرة."
  },
  { selector: "#files p", en: "Tap on each star to get more info", ar: "اضغط على كل نجمة لعرض المزيد من التفاصيل" },
  { selector: "#contact h2", en: "For Contact", ar: "للتواصل" }
];

function setLang(arabic) {
  document.body.dir = arabic ? "rtl" : "ltr";

  for (let i = 0; i < textMap.length; i++) {
    const item = textMap[i];
    const el = document.querySelector(item.selector);
    if (el) {
      el.textContent = arabic ? item.ar : item.en;
    }
  }
  if (langbtn) {
    langbtn.textContent = arabic ? "EN" : "Translate";
  }
}

if (langbtn) {
  langbtn.addEventListener("click", function () {
    isArabic = !isArabic;
    setLang(isArabic);
  });
}

function showPF() {
  const hello = document.getElementById("hello");
  const content = document.getElementById("PFcontent");
  if (hello) {
    hello.style.display = "none";
  }
  if (content) {
    content.style.display = "block";
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("nav a").forEach(function (link) {
  link.addEventListener("click", function () {
    document.getElementById("PFcontent").style.display = "block";
  });
});

