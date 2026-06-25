
const menuData = {
    luni: {
        micDejun: 'Lapte cu cereale + fructe proaspete',
        gustare: 'Iaurt natural + biscuiți',
        pranz: 'Ciorbă de pui + piure de cartofi cu pește',
        gustare2: 'Pâine cu unt și miere',
        cina: 'Omletă cu brânză'
    },
    marti: {
        micDejun: 'Pâine cu unt și gem + ceai de tei',
        gustare: 'Măr ras',
        pranz: 'Ciorbă de legume + paste cu sos de roșii',
        gustare2: 'Chec de casă',
        cina: 'Budincă de orez'
    },
    miercuri: {
        micDejun: 'Omletă cu cașcaval + suc natural',
        gustare: 'Banana',
        pranz: 'Ciorbă de perișoare + mămăligă cu smântână',
        gustare2: 'Prăjitură cu mere',
        cina: 'Sandwich cu șuncă și brânză'
    },
    joi: {
        micDejun: 'Cereale cu lapte + miere',
        gustare: 'Pere',
        pranz: 'Supă de găluște + piept de pui la cuptor cu orez',
        gustare2: 'Covrigei',
        cina: 'Clătite cu gem'
    },
    vineri: {
        micDejun: 'Pâine cu cremă de ciocolată + lapte',
        gustare: 'Struguri',
        pranz: 'Ciorbă de burtă (versiune copii) + cartofi natur cu șnițel',
        gustare2: 'Biscuiți cu fructe',
        cina: 'Pizza mică'
    }
};

function showDay(day) {
    document.querySelectorAll('.menu-content').forEach(content => {
        content.classList.remove('active');
    });
    
    document.querySelectorAll('.day-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    const selectedContent = document.getElementById(`${day}Menu`);
    if (selectedContent) {
        selectedContent.classList.add('active');
    }
    
    const selectedTab = document.querySelector(`.day-tab[data-day="${day}"]`);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }
    
    if (menuData[day]) {
        const menu = menuData[day];
        const micDejunEl = document.getElementById('menuMicDejun');
        const gustareEl = document.getElementById('menuGustare');
        const pranzEl = document.getElementById('menuPranz');
        const gustare2El = document.getElementById('menuGustare2');
        const cinaEl = document.getElementById('menuCina');
        
        if (micDejunEl) micDejunEl.textContent = menu.micDejun;
        if (gustareEl) gustareEl.textContent = menu.gustare;
        if (pranzEl) pranzEl.textContent = menu.pranz;
        if (gustare2El) gustare2El.textContent = menu.gustare2;
        if (cinaEl) cinaEl.textContent = menu.cina;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const dayTabs = document.querySelectorAll('.day-tab');
    dayTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const day = tab.getAttribute('data-day');
            showDay(day);
        });
    });
    
    const today = new Date().getDay();
    const days = ['duminica', 'luni', 'marti', 'miercuri', 'joi', 'vineri', 'sambata'];
    const currentDay = days[today];
    
    if (menuData[currentDay]) {
        showDay(currentDay);
    } else {
        showDay('luni'); 
    }
});

function showAllergenInfo(allergen) {
    const allergenInfo = {
        gluten: '🌾 Conține gluten',
        lactoza: '🥛 Conține lactoză',
        oua: '🥚 Conține ouă',
        nuci: '🥜 Conține nuci'
    };
    
    alert(`⚠️ ${allergenInfo[allergen] || 'Verificați ingredientul cu personalul'}`);
}