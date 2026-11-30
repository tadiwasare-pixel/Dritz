document.getElementById('enquiryForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const interest = document.getElementById('interest').value;
  const message = document.getElementById('message').value.trim();

  const text = `Hello drtinz learning,%0A%0AName: ${encodeURIComponent(name)}%0AEmail: ${encodeURIComponent(email)}%0APhone: ${encodeURIComponent(phone)}%0AInterest: ${encodeURIComponent(interest)}%0AMessage: ${encodeURIComponent(message)}`;
  
  const status = document.getElementById('formStatus');
  status.textContent = "Opening WhatsApp... Thank you, " + name + "!";
  
  window.open(`https://wa.me/263788202763?text=${text}`, '_blank');
});