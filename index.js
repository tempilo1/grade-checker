// Step 1: Grab all the elements we will need from the page

const checkBtn = document.getElementById("checkBtn");

const nameInput = document.getElementById("name");
const scoreInput = document.getElementById("score");
const imgInput = document.getElementById("img");

const emptyState = document.getElementById("emptyState");
const resultCard = document.getElementById("resultCard");

const outImg = document.getElementById("outImg");
const outName = document.getElementById("outName");
const outScore = document.getElementById("outScore");
const gradeBadge = document.getElementById("gradeBadge");
const statusBadge = document.getElementById("statusBadge");

// Step 2: A function that turns a number score into a letter grade
function getGrade(score) {
  if (score >= 90) {
    return "A";
  } else if (score >= 80) {
    return "B";
  } else if (score >= 70) {
    return "C";
  } else if (score >= 50) {
    return "D";
  } else {
    return "F";
  }
}

// Step 3: What happens when the "Check result" button is clicked
function checkResult() {

// Read whatever the user typed into the 3 inputs
  let name = nameInput.value;
  let score = Number(scoreInput.value);
  let img = imgInput.value;

// If the name is empty, use a default one
  if (name === "") {
    name = "Unnamed student";
  }

// If the image link is empty, use a placeholder image
  if (img === "") {
    img = "https://placehold.co/150x150?text=No+Photo";
  }

// Work out the grade using the function above
  const grade = getGrade(score);

// Work out pass or fail
  const passed = score >= 50;

// Step 4: Put the values into the result card on the page
  outImg.src = img;
  outName.textContent = name;
  outScore.textContent = "Score: " + score + " / 100";
  gradeBadge.textContent = "Grade " + grade;

// Step 5: Color the "Passed" / "Failed" badge
  if (passed) {
    statusBadge.textContent = "Passed";
    statusBadge.style.backgroundColor = "#dcfce7"; // light green
    statusBadge.style.color = "#15803d";           // dark green
  } else {
    statusBadge.textContent = "Failed";
    statusBadge.style.backgroundColor = "#fee2e2"; // light red
    statusBadge.style.color = "#b91c1c";           // dark red
  }

// Step 6: Hide the empty message and show the result card
  emptyState.style.display = "none";
  resultCard.style.display = "flex";
}

// Step 7: Tell the button to run checkResult() when clicked
checkBtn.addEventListener("click", checkResult);