const modalBackdrop = document.getElementById("modalBackdrop");
const closeBtn = document.getElementById("closeModalBtn");
const openLetter = document.getElementById("openLetter");
const readBtn = document.getElementById("readBtn");
const letterText = document.getElementById("letterText");

// ✅ ข้อความจดหมาย
const MESSAGE = `
วันนี้วันครบรอบอีกเดือนของเราแย้วน้าาา 🦮💖
อยู่ด้วยกันมาเพิ่มตั้ง 1 เดือนแน่ะ เดือนนี้สาหัสสำหรับเค้ามากๆเลย เดือนต่อไปช่วยรักเค้าต่อไปก่อนน้า ช่วยใจเย็นกับเค้าขึ้นอีกสักนิดนะอั่ยอ้วน เค้าอาจจะไม่ค่อยพูดเวลาน้อยใจ แต่เค้าแค่กลัวเธอไม่รักน่ะ ไหนๆก็อยู่ด้วยกันมาถึงตอนนี้อยู่ไปเรื่อยๆก่อนนะ เค้ารักที่รักที่สุดเลย🥹💖
`;

// 🔓 เปิด modal
function openModal(){
  letterText.textContent = MESSAGE.trim();
  modalBackdrop.style.display = "flex";
}

// ❌ ปิด modal
function closeModal(){
  modalBackdrop.style.display = "none";
}

// ===== EVENTS =====
if(openLetter){
  openLetter.addEventListener("click", openModal);
}

if(readBtn){
  readBtn.addEventListener("click", openModal);
}

if(closeBtn){
  closeBtn.addEventListener("click", closeModal);
}

// กดพื้นหลังเพื่อปิด
modalBackdrop.addEventListener("click", (e)=>{
  if(e.target === modalBackdrop){
    closeModal();
  }
});
