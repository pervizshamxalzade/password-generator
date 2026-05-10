const passwordOutput = document.getElementById('passwordOutput');
const copyBtn = document.getElementById('copyBtn');
const lengthSlider = document.getElementById('lengthSlider');
const lengthValue = document.getElementById('lengthValue');
const includeUppercase = document.getElementById('includeUppercase');
const includeLowercase = document.getElementById('includeLowercase');
const includeNumbers = document.getElementById('includeNumbers');
const includeSymbols = document.getElementById('includeSymbols');
const strengthText = document.getElementById('strengthText');
const strengthBars = document.querySelectorAll('.bar');
const generateBtn = document.getElementById('generateBtn');

const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()_+~|}{[]:;?><,./-=';

function updateLengthDisplay() {
  lengthValue.textContent = lengthSlider.value;
  generatePassword();
}
lengthSlider.addEventListener('input', updateLengthDisplay);

function getOptions() {
  return {
    length: parseInt(lengthSlider.value, 10),
    upper: includeUppercase.checked,
    lower: includeLowercase.checked,
    number: includeNumbers.checked,
    symbol: includeSymbols.checked,
  };
}

function generatePassword() {
  const { length, upper, lower, number, symbol } = getOptions();
  let chars = '';
  if (upper) chars += UPPERCASE;
  if (lower) chars += LOWERCASE;
  if (number) chars += NUMBERS;
  if (symbol) chars += SYMBOLS;
  if (!chars) {
    passwordOutput.value = '';
    updateStrength(0);
    return;
  }
  let password = '';
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }
  passwordOutput.value = password;
  updateStrength(calculateStrength(password, { upper, lower, number, symbol }));
}

function calculateStrength(password, options) {
  if (!password) return 0;
  let score = 0;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);
  const selectedCount = [options.upper, options.lower, options.number, options.symbol].filter(Boolean).length;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (hasUpper && options.upper) score++;
  if (hasLower && options.lower) score++;
  if (hasNumber && options.number) score++;
  if (hasSymbol && options.symbol) score++;
  const maxScore = 2 + selectedCount;
  if (maxScore === 0) return 0;
  const normalized = Math.min(score / maxScore, 1);
  if (normalized <= 0.25) return 1;
  if (normalized <= 0.5) return 2;
  if (normalized <= 0.75) return 3;
  return 4;
}

function updateStrength(level) {
  const levels = ['TOO WEAK!', 'WEAK', 'MEDIUM', 'STRONG'];
  const colors = ['#F64A4A', '#FB7C58', '#F8CD65', '#A4FFAF'];
  strengthBars.forEach((bar, index) => {
    bar.style.background = index < level ? colors[level - 1] : '#18171F';
    bar.style.borderColor = index < level ? colors[level - 1] : '#E6E5EA';
  });
  strengthText.textContent = level > 0 ? levels[level - 1] : '';
  strengthText.style.color = level > 0 ? colors[level - 1] : '#E6E5EA';
}

async function copyToClipboard() {
  if (!passwordOutput.value) return;
  try {
    await navigator.clipboard.writeText(passwordOutput.value);
    copyBtn.style.opacity = '0.5';
    setTimeout(() => { copyBtn.style.opacity = '1'; }, 1000);
  } catch (err) {
    console.error('Copy failed');
  }
}

generateBtn.addEventListener('click', generatePassword);
copyBtn.addEventListener('click', copyToClipboard);
[includeUppercase, includeLowercase, includeNumbers, includeSymbols].forEach(cb => {
  cb.addEventListener('change', generatePassword);
});

updateLengthDisplay();
generatePassword();