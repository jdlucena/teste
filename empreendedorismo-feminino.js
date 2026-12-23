const cards = [
        ["users", "Participação", "34,3%", "dos empreendedores no Brasil são mulheres.", "Qual é a participação das mulheres no empreendedorismo brasileiro?", "No 4º trimestre de 2025, 10,4 milhões de mulheres eram empregadoras ou trabalhavam por conta própria, em atividades formais e informais. Elas representavam 34,3% desse total."],
        ["bag", "Trabalho por conta própria", "87,8%", "das donas de negócio trabalham por conta própria.", "Quantas trabalham por conta própria e quantas são empregadoras?", "Cerca de 87,8% das empreendedoras trabalham por conta própria e 12,2% são empregadoras."],
        ["cap", "Escolaridade", "73,9%", "das empreendedoras têm pelo menos o ensino médio completo.", "Como se distribuem as empreendedoras por escolaridade?", "Entre as pessoas donas de negócio, 29% das mulheres e 21% dos homens têm ensino superior. O gráfico agrupa o ensino superior incompleto e os níveis seguintes."],
        ["home", "Domicílio", "53,7%", "das donas de negócio são chefes de domicílio.", "Qual é a posição das empreendedoras no domicílio?", "Mais da metade das donas de negócio são responsáveis pelo domicílio."],
        ["money", "Rendimento", "R$ 2.929,94", "é o rendimento médio real das donas de negócio.", "Qual é o rendimento médio real das empreendedoras?", "Compare o rendimento habitual do trabalho principal e acompanhe a evolução da renda das mulheres."],
        ["calendar", "Faixa etária", "51,3%", "das empreendedoras têm entre 30 e 49 anos.", "Qual é a faixa etária das empreendedoras brasileiras?", "As faixas de 30 a 39 anos e de 40 a 49 anos concentram mais da metade das empreendedoras."]
    ],
    series = [
        [
            ["Total", [8.8, 9.2, 9.7, 10, 9.8, 10.1, 10.2, 10.1, 9.8, 9.8, 9.8, 9.9, 9.8, 9.9, 9.9, 10.2, 10.1, 10.3, 10.3, 10.4]]
        ],
        [
            ["Total", [88.4, 89, 89.2, 88.6, 87.3, 87.2, 86.5, 86.9, 87, 87.2, 87.2, 87.5, 87.2, 86.8, 86.9, 87.5, 87.1, 87.4, 87.4, 87.8]]
        ],
        [
            ["Fundamental completo e Médio incompleto", [13.5, 13.5, 14.5, 14.2, 13.4, 13.8, 13, 12.7, 12.8, 12.9, 12.5, 12.9, 11.8, 11.6, 11.5, 11.5, 10.8, 11, 11.2, 10.8]],
            ["Fundamental incompleto", [15.8, 16.2, 16.8, 17.6, 16.7, 16.6, 17, 16.9, 16.3, 16.2, 15.9, 15.5, 15.2, 15.2, 15.2, 14.7, 14, 13.9, 13.9, 14]],
            ["Médio completo", [36.9, 36.8, 36.3, 35.7, 36.7, 37.3, 36.1, 36.9, 36.4, 36.4, 36.7, 37.2, 36.1, 37.3, 36.7, 37.9, 37.8, 37.1, 37.1, 37.2]],
            ["Sem instrução", [1.5, 1.3, 1.7, 1.9, 1.8, 2, 2.1, 1.9, 2.1, 1.9, 2.1, 1.6, 1.7, 1.7, 1.8, 1.7, 1.6, 1.6, 1.4, 1.3]],
            ["Superior incompleto ou mais", [32.2, 32.3, 30.6, 30.7, 31.4, 30.4, 31.8, 31.5, 32.3, 32.6, 32.8, 32.8, 35.2, 34.2, 34.9, 34.2, 35.7, 36.4, 36.3, 36.7]]
        ],
        [],
        [],
        [
            ["Feminino", [2238.53, 2198.94, 2141.87, 2186.48, 2260.96, 2235.97, 2410.3, 2451.79, 2478.19, 2551.01, 2581.72, 2545.18, 2645.84, 2673.25, 2676.11, 2709, 2821.98, 2806.62, 2856.1, 2929.94]]
        ],
        [
            ["60 anos ou mais", [9.3, 9.5, 10, 10.4, 10.1, 10.5, 11, 11.3, 11.2, 11.4, 11.6, 11.5, 11.8, 12.2, 12.5, 12.7, 12.1, 12.3, 12.4, 13]],
            ["Até 24 anos", [8.1, 8.3, 8.5, 8.4, 8.1, 8.5, 7.7, 7.9, 7.7, 7.5, 7.8, 7.5, 7.3, 7.7, 7.2, 7.1, 7.1, 7.2, 6.7, 6.8]],
            ["De 25 até 29 anos", [10.8, 11.2, 11.5, 11, 11.5, 11.2, 11.2, 10.8, 11, 11, 10.8, 11.1, 10.7, 10.3, 9.9, 9.9, 10.3, 10.8, 10.8, 10.5]],
            ["De 30 até 39 anos", [28.6, 28.1, 27.2, 27.3, 27.7, 27.2, 27, 27.4, 26.8, 26.7, 26, 26.6, 26.7, 26.7, 26.6, 26.5, 26.6, 26.1, 26.2, 25.7]],
            ["De 40 até 49 anos", [24.4, 24.1, 24, 23.7, 24.5, 24.4, 24.2, 24.1, 24.4, 24.6, 25, 24.8, 25.3, 24.9, 25.2, 25.1, 25.3, 25.4, 25, 25.6]],
            ["De 50 até 59 anos", [18.7, 18.8, 18.7, 19.2, 18.2, 18.2, 18.9, 18.4, 19, 18.9, 18.7, 18.5, 18.1, 18.1, 18.5, 18.8, 18.5, 18.2, 18.9, 18.4]]
        ]
    ];
const $ = s => document.querySelector(s),
    all = s => [...document.querySelectorAll(s)]
const menu = $('.menu'),
    nav = $('nav'),
    modal = $('dialog'),
    box = $('#body')

function toggle(open) {
    menu.setAttribute('aria-expanded', open);
    nav.classList.toggle('open', open)
}
// menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click', e => {
    if (!menu.contains(e.target)) toggle(false)
})
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
        toggle(false);
        menu.focus()
    }
})
document.addEventListener('focusin', e => {
    if (!e.target.closest('header')) toggle(false)
})

function current() {
    const links = all('nav a')
    const active = links.filter(a => $(a.hash).getBoundingClientRect().top <= 105).pop() || links[0]
    links.forEach(a => a === active ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'))
}
current();
addEventListener('scroll', current, {
    passive: true
})
const slides = all('.slider article')
let pos = 0

function change(i) {
    pos = (pos + (i ? 1 : -1) + slides.length) % slides.length
    slides.forEach((s, j) => s.hidden = j !== pos)
    $('.controls span').textContent = (pos + 1) + ' / ' + slides.length
}
// A rotação é opcional e para ao interagir com os destaques.
let timer
const auto = $('.auto')

function stop() {
    clearInterval(timer);
    timer = null;
    auto.textContent = 'Reproduzir destaques'
    $('.slider [aria-live]').setAttribute('aria-live', 'polite')
}
auto.onclick = () => {
    if (timer) return stop()
    auto.textContent = 'Pausar destaques'
    $('.slider [aria-live]').setAttribute('aria-live', 'off')
    timer = setInterval(() => change(1), 9000)
}
all('.controls button').forEach((b, i) => b.onclick = () => {
    stop();
    change(i)
})
$('.slider').addEventListener('focusin', e => {
    if (e.target !== auto) stop()
})
document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop()
})

function show(title, large = false) {
    modal.classList.toggle('large', large);
    $('#dt').textContent = title;
    box.replaceChildren();
    modal.showModal();
    modal.scrollTop = 0
}
modal.onclick = e => {
    if (e.target === modal) {
        let r = modal.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close()
    }
}
all('.expand,.mapView').forEach(b => b.onclick = () => {
    const image = b.querySelector('img').cloneNode();
    image.loading = 'eager'
    show(image.alt, true)
    const zoom = document.createElement('button');
    zoom.setAttribute('aria-label', 'Alternar ampliação');
    zoom.append(image);
    zoom.onclick = () => zoom.classList.toggle('wide');
    box.append(zoom)
})
const money = n => n.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
})
const period = j => (j % 4 + 1) + 'º tri/' + (2021 + Math.floor(j / 4))

function meters(data, cash) {
    const max = Math.max(...data.map(d => d[1]))
    for (const [label, n] of data) box.insertAdjacentHTML('beforeend', '<div class="meter">' + label + ' <b>' + (cash ? money(n) : n.toLocaleString('pt-BR') + '%') + '</b><i style="width:' + n / max * 100 + '%"></i></div>')
}
all('[data-detail]').forEach((b, i) => b.onclick = () => {
    show(cards[i][4]);
    box.innerHTML = '<p>' + cards[i][5] + '</p>'
    if (i === 3) meters([
        ['Chefes de domicílio', 53.7],
        ['Cônjuges', 33],
        ['Filhas', 8.6],
        ['Outras posições', 4.7]
    ], false)
    if (i === 4) meters([
        ['Mulheres', 2929.94],
        ['Homens', 3864.12]
    ], true)
    if (i !== 3) {
        const data = series[i >= 4 ? i + 1 : i],
            fmt = n => i === 4 ? money(n) : n.toLocaleString('pt-BR') + (i ? '%' : ' milhões')
        const title = ['Donas de negócio', 'Proporção das que trabalham por conta própria', 'Nível de escolaridade', '', 'Rendimento médio das empreendedoras', 'Faixa etária'][i]
        box.insertAdjacentHTML('beforeend', '<div class="plot"><label>' + title + (data.length > 1 ? '<select>' + data.map(([name]) => '<option>' + name + '</option>').join('') + '</select>' : '') + '</label><div class="readout" aria-live="polite"></div><div class="scale"></div><svg viewBox="0 0 600 160" preserveAspectRatio="none" aria-hidden="true"></svg><input type="range" min="0" max="19" value="19" aria-label="Trimestre"><div class="axis"><span>2021</span><span>2022</span><span>2023</span><span>2024</span><span>2025</span></div></div><details><summary>Ver tabela por trimestre</summary><table><thead><tr><th>Trimestre</th><th>Valor</th></tr></thead><tbody></tbody></table></details>')
        const range = $('.plot input'),
            svg = $('.plot svg'),
            select = $('.plot select')
        if (select) select.selectedIndex = i === 2 ? 2 : 3

        function plot() {
            const [name, values] = data[select ? select.selectedIndex : 0]
            const lo = Math.min(...values),
                hi = Math.max(...values),
                x = j => 12 + j * 576 / 19,
                y = n => 134 - 110 * (n - lo) / (hi - lo)
            $('.scale').textContent = "Mínimo de " + fmt(lo) + " · Máximo de " + fmt(hi)
            const points = values.map((n, j) => x(j) + ',' + y(n)).join(' ')
            svg.innerHTML = [24, 79, 134].map(h => '<path d="M0 ' + h + 'H600" stroke="#E2E8F0"/>').join('') + '<polygon fill="#E8F4FC" points="12,150 ' + points + ' 588,150"/><polyline points="' + points + '" fill="none" stroke="#2A4FDA" stroke-width="3" vector-effect="non-scaling-stroke"/>' + values.map((n, j) => '<circle cx="' + x(j) + '" cy="' + y(n) + '" r="4" fill="#2A4FDA"><title>' + period(j) + ' · ' + fmt(n) + '</title></circle>').join('') + '<line y1="5" y2="150" stroke="#0B2574" stroke-dasharray="4 3"/>'
            $('dialog tbody').innerHTML = values.map((n, j) => '<tr><th scope="row">' + period(j) + '</th><td>' + fmt(n) + '</td></tr>').join('')
            $('dialog table').setAttribute('aria-label', select ? name : title)
            range.oninput = () => {
                const j = +range.value,
                    text = period(j) + ' · ' + fmt(values[j])
                range.setAttribute('aria-valuetext', text);
                $('.readout').textContent = text
                for (const key of ['x1', 'x2']) svg.querySelector('line').setAttribute(key, x(j))
                svg.querySelectorAll('circle').forEach((c, k) => c.setAttribute('r', k === j ? 8 : 4))
            }
            range.oninput()
        }
        svg.onpointermove = svg.onclick = e => {
            range.value = Math.round(((e.clientX - svg.getBoundingClientRect().left) / svg.clientWidth * 600 - 12) * 19 / 576);
            range.oninput()
        }
        if (select) select.onchange = plot
        plot()
    }
    box.insertAdjacentHTML('beforeend', '<small>Fonte: PNAD Contínua · 4º trimestre de 2025</small>')
})