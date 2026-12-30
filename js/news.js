// Category filter and text search. With JavaScript disabled all stories remain readable.
(() => {
  const controls = document.querySelector('#news-tools');
  if (!controls) return;
  const buttons = [...controls.querySelectorAll('[data-news-filter]')];
  const cards = [...document.querySelectorAll('#news-list .mn-card')];
  const list = document.querySelector('#news-list');
  const sort = document.querySelector('#news-sort');
  const clear = document.querySelector('#news-clear');
  const search = document.querySelector('#news-search');
  const count = document.querySelector('#news-count');
  const empty = document.querySelector('#news-empty');
  let category = 'all';
  function render() {
    const query = search.value.trim().toLowerCase();
    const newest = sort.value === 'newest';
    const defaultView = category === 'all' && !query && newest;
    let shown = 0;
    const sorted = [...cards].sort((a, b) => {
      const aDate = a.querySelector('time').dateTime;
      const bDate = b.querySelector('time').dateTime;
      return newest ? bDate.localeCompare(aDate) : aDate.localeCompare(bDate);
    });
    // Move the existing nodes, preserving the article contents and expanded state.
    sorted.forEach(card => {
      const matchesCategory = category === 'all' || category === card.dataset.newsCategory;
      const content = [...card.querySelectorAll('h3, p:not(.mn-feature-label), time, .mn-category')].map(el => el.textContent).join(' ').toLowerCase();
      const matchesText = query.split(/\s+/).every(word => content.includes(word));
      card.hidden = !(matchesCategory && matchesText);
      const featured = defaultView && card.dataset.featureStory === 'true';
      card.classList.toggle('mn-featured', featured);
      const featureLabel = card.querySelector('.mn-feature-label');
      if (featureLabel) featureLabel.hidden = !featured;
      if (!card.hidden) shown++;
      list.append(card);
    });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.newsFilter === category)));
    count.textContent = `Showing ${shown} of ${cards.length} ${cards.length === 1 ? 'story' : 'stories'}`;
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
  buttons.forEach(button => button.addEventListener('click', () => {
    category = button.dataset.newsFilter; render();
  }));
  search.addEventListener('input', render);
  sort.addEventListener('change', render);
  clear.addEventListener('click', reset);
  document.querySelector('#news-reset').addEventListener('click', reset);
  // Update the disclosure label without relying on CSS.
  document.querySelectorAll('.mn-story').forEach(story => {
    const summary = story.querySelector('summary');
    const updateLabel = () => {
      summary.textContent = story.open ? 'Read less' : 'Read more';
    };
    story.addEventListener('toggle', updateLabel);
    updateLabel();
  });
  // If a local photo is unavailable, keep the article usable and suppress the broken-image icon.
  document.querySelectorAll('.mn-media img').forEach(img => {
    const fallback = () => { img.hidden = true; img.nextElementSibling.hidden = false; };
    img.addEventListener('error', fallback);
    if (img.complete && !img.naturalWidth) fallback();
  });
  controls.hidden = false;
  count.hidden = false;
  render();
})();
