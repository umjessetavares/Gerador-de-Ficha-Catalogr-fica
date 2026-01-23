document.addEventListener('DOMContentLoaded', () => {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('./service-worker.js').catch(console.error);
    }

    // LISTA DE CAMPOS
    const fields = [
        'surname', 'name', 'title', 'subtitle', 'origTitle', 'organizer', 'translator', 
        'illustrator', 'prefaciator', 'edition', 'year', 'city', 'publisher', 
        'pages', 'dimensions', 'series', 'isbn', 'materialType', 'notes', 
        'subjects', 'cdd', 'cdu', 'cutter', 'libName', 'libCRB', 'instInfo'
    ];
    
    // Mapeamento
    const inputs = fields.reduce((acc, id) => {
        const domId = id === 'surname' ? 'authorSurname' : id === 'name' ? 'authorName' : id;
        acc[id] = document.getElementById(domId);
        return acc;
    }, {});

    const prev = {
        cutter: document.getElementById('prevCutter'),
        author: document.getElementById('prevAuthor'),
        body: document.getElementById('prevBody'),
        phys: document.getElementById('prevPhys'),
        series: document.getElementById('prevSeries'),
        notes: document.getElementById('prevNotes'),
        isbn: document.getElementById('prevIsbn'),
        subjects: document.getElementById('prevSubjects'),
        cdd: document.getElementById('prevCdd'),
        cdu: document.getElementById('prevCdu'),
        lib: document.getElementById('prevLib'),
        inst: document.getElementById('prevInst')
    };

    function v(k) { return inputs[k] ? inputs[k].value.trim() : ''; }

    function updateCard() {
        // 1. Cabeçalho
        prev.author.textContent = (v('surname') && v('name')) ? `${v('surname')}, ${v('name')}.` : '';

        // 2. Corpo (Título / Resp)
        let titleBlock = v('title');
        if (v('subtitle')) titleBlock += `: ${v('subtitle')}`;
        
        const resp = [];
        if (v('name') && v('surname')) resp.push(`/ ${v('name')} ${v('surname')}`);
        if (v('organizer')) resp.push(`; organização de ${v('organizer')}`);
        if (v('translator')) resp.push(`; tradução de ${v('translator')}`);
        if (v('illustrator')) resp.push(`; ilustrações de ${v('illustrator')}`);
        if (v('prefaciator')) resp.push(`; prefácio de ${v('prefaciator')}`);

        let bodyText = titleBlock + (resp.length > 0 ? ` ${resp.join(' ')}.` : '.');

        // 3. Edição e Publicação
        if (v('edition')) bodyText += ` -- ${v('edition')}.`;
        
        const pub = [];
        if (v('city')) pub.push(` -- ${v('city')}`);
        if (v('publisher')) pub.push(` : ${v('publisher')}`);
        if (v('year')) pub.push(`, ${v('year')}.`);
        bodyText += pub.join('');

        prev.body.textContent = bodyText;

        // 4. Descrição Física e Suporte (Campo Texto Livre)
        let physText = v('pages');
        if (v('dimensions')) physText += ` ; ${v('dimensions')}.`;
        
        // Se o usuário digitou algo no suporte (ex: "E-book"), adicionamos entre parênteses ou conforme RDA
        if (v('materialType')) {
            physText += ` -- (${v('materialType')}).`; 
        }
        
        prev.phys.textContent = physText;

        // 5. Notas e Título Original
        let fullNotes = v('notes');
        if (v('origTitle')) fullNotes = `Tradução de: ${v('origTitle')}.\n` + fullNotes;
        prev.notes.textContent = fullNotes;

        // 6. Restante
        prev.cutter.textContent = v('cutter');
        prev.series.textContent = v('series');
        prev.isbn.textContent = v('isbn') ? `ISBN ${v('isbn')}` : '';
        prev.subjects.textContent = v('subjects');
        prev.inst.textContent = v('instInfo');
        prev.cdd.textContent = v('cdd') ? `CDD ${v('cdd')}` : '';
        prev.cdu.textContent = v('cdu') ? `CDU ${v('cdu')}` : '';

        const lib = [v('libName'), v('libCRB')].filter(Boolean).join(' - ');
        prev.lib.textContent = lib ? `Bibliotecário(a): ${lib}` : '';
    }

    Object.values(inputs).forEach(el => el && el.addEventListener('input', updateCard));

    // --- Lógica do Modo Noturno (Correção) ---
    const toggleSwitch = document.querySelector('#checkbox');
    const setTheme = (theme) => {
        // Define o atributo no HTML, que o CSS usa para trocar as variáveis
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        toggleSwitch.checked = (theme === 'dark');
        document.getElementById('theme-icon').textContent = (theme === 'dark') ? '☀️' : '🌙';
    };
    
    // Listener de troca
    toggleSwitch.addEventListener('change', (e) => {
        setTheme(e.target.checked ? 'dark' : 'light');
    });
    
    // Carregar preferência salva
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);

    // --- Cutter ---
    document.getElementById('btnCalcCutter').onclick = () => {
        const s = v('surname'), t = v('title');
        if (!s) return;
        const code = (s.substring(1,4).split('').reduce((a,b)=>a+b.charCodeAt(0),0) % 899) + 100;
        inputs.cutter.value = `${s[0].toUpperCase()}${code}${t ? t[0].toLowerCase() : ''}`;
        updateCard();
    };

    document.getElementById('btnClear').onclick = () => {
        Object.values(inputs).forEach(el => el && (el.value = ''));
        updateCard();
    };

    // --- PDF ---
    document.getElementById('btnDownload').onclick = () => {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF({ orientation: 'landscape', unit: 'cm', format: [12.5, 7.5] });
        doc.setFont("times", "normal");
        
        const draw = (txt, x, y, size, align='left', w=8.5) => {
            if(!txt) return 0;
            doc.setFontSize(size);
            const lines = doc.splitTextToSize(txt, w);
            doc.text(lines, x, y, { align });
            return lines.length * 0.45;
        };

        let y = 1.5;
        draw(prev.cutter.textContent, 1.3, 2.0, 10, 'left', 1.5);
        y += draw(prev.author.textContent, 3.0, y, 10);
        y += draw("      " + prev.body.textContent, 3.0, y, 10);
        y += draw("      " + prev.phys.textContent, 3.0, y, 10);
        if(v('series')) y += draw("      " + v('series'), 3.0, y, 10);
        y += draw("      " + prev.notes.textContent, 3.0, y, 10);
        if(v('isbn')) y += draw("      " + prev.isbn.textContent, 3.0, y, 10);
        draw("      " + v('subjects'), 3.0, y, 10);

        doc.setFontSize(9);
        doc.text(v('instInfo'), 1.5, 6.8);
        if(v('cdd')) doc.text(`CDD ${v('cdd')}`, 11.5, 6.4, {align:'right'});
        if(v('cdu')) doc.text(`CDU ${v('cdu')}`, 11.5, 6.8, {align:'right'});
        doc.setFontSize(8);
        doc.text(prev.lib.textContent, 6.25, 7.2, {align:'center'});

        doc.save(`ficha_${v('surname') || 'gerada'}.pdf`);
    };
});
