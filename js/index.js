const header = document.querySelector('.header');
const option = document.querySelector('.option');
const nav = document.querySelector('.main .nav');
const elevator = document.querySelector('.elevator');
const mode = document.querySelector('.right .iconfont');
const cards = Array.from(document.querySelectorAll('.main .content .right .item'));
let lastScrollTop = 0;

function updateHeaderState() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;

  if (scrollTop > nav.clientHeight && scrollTop > lastScrollTop) {
    header.style.top = '-100px';
    elevator.style.opacity = '1';
  } else {
    header.style.top = '0';
    elevator.style.opacity = scrollTop >= nav.clientHeight ? '1' : '0';
  }

  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
}

option.addEventListener('click', function () {
  window.scrollTo({
    top: 700,
    behavior: 'smooth'
  });
});

elevator.addEventListener('click', function () {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

function setTheme(theme) {
  document.body.dataset.theme = theme;
  const isDark = theme === 'dark';
  mode.classList.toggle('icon-taiyang', !isDark);
  mode.classList.toggle('icon-yueliang', isDark);
  mode.title = isDark ? '切换到浅色模式' : '切换到深色模式';
  localStorage.setItem('blog-theme', theme);
}

const savedTheme = localStorage.getItem('blog-theme');
setTheme(savedTheme || 'light');

mode.addEventListener('click', function () {
  const nextTheme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(nextTheme);
});

cards.forEach((card) => {
  card.addEventListener('click', () => {
    cards.forEach((item) => item.classList.remove('is-active'));
    card.classList.add('is-active');
    const articleId = card.dataset.article;
    if (articleId) {
      window.location.href = `./article.html?article=${articleId}`;
    }
  });
});

window.addEventListener('scroll', updateHeaderState);
window.addEventListener('resize', updateHeaderState);
updateHeaderState();