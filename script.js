// PayLink demo sozlamalari.
// Haqiqiy to‘lovni ulashdan oldin provayder bilan shartnoma/API kerak bo‘ladi.
const PAYLINK_CONFIG = {
  amount: 100000, // To‘lov summasini so‘mda o‘zgartiring
  recipient: "PayLink foydalanuvchisi"
};

const amountElement = document.getElementById("amount");
const recipientElement = document.getElementById("recipient");
const payButton = document.getElementById("payButton");
const notice = document.getElementById("notice");

amountElement.textContent = new Intl.NumberFormat("uz-UZ").format(PAYLINK_CONFIG.amount);
recipientElement.textContent = PAYLINK_CONFIG.recipient;
document.getElementById("year").textContent = new Date().getFullYear();

payButton.addEventListener("click", () => {
  notice.innerHTML = `
    <span class="notice-icon">i</span>
    <p><strong>Demo rejim.</strong> To‘lov hozircha amalga oshirilmadi. Keyingi bosqichda Click/Payme yoki bankning rasmiy to‘lov API manzilini ulaymiz.</p>
  `;
  notice.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
