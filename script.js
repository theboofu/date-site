function nextPage(pageNum) {
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });

  document.getElementById('page' + pageNum).classList.add('active');
}

const noBtn = document.getElementById('noBtn');

noBtn.addEventListener('mouseover', function () {
  const x = Math.random() * 300;
  const y = Math.random() * 80;

  noBtn.style.left = x + 'px';
  noBtn.style.top = y + 'px';
});