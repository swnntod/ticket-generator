document.getElementById('ticketForm').addEventListener('submit', function(e) {
  e.preventDefault();

  // گرفتن اطلاعات فرم
  const name = document.getElementById('fullname').value;
  const email = document.getElementById('email').value;
  const github = document.getElementById('github').value;
  const fileInput = document.getElementById('file');
  const ticketAvatar = document.getElementById('ticketAvatar');

  // نمایش اطلاعات روی بلیط
  document.getElementById('ticketName').textContent = name;
  document.getElementById('ticketEmail').textContent = email;
  document.getElementById('ticketFullName').textContent = name;
  document.getElementById('ticketGithub').textContent = github;

  // نمایش عکس آواتار
  if (fileInput.files && fileInput.files[0]) {
    const reader = new FileReader();
    reader.onload = function(e) {
      ticketAvatar.src = e.target.result;
    }
    reader.readAsDataURL(fileInput.files[0]);
  } else {
    ticketAvatar.src = "assets/images/icon-upload.svg";
  }

  // مخفی کردن فرم و نمایش بلیط
  document.getElementById('ticketForm').style.display = 'none';
  document.getElementById('main-title').style.display = 'none';
  document.getElementById('main-desc').style.display = 'none';
  document.getElementById('ticketSection').style.display = 'block';
});