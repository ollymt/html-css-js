const colors = ['#F09EA7', '#F6CA94', '#FAFABE', '#C1EBC0', '#C7CAFF', '#CDABEB', '#F6C2F3']

document.querySelectorAll('.custom-card-body h5').forEach(h5 => {
  h5.addEventListener('click', () => {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.documentElement.style.setProperty('--background-1', randomColor);
    document.documentElement.style.setProperty('--accent', randomColor);
    document.documentElement.style.setProperty('--footer', '#555555');
    document.documentElement.style.setProperty('--btn-text', '#555555');
  });
});

document.getElementById('contactmeform').addEventListener("submit", function(event) {
  alert("🐦 Your message has been sent!")
  event.preventDefault();
  location.reload();
});