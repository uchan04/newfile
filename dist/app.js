const fieldset = document.querySelector("fieldset");
const submitButton = document.querySelector("button[type='button']");

const collectFormData = () => {
  const name = document.querySelector("#name").value.trim();
  const password = document.querySelector("#password").value;
  const email = document.querySelector("#email").value.trim();
  const age = document.querySelector("#age").value.trim();
  const gender = document.querySelector("input[name='gender']:checked")?.value || "선택되지 않음";
  const birthDate = document.querySelector("#date").value || "선택되지 않음";
  const national = document.querySelector("select[name='national']").value;
  const hobbies = Array.from(document.querySelectorAll("input[name='hobbies']:checked")).map(el => el.value);
  const fileInput = document.querySelector("#file");
  const fileName = fileInput.files.length > 0 ? fileInput.files[0].name : "선택된 파일 없음";

  return {
    name,
    password: password ? "●●●●" : "입력되지 않음",
    email,
    age,
    gender,
    birthDate,
    national,
    hobbies: hobbies.length ? hobbies.join(", ") : "선택된 취미 없음",
    fileName,
  };
};

const validateForm = (data) => {
  if (!data.name) {
    return "이름을 입력해 주세요.";
  }
  if (data.name.length > 3) {
    return "이름은 최대 3자까지 입력할 수 있습니다.";
  }
  if (data.email && !/^\S+@\S+\.\S+$/.test(data.email)) {
    return "올바른 이메일 주소를 입력해 주세요.";
  }
  if (data.age && !/^\d+$/.test(data.age)) {
    return "나이는 숫자로만 입력해 주세요.";
  }
  return "";
};

const renderSummary = (data) => {
  const summary = document.querySelector(".form-summary") || document.createElement("div");
  summary.className = "form-summary";
  summary.innerHTML = `
    <h3>입력 정보 확인</h3>
    <ul>
      <li><strong>이름:</strong> ${data.name || "입력되지 않음"}</li>
      <li><strong>비밀번호:</strong> ${data.password}</li>
      <li><strong>이메일:</strong> ${data.email || "입력되지 않음"}</li>
      <li><strong>나이:</strong> ${data.age || "입력되지 않음"}</li>
      <li><strong>성별:</strong> ${data.gender}</li>
      <li><strong>생년월일:</strong> ${data.birthDate}</li>
      <li><strong>국적:</strong> ${data.national}</li>
      <li><strong>취미:</strong> ${data.hobbies}</li>
      <li><strong>파일:</strong> ${data.fileName}</li>
    </ul>
  `;

  if (!document.querySelector(".form-summary")) {
    fieldset.after(summary);
  }
};

submitButton.addEventListener("click", () => {
  const formData = collectFormData();
  const validationMessage = validateForm(formData);

  if (validationMessage) {
    alert(validationMessage);
    return;
  }

  renderSummary(formData);
});
