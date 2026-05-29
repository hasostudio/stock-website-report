export function createLanguageSwitcher(currentLang, onChange) {
  const languages = [
    { code: 'zh-TW', label: '台灣', flag: '🇹🇼' },
    { code: 'zh-HK', label: '香港', flag: '🇭🇰' },
    { code: 'zh-CN', label: '中国', flag: '🇨🇳' },
    { code: 'ko', label: '한국', flag: '🇰🇷' },
    { code: 'ja', label: '日本', flag: '🇯🇵' }
  ];

  const container = document.createElement('div');
  container.className = 'language-switcher';
  
  const current = languages.find(l => l.code === currentLang) || languages[0];
  
  const button = document.createElement('button');
  button.className = 'language-btn';
  button.innerHTML = `
    <span class="current-flag">${current.flag}</span>
    <span class="current-lang">${current.label}</span>
    <span class="arrow">▼</span>
  `;
  
  const dropdown = document.createElement('div');
  dropdown.className = 'language-dropdown';
  dropdown.style.display = 'none';
  
  languages.forEach(lang => {
    const item = document.createElement('button');
    item.className = 'language-option' + (lang.code === currentLang ? ' active' : '');
    item.innerHTML = `<span class="flag">${lang.flag}</span><span class="label">${lang.label}</span>`;
    item.addEventListener('click', (e) => {
      e.stopPropagation();
      onChange(lang.code);
      dropdown.style.display = 'none';
    });
    dropdown.appendChild(item);
  });
  
  button.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
  });
  
  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (!container.contains(e.target)) {
      dropdown.style.display = 'none';
    }
  });
  
  container.appendChild(button);
  container.appendChild(dropdown);
  
  return container;
}

export function updateLanguageSwitcher(container, currentLang) {
  const languages = [
    { code: 'zh-TW', label: '台灣', flag: '🇹🇼' },
    { code: 'zh-HK', label: '香港', flag: '🇭🇰' },
    { code: 'zh-CN', label: '中国', flag: '🇨🇳' },
    { code: 'ko', label: '한국', flag: '🇰🇷' },
    { code: 'ja', label: '日本', flag: '🇯🇵' }
  ];
  
  const current = languages.find(l => l.code === currentLang) || languages[0];
  const button = container.querySelector('.language-btn');
  if (button) {
    button.innerHTML = `
      <span class="current-flag">${current.flag}</span>
      <span class="current-lang">${current.label}</span>
      <span class="arrow">▼</span>
    `;
  }
  
  // Update active state
  container.querySelectorAll('.language-option').forEach(opt => {
    opt.classList.toggle('active', opt.querySelector('.label').textContent === current.label);
  });
}
