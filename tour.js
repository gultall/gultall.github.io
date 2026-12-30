const slides = [
  ['thinkpad-system', 'System Properties', 'System Properties over the Riverbend wallpaper on a ThinkPad P16 Gen 2'],
  ['thinkpad-apps', 'Desktop applications', 'A MicroPython script in Editor and Terminal alongside File Manager, Resource Monitor and Minesweeper'],
  ['app-studio', 'App Studio', 'App Studio’s visual form designer alongside the running Hello app and its greeting dialog'],
  ['clang', 'Native C development', 'Editor shows welcome.c while Terminal compiles it with Clang and runs it, printing “Welcome to Gultall!”'],
  ['games', 'Time to play', 'Pine trees growing in Sand & Sparks alongside cars on the island roads of Sunday Drive'],
  ['backpack-tree', 'The backpack tree', 'Four backpack trees growing in Sand & Sparks with Backpack Seed selected'],
  ['open-sky', 'Open Sky desktop', 'Appearance and File Manager above the Open Sky hills, with fetch showing ThinkPad hardware details in Terminal']
];
let current = 0;
const controls = document.querySelector('#controls');
controls.hidden = false;
controls.querySelectorAll('button').forEach((button, index) => {
  button.addEventListener('click', () => {
    current = (current + (index ? 1 : -1) + slides.length) % slides.length;
    const [slug, title, description] = slides[current];
    const screen = document.querySelector('#screen');
    screen.src = document.querySelector('#zoom').href = 'images/' + slug + '.png';
    screen.alt = description;
    document.querySelector('#caption').textContent = title;
    document.querySelector('#count').textContent = '0' + (current + 1) + ' / 0' + slides.length;
  });
});
