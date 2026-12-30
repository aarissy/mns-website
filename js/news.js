// News page: search, categories, sorting and Read more.
(() => {
  const controls = document.getElementById('news-tools');
  const list = document.getElementById('news-list');
  if (!controls || !list) return;

  const cards = Array.from(list.querySelectorAll('article[data-news-category]'));
  const buttons = Array.from(controls.querySelectorAll('[data-news-filter]'));
  const search = document.getElementById('news-search');
  const sort = document.getElementById('news-sort');
  const count = document.getElementById('news-count');
  const empty = document.getElementById('news-empty');
  const clear = document.getElementById('news-clear');
  const resetButton = document.getElementById('news-reset');
  if (!cards.length || !search || !sort || !count || !empty || !clear) return;

  let category = 'all';

  function render() {
    const query = search.value.trim().toLowerCase();
    const words = query.split(/\s+/).filter(Boolean);
    const newest = sort.value !== 'oldest';
    const defaultView = category === 'all' && !query && newest;
    let shown = 0;

    const ordered = [...cards].sort((a, b) => {
      const dateA = a.querySelector('time').dateTime;
      const dateB = b.querySelector('time').dateTime;
      return newest ? dateB.localeCompare(dateA) : dateA.localeCompare(dateB);
    });

    ordered.forEach(card => {
      const matchesCategory = category === 'all' ||
        card.dataset.newsCategory.toLowerCase() === category;
      const content = (card.textContent + ' ' + card.dataset.newsCategory).toLowerCase();
      const matchesSearch = words.every(word => content.includes(word));
      const visible = matchesCategory && matchesSearch;

      card.hidden = !visible;
      const featured = defaultView && card.dataset.featureStory === 'true';
      card.classList.toggle('news-featured', featured);
      const label = card.querySelector('.news-feature-label');
      if (label) label.hidden = !featured;
      if (visible) shown++;
      list.appendChild(card);
    });

    buttons.forEach(button => {
      const active = button.dataset.newsFilter.toLowerCase() === category;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    count.textContent = 'Showing ' + shown + ' of ' + cards.length + ' stories';
    empty.hidden = shown !== 0;
    clear.hidden = defaultView;
  }

  function reset() {
    category = 'all';
    search.value = '';
    sort.value = 'newest';
    render();
    search.focus();
  }

  // Keep the News filters independent from shared main.js filters.
  controls.addEventListener('click', event => {
    const button = event.target.closest('[data-news-filter]');
    if (!button || !controls.contains(button)) return;
    event.preventDefault();
    event.stopPropagation();
    category = button.dataset.newsFilter.toLowerCase();
    render();
  }, true);

  search.addEventListener('input', render);
  sort.addEventListener('change', render);
  clear.addEventListener('click', reset);
  if (resetButton) resetButton.addEventListener('click', reset);

  list.querySelectorAll('.news-story').forEach(story => {
    const summary = story.querySelector('summary');
    if (!summary) return;
    const update = () => {
      summary.textContent = story.open ? 'Read less' : 'Read more';
    };
    story.addEventListener('toggle', update);
    update();
  });

  list.querySelectorAll('.news-image img').forEach(img => {
    const fallback = () => {
      img.hidden = true;
      const caption = img.nextElementSibling;
      if (caption) caption.hidden = false;
    };
    img.addEventListener('error', fallback);
    if (img.complete && !img.naturalWidth) fallback();
  });

  controls.hidden = false;
  render();
})();
