(() => {
  const form = document.querySelector('.create-form');
  const modal = document.getElementById('success-modal');
  const successClose = modal.querySelector('[data-success-close]');

  successClose.addEventListener('click', () => {
      modal.close();
  });

  if (!form || !modal) return;

  const homeUrl = '../index.html';
  let redirectTimer = 0;

  const goHome = () => {
    window.clearTimeout(redirectTimer);
    window.location.assign(homeUrl);
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (typeof modal.showModal === 'function') {
      modal.showModal();
    } else {
      modal.setAttribute('open', '');
    }

  });

  modal.addEventListener('click', (event) => {
    const box = modal.getBoundingClientRect();
    const outside =
      event.clientX < box.left ||
      event.clientX > box.right ||
      event.clientY < box.top ||
      event.clientY > box.bottom;

    if (outside) goHome();
  });

  modal.addEventListener('close', goHome);

  const rankSelect = document.getElementById('rank');
  const rankDialog = document.getElementById('rank-dialog');
  const rankOverlay = document.querySelector('.rank-field__overlay');

  if (rankSelect && rankDialog && rankOverlay) {
    const rankOptions = Array.from(rankDialog.querySelectorAll('[data-rank]'));

    const positionRankDialog = () => {
      const rect = rankSelect.getBoundingClientRect();
      const dialogRect = rankDialog.getBoundingClientRect();
      const margin = 16;
      const left = Math.max(margin, Math.min(rect.left, window.innerWidth - dialogRect.width - margin));
      const top = Math.max(margin, Math.min(rect.top, window.innerHeight - dialogRect.height - margin));

      rankDialog.style.left = `${left}px`;
      rankDialog.style.top = `${top}px`;
    };

    const openRankDialog = () => {
      if (rankDialog.open) return;

      rankDialog.showModal();
      positionRankDialog();

      const current = rankOptions.find((option) => option.dataset.rank === rankSelect.value);
      (current || rankOptions[0]).focus();
    };

    rankOverlay.addEventListener('click', () => {
      rankSelect.focus();
      openRankDialog();
    });

    rankSelect.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        openRankDialog();
      }
    });

    rankOptions.forEach((option) => {
      option.addEventListener('click', () => {
        rankSelect.value = option.dataset.rank;
        rankSelect.dispatchEvent(new Event('change', { bubbles: true }));
        rankDialog.close();
      });
    });

    rankDialog.addEventListener('click', (event) => {
      if (event.target === rankDialog) rankDialog.close();
    });

    rankDialog.addEventListener('close', () => {
      rankSelect.focus();
    });

    window.addEventListener('resize', () => {
      if (rankDialog.open) positionRankDialog();
    });
  }
})();
