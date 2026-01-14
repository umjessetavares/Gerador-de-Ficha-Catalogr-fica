document.addEventListener('DOMContentLoaded', () => {
    const { jsPDF } = window.jspdf;

    const inputs = {
        surname: document.getElementById('authorSurname'),
        name: document.getElementById('authorName'),
        title: document.getElementById('title'),
        subtitle: document.getElementById('subtitle'),
        edition: document.getElementById('edition'),
        year: document.getElementById('year'),
        city: document.getElementById('city'),
        publisher: document.getElementById('publisher'),
        pages: document.getElementById('pages'),
        isbn: document.getElementById('isbn'),
        notes: document.getElementById('notes'),
        subjects: document.getElementById('subjects'),
        cdd: document.getElementById('cdd'),
        cdu: document.getElementById('cdu'),
        cutter: document.getElementById('cutter'),
        // Novos campos separados
        libName: document.getElementById('libName'),
        libCRB: document.getElementById('libCRB'),
        instInfo: document.getElementById('instInfo')
    };

    const prev = {
        cutter: document.getElementById('prevCutter'),
        author: document.getElementById('prevAuthor'),
        body: document.getElementById('prevBody'),
        phys: document.getElementById('prevPhys'),
        notes: document.getElementById('prevNotes'),
        isbn: document.getElementById('prevIsbn'),
        subjects: document.getElementById('prevSubjects'),
        cdd: document.getElementById('prevCdd'),
        cdu: document.getElementById('prevCdu'),
        lib: document.getElementById('prevLib'),
        inst: document.getElementById('prevInst')
    };

    function updateCard() {
        const surname = inputs.surname.value;
        const name = inputs.name.value;
        
        // Cutter
        prev.cutter.innerText = inputs.cutter.value;

        // Autor
        prev.author.innerText = surname && name ? `${surname}, ${name}.` : '';

        // Corpo
        let text = '';
        text += inputs.title.value;
        if(inputs.subtitle.value) text += `: ${inputs.subtitle.value}`;
        
        if(name && surname) text += ` / ${name} ${surname}.`;
        else text += '.';

        if(inputs.edition.value) text += ` -- ${inputs.edition.value}`; 

        let imprenta = '';
        if(inputs.city.value) imprenta += ` -- ${inputs.city.value}`; 
        if(inputs.publisher.value) imprenta += ` : ${inputs.publisher.value}`; 
        if(inputs.year.value) imprenta += `, ${inputs.year.value}.`; 
        
        text += imprenta;
        prev.body.innerText = text;

        // Física e Notas
        prev.phys.innerText = inputs.pages.value ? `${inputs.pages.value}` : '';
        prev.notes.innerText = inputs.notes.value;
        prev.isbn.innerText = inputs.isbn.value ? `ISBN ${inputs.isbn.value}` : '';
        prev.subjects.innerText = inputs.subjects.value;

        // Rodapé Institucional
        prev.inst.innerText = inputs.instInfo.value;
        prev.cdd.innerText = inputs.cdd.value ? `CDD ${inputs.cdd.value}` : '';
        prev.cdu.innerText = inputs.cdu.value ? `CDU ${inputs.cdu.value}` : '';

        // --- LÓGICA DO BIBLIOTECÁRIO ---
        const lName = inputs.libName.value;
        const lCrb = inputs.libCRB.value;
        
        if (lName) {
            // Monta o texto automaticamente
            let libText = `Bibliotecário(a): ${lName}`;
            if (lCrb) libText += ` - ${lCrb}`;
            prev.lib.innerText = libText;
        } else {
            prev.lib.innerText = '';
        }
    }

    Object.values(inputs).forEach(el => el.addEventListener('input', updateCard));

    document.getElementById('btnCalcCutter').onclick = () => {
        const s = inputs.surname.value;
        const t = inputs.title.value;
        if(!s) return;
        const first = s.charAt(0).toUpperCase();
        let num = 0;
        const sub = s.substring(1, 4).toLowerCase();
        for(let i=0; i<sub.length; i++) num += sub.charCodeAt(i);
        const code = (num % 899) + 100;
        const titleL = t ? t.charAt(0).toLowerCase() : '';
        inputs.cutter.value = `${first}${code}${titleL}`;
        updateCard();
    };

    // --- PDF ---
    document.getElementById('btnDownload').onclick = () => {
        const doc = new jsPDF({ orientation: 'landscape', unit: 'cm', format: [12.5, 7.5] });
        doc.setFont("times", "normal");
        doc.setFontSize(10);
        doc.rect(0, 0, 12.5, 7.5); 

        const cutterX = 1.3;
        const textX = 3.0;
        const width = 8.5; 
        let cursorY = 1.5;

        doc.text(inputs.cutter.value, cutterX, 2.0);

        if(prev.author.innerText) {
            doc.text(prev.author.innerText, textX, cursorY);
            cursorY += 0.5;
        }

        const indentSpace = "      "; 
        const bodyRaw = indentSpace + prev.body.innerText;
        const bodyLines = doc.splitTextToSize(bodyRaw, width);
        doc.text(bodyLines, textX, cursorY);
        cursorY += (bodyLines.length * 0.45);

        doc.text(indentSpace + prev.phys.innerText, textX, cursorY);
        cursorY += 0.5;

        if(prev.notes.innerText) {
            const notesLines = doc.splitTextToSize(indentSpace + prev.notes.innerText, width);
            doc.text(notesLines, textX, cursorY);
            cursorY += (notesLines.length * 0.45);
        }

        if(prev.isbn.innerText) {
            doc.text(indentSpace + prev.isbn.innerText, textX, cursorY);
            cursorY += 0.5;
        }

        const subjLines = doc.splitTextToSize(indentSpace + prev.subjects.innerText, width);
        doc.text(subjLines, textX, cursorY);

        doc.setFontSize(9);
        doc.text(prev.inst.innerText, 1.5, 6.8); 
        if(prev.cdd.innerText) doc.text(prev.cdd.innerText, 11.5, 6.4, { align: 'right' });
        if(prev.cdu.innerText) doc.text(prev.cdu.innerText, 11.5, 6.8, { align: 'right' });

        // Bibliotecário Centralizado
        doc.setFontSize(8);
        doc.text(prev.lib.innerText, 6.25, 7.2, { align: 'center' });

        doc.save(`ficha_${inputs.surname.value}.pdf`);
    };

    document.getElementById('btnClear').onclick = () => {
        Object.values(inputs).forEach(el => el.value = '');
        updateCard();
    };

    // Tema
    const toggleSwitch = document.querySelector('#checkbox');
    const setTheme = (t) => {
        document.documentElement.setAttribute('data-theme', t);
        localStorage.setItem('theme', t);
        toggleSwitch.checked = (t === 'dark');
        document.getElementById('theme-icon').innerText = (t === 'dark') ? '☀️' : '🌙';
    };
    toggleSwitch.addEventListener('change', (e) => setTheme(e.target.checked ? 'dark' : 'light'));
    setTheme(localStorage.getItem('theme') || 'light');
});
