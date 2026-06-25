const form = document.getElementById('enrollmentForm');

if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        
        const parentName = document.getElementById('parentName');
        if (parentName && parentName.value.trim().length < 2) {
            parentName.classList.add('is-invalid');
            isValid = false;
        } else if (parentName) {
            parentName.classList.remove('is-invalid');
        }
        
        const phone = document.getElementById('phone');
        const phoneRegex = /^[0-9]{9,15}$/;
        if (phone && !phoneRegex.test(phone.value.trim())) {
            phone.classList.add('is-invalid');
            isValid = false;
        } else if (phone) {
            phone.classList.remove('is-invalid');
        }
        
        const email = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email && !emailRegex.test(email.value.trim())) {
            email.classList.add('is-invalid');
            isValid = false;
        } else if (email) {
            email.classList.remove('is-invalid');
        }
        
        const childName = document.getElementById('childName');
        if (childName && childName.value.trim().length < 2) {
            childName.classList.add('is-invalid');
            isValid = false;
        } else if (childName) {
            childName.classList.remove('is-invalid');
        }
        
        const age = document.getElementById('age');
        if (age && (age.value < 1 || age.value > 12)) {
            age.classList.add('is-invalid');
            isValid = false;
        } else if (age) {
            age.classList.remove('is-invalid');
        }
        
        const program = document.getElementById('program');
        if (program && program.value === '') {
            program.classList.add('is-invalid');
            isValid = false;
        } else if (program) {
            program.classList.remove('is-invalid');
        }
        
        if (isValid) {
            console.log("✅ Datele trimise:", {
                nume_parinte: parentName.value.trim(),
                telefon: phone.value.trim(),
                email: email.value.trim(),
                nume_copil: childName.value.trim(),
                varsta: age.value,
                program: program.value,
                mesaj: document.getElementById('message')?.value.trim() || ''
            });
            
            alert('✅ Formular trimis cu succes! Vom reveni în maxim 24 de ore.');
            form.reset();
        } else {
            alert('❌ Vă rugăm să completați corect toate câmpurile obligatorii.');
        }
    });
    
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            this.classList.remove('is-invalid');
        });
    });
}