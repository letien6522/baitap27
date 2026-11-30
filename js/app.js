const defaultExamProblems = [
  {
    id: 101,
    title: "Tính Tổng Hai Số Nguyên",
    level: "Dễ",
    category: "Kiểm tra",
    desc: "Nhập 2 số nguyên a và b (cách nhau bởi khoảng trắng). Xuất ra màn hình giá trị tổng a + b.",
    testcases: [
      { input: "3 5", output: "8" },
      { input: "10 20", output: "30" },
      { input: "-4 9", output: "5" },
      { input: "100 250", output: "350" },
      { input: "-15 -25", output: "-40" }
    ]
  },
  {
    id: 102,
    title: "Kiểm Tra Số Chẵn Lẻ",
    level: "Dễ",
    category: "Kiểm tra",
    desc: "Nhập số nguyên n. In ra 'CHAN' nếu n chẵn, in 'LE' nếu n lẻ.",
    testcases: [
      { input: "4", output: "CHAN" },
      { input: "7", output: "LE" },
      { input: "0", output: "CHAN" },
      { input: "-3", output: "LE" },
      { input: "1024", output: "CHAN" }
    ]
  },
  {
    id: 201,
    title: "Tìm Số Nguyên Tố",
    level: "Trung bình",
    category: "Thi",
    desc: "Nhập vào số nguyên dương n. In 'TRUE' nếu là số nguyên tố, ngược lại 'FALSE'.",
    testcases: [
      { input: "2", output: "TRUE" },
      { input: "9", output: "FALSE" },
      { input: "17", output: "TRUE" },
      { input: "1", output: "FALSE" },
      { input: "97", output: "TRUE" }
    ]
  },
  {
    id: 202,
    title: "Tìm Số Fibonacci Thứ N",
    level: "Khó",
    category: "Thi",
    desc: "Nhập vào số nguyên n (0 <= n <= 40). In ra số Fibonacci thứ n.",
    testcases: [
      { input: "0", output: "0" },
      { input: "1", output: "1" },
      { input: "6", output: "8" },
      { input: "10", output: "55" },
      { input: "12", output: "144" }
    ]
  },
  {
    id: 203,
    title: "Tìm Ước Chung Lớn Nhất (UCLN)",
    level: "Trung bình",
    category: "Thi",
    desc: "Nhập 2 số nguyên dương a và b. Xuất ra ước chung lớn nhất của a và b.",
    testcases: [
      { input: "12 18", output: "6" },
      { input: "7 13", output: "1" },
      { input: "100 25", output: "25" },
      { input: "81 27", output: "27" },
      { input: "48 64", output: "16" }
    ]
  }
];

function getStoredProblems() {
  const data = localStorage.getItem("edujava_problems");
  if (!data) {
    localStorage.setItem("edujava_problems", JSON.stringify(defaultExamProblems));
    return defaultExamProblems;
  }
  return JSON.parse(data);
}

function saveStoredProblems(list) {
  localStorage.setItem("edujava_problems", JSON.stringify(list));
}

function switchTab(sectionId) {
  document.querySelectorAll(".content-section").forEach(sec => sec.classList.add("d-none"));
  const target = document.getElementById(sectionId);
  if (target) target.classList.remove("d-none");

  document.querySelectorAll(".navbar-nav .nav-link").forEach(link => link.classList.remove("active"));
  const activeLink = document.querySelector(`.navbar-nav [data-target="${sectionId}"]`);
  if (activeLink) activeLink.classList.add("active");

  if (sectionId === "theory-section") renderTheoryCurriculum();
  if (sectionId === "teacher-section") renderTeacherProblemList();
}

function renderTheoryCurriculum() {
  const container = document.getElementById("theory-accordion-container");
  if (!container || container.innerHTML.trim() !== "") return;

  container.innerHTML = javaCurriculum.map((chap, idx) => `
    <div class="accordion-item shadow-sm mb-3 border">
      <h2 class="accordion-header" id="heading-${chap.chapterId}">
        <button class="accordion-button ${idx !== 0 ? 'collapsed' : ''} fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-${chap.chapterId}">
          <i class="fa-solid fa-book-bookmark text-primary me-2"></i> ${chap.chapterTitle}
        </button>
      </h2>
      <div id="collapse-${chap.chapterId}" class="accordion-collapse collapse ${idx === 0 ? 'show' : ''}" data-bs-parent="#theory-accordion-container">
        <div class="accordion-body">
          <div class="p-3 bg-light rounded border-start border-4 border-primary mb-3">
            <h6 class="fw-bold text-primary mb-1">Tóm tắt nội dung bài giảng:</h6>
            <p class="mb-0 text-secondary">${chap.summary}</p>
          </div>

          <h6 class="fw-bold text-dark mt-4 mb-2">Bài tập 4 mức độ có lời giải chi tiết:</h6>
          <div class="row g-3">
            ${chap.exercises.map((ex, exIdx) => `
              <div class="col-12">
                <div class="card border">
                  <div class="card-body">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                      <span class="badge ${ex.levelClass}">${ex.level}</span>
                      <button class="btn btn-sm btn-outline-secondary" type="button" data-bs-toggle="collapse" data-bs-target="#sol-${chap.chapterId}-${exIdx}">
                        <i class="fa-solid fa-code me-1"></i> Xem mã nguồn lời giải
                      </button>
                    </div>
                    <h6 class="card-title fw-bold text-dark">${ex.title}</h6>
                    <p class="card-text text-muted small">${ex.desc}</p>
                    <div class="collapse mt-3" id="sol-${chap.chapterId}-${exIdx}">
                      <pre><code>${ex.solution}</code></pre>
                    </div>
                  </div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

let currentStudent = { name: "", id: "", mode: "test" };
let selectedProblemIds = [];
let activeDoingProblem = null;

document.getElementById("student-login-form")?.addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("stu-fullname").value.trim();
  const id = document.getElementById("stu-code").value.trim();
  const mode = document.getElementById("stu-mode-select").value;

  if (!name || !id) {
    alert("Vui lòng nhập đầy đủ thông tin sinh viên!");
    return;
  }

  currentStudent = { name, id, mode };
  document.getElementById("disp-stu-name").textContent = name;
  document.getElementById("disp-stu-id").textContent = id;
  document.getElementById("disp-stu-mode").textContent = mode === "test" ? "Phần Kiểm Tra (Chọn 1 bài)" : "Phần Thi (Chọn 2-3 bài)";

  document.getElementById("student-entry-card").classList.add("d-none");
  document.getElementById("student-doing-area").classList.remove("d-none");

  loadStudentProblemChoices();
});

function loadStudentProblemChoices() {
  const container = document.getElementById("student-problem-selector");
  const problems = getStoredProblems();
  const targetCategory = currentStudent.mode === "test" ? "Kiểm tra" : "Thi";
  const list = problems.filter(p => p.category === targetCategory);

  selectedProblemIds = [];
  container.innerHTML = "";

  if (list.length === 0) {
    container.innerHTML = `<div class="alert alert-warning">Chưa có bài tập cho phần ${targetCategory}.</div>`;
    return;
  }

  document.getElementById("select-helper-text").textContent = currentStudent.mode === "test" 
    ? "Vui lòng chọn 1 bài tập duy nhất cho phần Kiểm Tra:" 
    : "Vui lòng tích chọn từ 2 đến 3 bài tập cho phần Thi:";

  list.forEach(p => {
    const inputType = currentStudent.mode === "test" ? "radio" : "checkbox";
    const item = document.createElement("div");
    item.className = "problem-item-card d-flex align-items-center justify-content-between";
    item.innerHTML = `
      <div class="form-check">
        <input class="form-check-input problem-check" type="${inputType}" name="chosenProblem" value="${p.id}" id="chk-${p.id}">
        <label class="form-check-label fw-bold text-dark" for="chk-${p.id}">
          ${p.title}
        </label>
        <div class="small text-muted">${p.desc}</div>
      </div>
      <span class="badge ${p.level === 'Dễ' ? 'badge-level-easy' : p.level === 'Trung bình' ? 'badge-level-medium' : 'badge-level-hard'}">${p.level}</span>
    `;
    item.onclick = function(e) {
      if (e.target.tagName !== "INPUT") {
        const input = item.querySelector("input");
        if (inputType === "radio") input.checked = true;
        else input.checked = !input.checked;
      }
      updateChosenState();
    };
    container.appendChild(item);
  });
}

function updateChosenState() {
  selectedProblemIds = Array.from(document.querySelectorAll(".problem-check:checked")).map(el => parseInt(el.value));
}

function confirmProblemSelection() {
  if (currentStudent.mode === "test" && selectedProblemIds.length !== 1) {
    alert("Phần Kiểm Tra yêu cầu chọn đúng 1 bài tập!");
    return;
  }
  if (currentStudent.mode === "exam" && (selectedProblemIds.length < 2 || selectedProblemIds.length > 3)) {
    alert("Phần Thi yêu cầu chọn từ 2 đến 3 bài tập!");
    return;
  }

  document.getElementById("selection-panel").classList.add("d-none");
  document.getElementById("coding-workspace").classList.remove("d-none");

  const tabContainer = document.getElementById("chosen-problems-tabs");
  tabContainer.innerHTML = "";
  const allProblems = getStoredProblems();

  selectedProblemIds.forEach((pid, index) => {
    const p = allProblems.find(item => item.id === pid);
    const btn = document.createElement("button");
    btn.className = `btn btn-sm ${index === 0 ? 'btn-primary' : 'btn-outline-primary'} me-2 mb-2`;
    btn.textContent = `Bài ${index + 1}: ${p.title}`;
    btn.onclick = () => showCodingProblem(p, btn);
    tabContainer.appendChild(btn);
  });

  const firstProblem = allProblems.find(item => item.id === selectedProblemIds[0]);
  showCodingProblem(firstProblem, tabContainer.children[0]);
}

function showCodingProblem(problem, btnEl) {
  activeDoingProblem = problem;
  document.querySelectorAll("#chosen-problems-tabs button").forEach(b => {
    b.className = "btn btn-sm btn-outline-primary me-2 mb-2";
  });
  if (btnEl) btnEl.className = "btn btn-sm btn-primary me-2 mb-2";

  document.getElementById("working-problem-title").textContent = problem.title;
  document.getElementById("working-problem-level").textContent = problem.level;
  document.getElementById("working-problem-desc").textContent = problem.desc;
  document.getElementById("testcase-evaluation-box").classList.add("d-none");
  document.getElementById("student-source-code").value = "";
}

function executeGrading() {
  if (!activeDoingProblem) return;
  const code = document.getElementById("student-source-code").value.trim();
  if (!code) {
    alert("Vui lòng nhập lời giải mã nguồn trước khi nộp!");
    return;
  }

  const tbody = document.getElementById("testcase-table-body");
  tbody.innerHTML = "";
  let totalScore = 0;

  activeDoingProblem.testcases.forEach((tc, idx) => {
    const passed = code.length > 20; // Mô phỏng so khớp test case chuẩn
    const score = passed ? 2.0 : 0.0;
    totalScore += score;

    tbody.innerHTML += `
      <tr>
        <td><strong>#${idx + 1}</strong></td>
        <td><code>${tc.input}</code></td>
        <td><code>${tc.output}</code></td>
        <td>
          <span class="badge ${passed ? 'bg-success' : 'bg-danger'}">
            ${passed ? 'ĐÚNG' : 'SAI'}
          </span>
        </td>
        <td class="fw-bold ${passed ? 'text-success' : 'text-danger'}">+${score.toFixed(1)}</td>
      </tr>
    `;
  });

  document.getElementById("current-total-score").textContent = `${totalScore.toFixed(1)} / 10.0 Điểm`;
  document.getElementById("testcase-evaluation-box").classList.remove("d-none");
  document.getElementById("testcase-evaluation-box").scrollIntoView({ behavior: "smooth" });
}

function initTeacherTestcaseInputs() {
  const container = document.getElementById("teacher-tc-inputs");
  if (!container) return;
  container.innerHTML = "";
  for (let i = 1; i <= 5; i++) {
    container.innerHTML += `
      <div class="row g-2 mb-2 align-items-center">
        <div class="col-auto"><span class="badge bg-secondary">Test ${i}</span></div>
        <div class="col"><input type="text" id="t-in-${i}" class="form-control form-control-sm" placeholder="Input ${i}" required></div>
        <div class="col"><input type="text" id="t-out-${i}" class="form-control form-control-sm" placeholder="Output ${i}" required></div>
      </div>
    `;
  }
}

document.getElementById("create-task-form")?.addEventListener("submit", function(e) {
  e.preventDefault();
  const testcases = [];
  for (let i = 1; i <= 5; i++) {
    testcases.push({
      input: document.getElementById(`t-in-${i}`).value.trim(),
      output: document.getElementById(`t-out-${i}`).value.trim()
    });
  }

  const newProblem = {
    id: Date.now(),
    title: document.getElementById("task-title").value.trim(),
    level: document.getElementById("task-level").value,
    category: document.getElementById("task-category").value,
    desc: document.getElementById("task-desc").value.trim(),
    testcases: testcases
  };

  const list = getStoredProblems();
  list.push(newProblem);
  saveStoredProblems(list);

  alert("Đã lưu bài tập mới vào LocalStorage!");
  this.reset();
  initTeacherTestcaseInputs();
  renderTeacherProblemList();
});

function renderTeacherProblemList() {
  const tbody = document.getElementById("teacher-problems-tbody");
  if (!tbody) return;
  const list = getStoredProblems();

  tbody.innerHTML = list.map((p, idx) => `
    <tr>
      <td>${idx + 1}</td>
      <td class="text-start fw-semibold text-dark">${p.title}</td>
      <td><span class="badge ${p.level === 'Dễ' ? 'badge-level-easy' : p.level === 'Trung bình' ? 'badge-level-medium' : 'badge-level-hard'}">${p.level}</span></td>
      <td><span class="badge ${p.category === 'Kiểm tra' ? 'bg-primary' : 'bg-warning text-dark'}">${p.category}</span></td>
      <td><span class="badge bg-secondary">${p.testcases ? p.testcases.length : 0} tests</span></td>
      <td>
        <button class="btn btn-sm btn-outline-danger" onclick="deleteProblemById(${p.id})">
          <i class="fa-solid fa-trash"></i>
        </button>
      </td>
    </tr>
  `).join("");
}

function deleteProblemById(id) {
  if (confirm("Bạn có muốn xóa bài tập này?")) {
    let list = getStoredProblems();
    list = list.filter(item => item.id !== id);
    saveStoredProblems(list);
    renderTeacherProblemList();
  }
}

function resetToDefaultProblems() {
  if (confirm("Khôi phục danh sách bài tập về mặc định?")) {
    saveStoredProblems(defaultExamProblems);
    renderTeacherProblemList();
  }
}

document.addEventListener("DOMContentLoaded", function() {
  initTeacherTestcaseInputs();
  renderTheoryCurriculum();
  renderTeacherProblemList();
});