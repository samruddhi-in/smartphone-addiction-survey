document.getElementById("surveyForm").addEventListener("submit", function(e){

e.preventDefault();

let data = {
name: document.getElementById("name").value,
age: document.getElementById("age").value,
relation: document.getElementById("relation").value,
q1: document.getElementById("q1").value,
q2: document.getElementById("q2").value,
q3: document.getElementById("q3").value,
q4: document.getElementById("q4").value,
q5: document.getElementById("q5").value,
q6: document.getElementById("q6").value,
q7: document.getElementById("q7").value,
q8: document.getElementById("q8").value,
q9: document.getElementById("q9").value,
q10: document.getElementById("q10").value,
q11: document.getElementById("q11").value,
q12: document.getElementById("q12").value,
q13: document.getElementById("q13").value,
q14: document.getElementById("q14").value,
q15: document.getElementById("q15").value,
q16: document.getElementById("q16").value,
q17: document.getElementById("q17").value,
q18: document.getElementById("q18").value,
q19: document.getElementById("q19").value,
q20: document.getElementById("q20").value
};

let responses = JSON.parse(localStorage.getItem("surveyResponses")) || [];

responses.push(data);

localStorage.setItem("surveyResponses", JSON.stringify(responses));

alert("Thank you for your feedback!");

document.getElementById("surveyForm").reset();

});