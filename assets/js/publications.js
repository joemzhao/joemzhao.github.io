(() => {
  const browser = document.querySelector('[data-publication-browser]');
  if (!browser) return;

  const filters = browser.querySelector('.publication-filters');
  const status = browser.querySelector('.publication-count');
  const papers = [...browser.querySelectorAll('.publication')];
  const years = [...browser.querySelectorAll('.publication-year')];
  const buttons = [...browser.querySelectorAll('[data-topic-filter]')];
  const topics = new Map(
    [...filters.querySelectorAll('[data-topic-filter]')].map(button =>
      [button.dataset.topicFilter, button.textContent.trim()])
  );

  function filterBy(topic) {
    if (!topics.has(topic)) return;
    let count = 0;
    papers.forEach(paper => {
      const matches = topic === 'all' || paper.dataset.topics.split(' ').includes(topic);
      paper.hidden = !matches;
      if (matches) count += 1;
    });
    years.forEach(year => {
      year.hidden = ![...year.querySelectorAll('.publication')].some(paper => !paper.hidden);
    });
    buttons.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.topicFilter === topic));
    });
    status.textContent = `${count} ${count === 1 ? 'publication' : 'publications'}${topic === 'all' ? '' : ' · ' + topics.get(topic)}`;
  }

  buttons.forEach(button => {
    button.disabled = false;
    button.addEventListener('click', () => filterBy(button.dataset.topicFilter));
  });
  filters.hidden = false;
  status.hidden = false;
  filterBy('all');
})();
