const params = new URLSearchParams(window.location.search);
const articleId = params.get('article') || 'develop';
const mode = document.querySelector('.right .iconfont');
const likeBtn = document.getElementById('likeBtn');
const commentBtn = document.getElementById('commentBtn');
const commentBox = document.getElementById('commentBox');
const commentInput = document.getElementById('commentInput');
const submitCommentBtn = document.getElementById('submitCommentBtn');
const commentList = document.getElementById('commentList');
const storageKey = `blog-comments-${articleId}`;

function setTheme(theme) {
  document.body.dataset.theme = theme;
  const isDark = theme === 'dark';
  if (mode) {
    mode.classList.toggle('icon-taiyang', !isDark);
    mode.classList.toggle('icon-yueliang', isDark);
    mode.title = isDark ? '切换到浅色模式' : '切换到深色模式';
  }
  localStorage.setItem('blog-theme', theme);
}

const savedTheme = localStorage.getItem('blog-theme');
setTheme(savedTheme || 'light');

if (mode) {
  mode.addEventListener('click', () => {
    const nextTheme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
  });
}

const articleData = {
  develop: {
    title: '如何用前端把产品体验做得更细致',
    desc: '从交互细节到视觉层次，分享我在开发中提升用户体验的方法。',
    cover: './imges/develop.jpg',
    content: `
      <h2 id="section-1">1. 先把用户路径想清楚</h2>
      <p>一个优秀的产品页面，首先要让用户的注意力被正确引导。开始设计前，我通常会先把用户可能会执行的动作列出来，再判断哪些元素应该更突出。</p>
      <h2 id="section-2">2. 细节决定体验</h2>
      <p>像按钮状态、过渡动画、Card 的悬停效果，这些看似小的地方，往往会影响用户对产品的第一印象。我会用 HTML、CSS 和 JavaScript 把这些细节一点点打磨出来，让页面更自然。</p>
      <h2 id="section-3">3. 让内容更有层次</h2>
      <p>在博客和作品页里，信息结构很重要。标题、摘要、图片和按钮之间的节奏要清晰，这样用户阅读时不会有压迫感。</p>
    `
  },
  travel: {
    title: '旅行带给我的灵感与写作习惯',
    desc: '记录一次旅行之后，我发现自己对生活和创作的感知变得更加细腻。',
    cover: './imges/travel.jpg',
    content: `
      <h2 id="section-1">1. 旅行会重新看待平凡</h2>
      <p>在路上，原本习以为常的街道、天气和人群都会变得特别有故事。旅行让我重新学会观察，也让我愿意把这些瞬间用文字记录下来。</p>
      <h2 id="section-2">2. 适合沉淀思考的时刻</h2>
      <p>有时候并不是“去得更多”，而是“停下来想得更久”。我会把旅行中的小片段写成短文，用来沉淀自己心里的状态。</p>
      <h2 id="section-3">3. 让生活变成持续的素材</h2>
      <p>你不一定要每次都写成长文章，简短的日记、随手记下的灵感也非常有价值。</p>
    `
  },
  design: {
    title: '设计不是为了“好看”，而是为了“更好用”',
    desc: '我一直认为优秀的界面设计，最终都服务于用户的理解和操作体验。',
    cover: './imges/design.jpg',
    content: `
      <h2 id="section-1">1. 先从用户出发</h2>
      <p>设计时，我会先站在用户视角想：他们想看什么，想点什么，想如何快速找到自己需要的内容。</p>
      <h2 id="section-2">2. 色彩和留白同样重要</h2>
      <p>恰当的配色可以塑造情绪，而留白则能让页面变得更清晰。它们共同构成了一个舒服的阅读体验。</p>
      <h2 id="section-3">3. 细节是表达态度的方式</h2>
      <p>一个页面如果连按钮圆角、字体层级、图文间距都能处理得体，整个作品的完成度就会明显提升。</p>
    `
  },
  technology: {
    title: '技术成长的过程，往往比结果更有价值',
    desc: '写这篇文章，是想把我在学习和实践中踩过的坑，整理成一份更真实的经验。',
    cover: './imges/technology.jpg',
    content: `
      <h2 id="section-1">1. 学习过程中最重要的不是“快”</h2>
      <p>很多时候，真正让我进步的不是一口气学会多少知识，而是能在遇到问题时慢慢找到根因。</p>
      <h2 id="section-2">2. 把知识变成可复用的能力</h2>
      <p>我会把学到的内容尽量写成小练习或实际页面，这样以后再遇到类似问题时，就能更快地迁移思路。</p>
      <h2 id="section-3">3. 继续写下去</h2>
      <p>博客的价值之一，就是让一段学习经历被留下来。哪怕今天写得不够完美，未来回看时也会觉得很有意义。</p>
    `
  }
};

const currentArticle = articleData[articleId] || articleData.develop;
const heroImage = document.querySelector('.article-hero .hero-image');
if (heroImage) {
  heroImage.style.backgroundImage = `linear-gradient(120deg, rgba(255,255,255,0.2), rgba(255,255,255,0.05)), url('${currentArticle.cover}')`;
}

document.getElementById('article-title').textContent = currentArticle.title;
document.getElementById('article-desc').textContent = currentArticle.desc;
document.getElementById('article-content').innerHTML = currentArticle.content;
document.title = `${currentArticle.title} - LuckBlog`;

let isLiked = false;

function getComments() {
  const stored = localStorage.getItem(storageKey);
  try {
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    return [];
  }
}

function saveComments(comments) {
  localStorage.setItem(storageKey, JSON.stringify(comments));
}

function renderComments() {
  const comments = getComments();
  if (!commentList) return;

  if (!comments.length) {
    commentList.innerHTML = '<div class="comment-item"><strong>还没有评论</strong><span>快来留下第一条评论吧。</span></div>';
  } else {
    commentList.innerHTML = comments.map((item, index) => `
      <div class="comment-item">
        <div class="comment-top">
          <strong>${item.time}</strong>
          <button type="button" class="comment-delete" data-index="${index}">删除</button>
        </div>
        <span>${item.text}</span>
      </div>
    `).join('');
  }

  if (commentBox) {
    commentBox.classList.remove('is-hidden');
  }
}

if (likeBtn) {
  likeBtn.addEventListener('click', () => {
    isLiked = !isLiked;
    const icon = likeBtn.querySelector('.iconfont');
    const text = likeBtn.querySelector('.like-text');
    if (icon) {
      icon.classList.toggle('icon-dianzan', !isLiked);
      icon.classList.toggle('icon-dianzan1', isLiked);
    }

    likeBtn.classList.toggle('is-liked', isLiked);
  });
}

if (commentBtn && commentBox) {
  commentBtn.addEventListener('click', () => {
    commentBox.classList.toggle('is-hidden');
  });
}

if (submitCommentBtn && commentInput && commentBox && commentList) {
  submitCommentBtn.addEventListener('click', () => {
    const text = commentInput.value.trim();
    if (!text) {
      commentInput.focus();
      return;
    }

    const comments = getComments();
    comments.unshift({
      text,
      time: new Date().toLocaleString()
    });

    saveComments(comments);
    commentInput.value = '';
    renderComments();
  });
}

if (commentList) {
  commentList.addEventListener('click', (event) => {
    const deleteBtn = event.target.closest('.comment-delete');
    if (!deleteBtn) return;

    const index = Number(deleteBtn.dataset.index);
    if (Number.isNaN(index)) return;

    const comments = getComments();
    comments.splice(index, 1);
    saveComments(comments);
    renderComments();
  });
}

renderComments();
