document.addEventListener("DOMContentLoaded", () => {
  const analyzeButton = document.getElementById("analyze-btn");
  const resultBox = document.getElementById("result-box");
  const codeInput = document.getElementById("code-input");

  analyzeButton.addEventListener("click", async () => {
    resultBox.innerText = "جاري تحليل الكود...";

    const code = codeInput.value.trim();
    if (!code) {
      resultBox.innerText = "الرجاء كتابة كود أولًا!";
      return;
    }

    try {
      const response = await fetch("https://seeker-kce1.onrender.com", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });

      const data = await response.json();

      if (data.result) {
        resultBox.innerHTML = data.result.replace(/\n/g, "<br>");
      } else {
        resultBox.innerText = "ما وصلني رد من السيرفر.";
      }

    } catch (error) {
      console.error(error);
      resultBox.innerText = "حدث خطأ أثناء الاتصال بالسيرفر.";
    }
  });
});