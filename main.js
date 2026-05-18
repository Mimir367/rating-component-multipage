let rating = null;

const ratingBtns = document.querySelectorAll('.ratings button');
const submitBtn  = document.getElementById('submitBtn');
const badge      = document.getElementById('badge');

ratingBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    rating = btn.dataset.val;
    ratingBtns.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    submitBtn.disabled = false;
  });
});

submitBtn.addEventListener('click', () => {
  badge.textContent = 'You selected ' + rating + ' out of 5';
  document.getElementById('page-rating').classList.remove('active');
  document.getElementById('page-thanks').classList.add('active');
});
