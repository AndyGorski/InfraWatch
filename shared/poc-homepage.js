(() => {
  'use strict';
  const choices = [...document.querySelectorAll('[data-poc-choice]')];
  const panels = [...document.querySelectorAll('[data-poc-panel]')];
  if (!choices.length || choices.length !== panels.length) return;
  const nav = document.querySelector('.poc-scenario-nav');
  nav.setAttribute('role', 'tablist');
  nav.setAttribute('aria-orientation', 'vertical');
  choices.forEach((choice, index) => {
    choice.id = `poc-tab-${panels[index].id}`;
    choice.setAttribute('role', 'tab');
    choice.setAttribute('aria-controls', panels[index].id);
    panels[index].setAttribute('role', 'tabpanel');
    panels[index].setAttribute('aria-labelledby', choice.id);
    panels[index].tabIndex = 0;
  });
  function select(id) {
    const index = panels.findIndex(panel => panel.id === id);
    if (index < 0) return false;
    choices.forEach((choice, i) => {
      choice.setAttribute('aria-selected', String(i === index));
      choice.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
    return true;
  }
  function activate(index) {
    select(panels[index].id);
    // A shareable selection; ordinary section anchors remain ordinary navigation.
    history.pushState(null, '', `#${panels[index].id}`);
  }
  choices.forEach((choice, index) => {
    choice.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      activate(index);
    });
    choice.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % choices.length;
      if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index + choices.length - 1) % choices.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = choices.length - 1;
      if (event.key === ' ') next = index;
      if (next === undefined) return;
      event.preventDefault();
      activate(next);
      choices[next].focus();
    });
  });
  const selectFromHash = () => select(location.hash.slice(1));
  if (!selectFromHash()) select(panels[0].id);
  window.addEventListener('hashchange', selectFromHash);
  window.addEventListener('popstate', selectFromHash);
})();
