document.getElementById("gradeForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const roll = document.getElementById("roll").value.trim();

  const marks = [
    Number(document.getElementById("sub1").value),
    Number(document.getElementById("sub2").value),
    Number(document.getElementById("sub3").value),
    Number(document.getElementById("sub4").value),
    Number(document.getElementById("sub5").value),
  ];

  if (marks.some((m) => isNaN(m) || m < 0 || m > 100)) {
    alert("Please enter valid marks between 0 and 100!");
    return;
  }

  const total = marks.reduce((sum, val) => sum + val, 0);
  const percentage = (total / 500) * 100;

  let grade = "";
  if (percentage >= 90) grade = "A+ (Excellent)";
  else if (percentage >= 80) grade = "A (Very Good)";
  else if (percentage >= 70) grade = "B (Good)";
  else if (percentage >= 60) grade = "C (Average)";
  else if (percentage >= 50) grade = "D (Pass)";
  else grade = "F (Fail)";

  document.getElementById("studentDetails").textContent = Name: ${name} | Roll: ${roll};
  document.getElementById("totalMarks").textContent = Total Marks: ${total} / 500;
  document.getElementById("percentage").textContent = Percentage: ${percentage.toFixed(2)}%;
  document.getElementById("grade").textContent = Grade: ${grade};

  const resultBox = document.getElementById("resultBox");
  resultBox.style.display = "block";
});
