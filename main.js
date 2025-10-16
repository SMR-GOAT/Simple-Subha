// ===== إعداد الصفحة =====

// إزالة أي هوامش أو حشوات للجسم والـ HTML
document.documentElement.style.cssText = `
  margin: 0;
  padding: 0;
  height: 100%;
`;
document.body.style.cssText = `
  margin: 0;
  padding: 0;
  height: 100%;
  background-image: url('CSS/Subha.png');
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
`;

// ===== إنشاء الحاوية المركزية =====

let centerBox = document.createElement("div");
centerBox.className = "center-box";
centerBox.style.cssText = `
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  margin: auto;
  width: 90%;
  max-width: 600px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 10px;
  text-align: center;
  padding: 20px;
  backdrop-filter: blur(6px);
  background-color: rgba(0, 0, 0, 0.5);
  box-sizing: border-box;
`;
document.body.appendChild(centerBox);

// ===== إنشاء النص الرئيسي (الحالة) =====

let TheStatus = document.createElement("h1");
TheStatus.id = "Status";
TheStatus.innerText = "ابدأ التسبيح";
TheStatus.style.color = "white";
centerBox.appendChild(TheStatus);

// ===== إنشاء الزر =====

let TheButton = document.createElement("button");
TheButton.id = "Statusbtn";
TheButton.innerText = "ابدا";
TheButton.style.cssText = `
  padding: 12px 25px;
  font-size: 18px;
  background-color: yellow;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
  transition: transform 0.3s ease;
`;

// تأثير Hover على الزر
TheButton.addEventListener("mouseover", () => {
  TheButton.style.transform = "scale(1.2)";
});
TheButton.addEventListener("mouseout", () => {
  TheButton.style.transform = "scale(1)";
});

centerBox.appendChild(TheButton);

// ===== منطق التسبيح =====

let Azkar = ["سبحان الله", "الحمد لله", "الله أكبر"];

function StrtTheTasbeah() {
  let index = 0;
  let count = 1;
  let limit = 33;

  // تعطيل الزر مؤقتًا
  TheButton.disabled = true;
  TheButton.style.cursor = "not-allowed";
  TheButton.style.opacity = "0.6";

  let interval = setInterval(() => {
    TheStatus.innerText = `${Azkar[index]} ${count}`;
    count++;

    if (count > limit) {
      index++;
      count = 1;

      // التبديل بين الأذكار
      if (index >= Azkar.length) {
        clearInterval(interval);
        TheStatus.innerText = "لا إله إلا أنت سبحانك إني كنت من الظالمين";
        alert("تقبل الله منا ومنكم صالح الأعمال");

        // إعادة تفعيل الزر بعد الانتهاء
        TheButton.disabled = false;
        TheButton.style.cursor = "pointer";
        TheButton.style.opacity = "1";
      }
    }
  }, 500);
}

TheButton.onclick = StrtTheTasbeah;

// ===== إنشاء الهيدر (الدائرة العلوية) =====

let theHeader = document.createElement("header");
theHeader.innerText = "SMR";
theHeader.style.cssText = `
  display: flex;
  justify-content: center;
  align-items: center;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background-color: rgba(0, 0, 0, 0.5);
  color: white;
  font-size: 20px;
  font-weight: bold;
  position: absolute;
  top: 20px;
  left: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
`;

// تأثير Hover على الدائرة
theHeader.addEventListener("mouseover", () => {
  theHeader.style.transform = "scale(1.2)";
});
theHeader.addEventListener("mouseout", () => {
  theHeader.style.transform = "scale(1)";
});

// فتح رابط LinkedIn عند النقر
theHeader.addEventListener("click", () => {
  window.open("https://www.linkedin.com/in/smr-ali/", "_blank");
});

document.body.appendChild(theHeader);
