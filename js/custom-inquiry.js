const form = document.getElementById("inquiryForm");
const thankYou = document.getElementById("thankYou");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const comments = document.getElementById("comments").value;
  const flavor = document.getElementById("flavor").value;

  let interest;
  if (document.getElementById("buying").checked) {
    interest = "buying coffee";
  } else {
    interest = "seeking employment";
  }
  console.log("Name:", name);
  console.log("Email:", email);
  console.log("Phone:", phone);
  console.log("Comments:", comments);
  console.log("Flavor:", flavor);
  console.log("Interest:", interest);
  thankYou.textContent = `Thank you ${name}! We appreciate your interest in ${interest}. Your favorite coffee flavor is ${flavor} and your comments are ${comments}. We will soon contact you at ${email} or ${phone}.`;
  form.style.display = "none";
});