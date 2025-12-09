// Karaktersets
const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS = '0123456789';
const SPECIAL = '!@#$%^&*()_+-=[]{}|;:,.<>?';

// Nederlandse woorden georganiseerd van kort tot lang
const DUTCH_WORDS = {
    short: ['kat', 'hond', 'boom', 'rood', 'blij', 'zon', 'maan', 'zee', 'wind', 'regen', 'auto', 'fiets', 'huis', 'deur', 'naam', 'hand', 'voet', 'oog', 'oor', 'neus'],
    medium: ['appel', 'bloem', 'steen', 'water', 'vogel', 'paard', 'tuin', 'lamp', 'tafel', 'stoel', 'boek', 'brief', 'kantoor', 'school', 'familie', 'vriends', 'moment', 'gedrag', 'vrijheid', 'muziek'],
    long: ['restaurant', 'bibliotheek', 'universiteit', 'computer', 'programma', 'telefoon', 'geschiedenis', 'belangrijk', 'gelegenheid', 'ervaringen', 'generatie', 'communicatie', 'informatie', 'organisatie', 'verschillende', 'activiteiten', 'voorbereiding', 'begeleiding', 'verwijdering', 'verantwoordelijkheid']
};

// DOM elementen
const lengthSlider = document.getElementById('length');
const lengthValue = document.getElementById('lengthValue');
const uppercaseCheckbox = document.getElementById('uppercase');
const lowercaseCheckbox = document.getElementById('lowercase');
const numbersCheckbox = document.getElementById('numbers');
const specialCheckbox = document.getElementById('special');
const dutchWordsCheckbox = document.getElementById('dutchWords');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');
const passwordInput = document.getElementById('password');
const feedback = document.getElementById('feedback');
const strengthBar = document.getElementById('strengthBar');
const strengthText = document.getElementById('strengthText');

// Tab elementen
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

// Tab functionality
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.getAttribute('data-tab');
        
        // Remove active class from all tabs and contents
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        // Add active class to clicked tab and corresponding content
        btn.classList.add('active');
        document.getElementById(tabName).classList.add('active');
    });
});

// Event listeners
lengthSlider.addEventListener('input', updateLengthDisplay);
generateBtn.addEventListener('click', generatePassword);
copyBtn.addEventListener('click', copyPassword);

// Update het getal wanneer de slider beweegt
function updateLengthDisplay() {
    lengthValue.textContent = lengthSlider.value;
}

// Genereer een willekeurig wachtwoord
function generatePassword() {
    // Controleer of minstens één optie is geselecteerd
    if (!uppercaseCheckbox.checked && !lowercaseCheckbox.checked && 
        !numbersCheckbox.checked && !specialCheckbox.checked && !dutchWordsCheckbox.checked) {
        feedback.textContent = '⚠️ Selecteer minstens één karaktertype!';
        feedback.style.color = '#f44336';
        passwordInput.value = '';
        return;
    }

    let password = '';

    // Als Nederlandse woorden geselecteerd zijn
    if (dutchWordsCheckbox.checked) {
        // Kombineer alle woorden van kort tot lang
        const allWords = [...DUTCH_WORDS.short, ...DUTCH_WORDS.medium, ...DUTCH_WORDS.long];
        const length = parseInt(lengthSlider.value);
        
        // Voeg woorden toe tot de gewenste lengte is bereikt
        while (password.length < length) {
            const randomWord = allWords[Math.floor(Math.random() * allWords.length)];
            // Kapitaliseer willekeurig
            let word = randomWord;
            if (Math.random() > 0.5) {
                word = word.charAt(0).toUpperCase() + word.slice(1);
            }
            password += word;
            
            // Voeg scheidingsteken toe
            if (password.length < length) {
                const separators = ['-', '_', '.', ''];
                const separator = separators[Math.floor(Math.random() * separators.length)];
                password += separator;
            }
        }
        
        // Snij af op exacte lengte
        password = password.substring(0, length);
    } else {
        // Originele methode voor karaktersets
        let characters = '';
        
        // Bouw het karakterset op basis van geselecteerde opties
        if (uppercaseCheckbox.checked) characters += UPPERCASE;
        if (lowercaseCheckbox.checked) characters += LOWERCASE;
        if (numbersCheckbox.checked) characters += NUMBERS;
        if (specialCheckbox.checked) characters += SPECIAL;

        // Genereer het wachtwoord
        const length = parseInt(lengthSlider.value);

        for (let i = 0; i < length; i++) {
            const randomIndex = Math.floor(Math.random() * characters.length);
            password += characters[randomIndex];
        }
    }

    // Toon het wachtwoord
    passwordInput.value = password;
    feedback.textContent = '✅ Wachtwoord gegenereerd!';
    feedback.style.color = '#4caf50';

    // Update sterkte meter
    updateStrengthMeter(password);

    // Reset de kopieer knop
    copyBtn.textContent = '📋 Kopiëren';
    copyBtn.classList.remove('copied');
}

// Update de sterkte meter
function updateStrengthMeter(password) {
    const length = password.length;
    let strength = 0;

    // Lengte (max 40 punten)
    strength += Math.min(length / 0.8, 40);

    // Karaktertypes (max 60 punten)
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumbers = /[0-9]/.test(password);
    const hasSpecial = /[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password);

    const typeCount = (hasUppercase ? 1 : 0) + (hasLowercase ? 1 : 0) + 
                      (hasNumbers ? 1 : 0) + (hasSpecial ? 1 : 0);
    strength += typeCount * 15;

    // Bereken percentage (max 100)
    const percentage = Math.min(strength, 100);

    // Update de bar
    strengthBar.style.width = percentage + '%';

    // Update de kleur en tekst
    if (percentage < 30) {
        strengthBar.style.backgroundPosition = '0% 0%';
        strengthText.textContent = '🔴 Zwak';
    } else if (percentage < 60) {
        strengthBar.style.backgroundPosition = '50% 0%';
        strengthText.textContent = '🟡 Matig';
    } else {
        strengthBar.style.backgroundPosition = '100% 0%';
        strengthText.textContent = '🟢 Sterk';
    }
}

// Kopieer het wachtwoord naar het klembord
function copyPassword() {
    const password = passwordInput.value;

    if (!password) {
        feedback.textContent = '⚠️ Genereer eerst een wachtwoord!';
        feedback.style.color = '#f44336';
        return;
    }

    // Kopieer naar klembord
    navigator.clipboard.writeText(password).then(() => {
        copyBtn.textContent = '✅ Gekopieerd!';
        copyBtn.classList.add('copied');

        // Reset na 2 seconden
        setTimeout(() => {
            copyBtn.textContent = '📋 Kopiëren';
            copyBtn.classList.remove('copied');
        }, 2000);
    }).catch(err => {
        feedback.textContent = '❌ Kon niet kopiëren!';
        feedback.style.color = '#f44336';
        console.error('Fout bij kopiëren:', err);
    });
}

// Genereer automatisch wachtwoord bij laden
window.addEventListener('load', generatePassword);
