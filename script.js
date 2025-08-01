
const themeSelect = document.getElementById('theme-select');
const listStyleSelect = document.getElementById('list-style-select');
const dynamicList = document.getElementById('dynamic-list');

const items = ["Item One", "Item Two", "Item Three", "Item Four", "Item Five"];

window.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.body.classList.add(`theme-${savedTheme}`);
  themeSelect.value = savedTheme;

  const savedListStyle = localStorage.getItem('listStyle') || 'disc';
  dynamicList.className = savedListStyle;
  listStyleSelect.value = savedListStyle;

  items.forEach(itemText => {
    const li = document.createElement('li');
    li.textContent = itemText;
    dynamicList.appendChild(li);
  });
});

themeSelect.addEventListener('change', () => {
  const selectedTheme = themeSelect.value;
  document.body.className = ''; 
  document.body.classList.add(`theme-${selectedTheme}`);
  localStorage.setItem('theme', selectedTheme);
});

listStyleSelect.addEventListener('change', () => {
  const selectedStyle = listStyleSelect.value;
  dynamicList.className = selectedStyle;
  localStorage.setItem('listStyle', selectedStyle);
});
