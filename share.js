const copyButton = document.querySelector('#copy-link');
const copyLabel = copyButton.querySelector('span');
const manualCopy = document.querySelector('#manual-copy');
const address = document.querySelector('meta[property="og:url"]').content;
let resetLabel;

copyButton.hidden = false;
copyButton.addEventListener('click', async () => {
  clearTimeout(resetLabel);
  manualCopy.hidden = true;
  copyLabel.textContent = 'Copy link';
  try {
    await navigator.clipboard.writeText(address);
    copyLabel.textContent = 'Copied!';
    resetLabel = setTimeout(() => { copyLabel.textContent = 'Copy link'; }, 2200);
  } catch {
    const input = manualCopy.querySelector('input');
    input.value = address;
    manualCopy.hidden = false;
    input.focus();
    input.select();
  }
});
