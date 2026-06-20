// Data makanan

let makanan = [
    {
        nama: "Nasi Goreng",
        harga: "Rp 15.000",
        gambar: "https://images.unsplash.com/photo-1603133872878-684f208fb84b",
        wa: "6282282215587"
    },
    {
        nama: "Ayam Geprek",
        harga: "Rp 12.000",
        gambar: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec",
        wa: "6281234567890"
    },
    {
        nama: "Burger",
        harga: "Rp 20.000",
        gambar: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
        wa: "6281234567890"
    }
];

// Data minuman (contoh)
let minuman = [
    {
        nama: "Es Teh",
        harga: "Rp 5.000",
        gambar: "https://akcdn.detik.net.id/community/media/visual/2020/05/14/0af32d8b-36b7-4555-8e79-4fd54c98f795.jpeg?w=700&q=90",
        wa: "6281234567890"
    },
    {
        nama: "Jus Jeruk",
        harga: "Rp 10.000",
        gambar: "https://mediaindonesia.gumlet.io/news/2023/10/71e0731b190b897f4f412c712314d02e.jpg?w=700&dpr=1.3",
        wa: "6281234567890"
    },
    {
        nama: "Kopi Tubruk",
        harga: "Rp 8.000",
        gambar: "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
        wa: "6281234567890"
    }
];


// tempat produk

let produk = document.getElementById("produk");

// SVG star icon (inline) to avoid encoding issues
const STAR_SVG = `<svg class="star-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 .587l3.668 7.431L23.6 9.75l-5.8 5.656L19.337 24 12 19.897 4.663 24l1.537-8.594L.4 9.75l7.932-1.732L12 .587z"/></svg>`;


// menampilkan makanan

function renderSection(title, items){
        produk.innerHTML += `<h2 class="section-title">${title}</h2>`;
        items.forEach((item)=>{
                // key unik untuk penyimpanan rating
                let key = (title + '_' + item.nama).replace(/\s+/g,'_');

                produk.innerHTML += `

                <div class="card">

                <img src="${item.gambar}">

                <h2>${item.nama}</h2>

                <p class="harga">
                ${item.harga}
                </p>

                                <div class="rating" data-key="${key}">
                    <span class="stars">
                        <span class="star" data-value="1">${STAR_SVG}</span>
                        <span class="star" data-value="2">${STAR_SVG}</span>
                        <span class="star" data-value="3">${STAR_SVG}</span>
                        <span class="star" data-value="4">${STAR_SVG}</span>
                        <span class="star" data-value="5">${STAR_SVG}</span>
                    </span>
                    <span class="rating-info">(0)</span>
                </div>


                <button onclick="chatWA('${item.nama}','${item.wa}')">

                Chat Penjual

                </button>


                </div>

                `;
        });
}

// render makanan dan minuman
renderSection('Makanan', makanan);
renderSection('Minuman', minuman);

// setelah merender, pasang handler rating
initRatings();



// fungsi WhatsApp

function chatWA(nama, nomor){

let pesan =
"Halo penjual, saya mau pesan " + nama;


let link =
"https://wa.me/" 
+ nomor 
+ "?text="
+ encodeURIComponent(pesan);


window.open(link,"_blank");

}


// ===== Rating logic (localStorage) =====

function loadRatings(){
    try{
        return JSON.parse(localStorage.getItem('ratings') || '{}');
    }catch(e){
        return {};
    }
}

function saveRatings(obj){
    localStorage.setItem('ratings', JSON.stringify(obj));
}

function initRatings(){
    const all = loadRatings();

    // attach testimonial buttons and form containers to each card
    document.querySelectorAll('.card').forEach(card=>{
        const key = card.querySelector('.rating')?.dataset.key;
        if(!key) return;

        // lihat testimoni button
        let viewBtn = card.querySelector('.btn-testimoni');
        if(!viewBtn){
            viewBtn = document.createElement('button');
            viewBtn.className = 'btn-testimoni';
            viewBtn.textContent = 'Lihat Testimoni';
            card.appendChild(viewBtn);
        }

        // tulis testimoni button (buka form)
        let writeBtn = card.querySelector('.btn-write-testimoni');
        if(!writeBtn){
            writeBtn = document.createElement('button');
            writeBtn.className = 'btn-write-testimoni';
            writeBtn.textContent = 'Tulis Testimoni';
            card.appendChild(writeBtn);
        }

        // testimonials container
        let tcont = card.querySelector('.testimonials');
        if(!tcont){
            tcont = document.createElement('div');
            tcont.className = 'testimonials';
            tcont.style.display = 'none';
            card.appendChild(tcont);
        }

        // form container (hidden)
        let fcont = card.querySelector('.testimoni-form');
        if(!fcont){
            fcont = document.createElement('div');
            fcont.className = 'testimoni-form';
            fcont.style.display = 'none';
            fcont.innerHTML = `
                <div class="form-row">
                  <label>Rating:</label>
                  <select class="form-rating">
                    <option value="5">5</option>
                    <option value="4">4</option>
                    <option value="3">3</option>
                    <option value="2">2</option>
                    <option value="1">1</option>
                  </select>
                </div>
                <div class="form-row">
                  <label>Testimoni:</label>
                  <textarea class="form-text" rows="3"></textarea>
                </div>
                <div class="form-actions">
                  <button class="form-submit">Kirim</button>
                  <button class="form-cancel">Batal</button>
                </div>
            `;
            card.appendChild(fcont);
        }

        // view toggle
        viewBtn.addEventListener('click', ()=>{
            if(tcont.style.display === 'none'){
                const reviews = loadRatings()[key] || [];
                renderTestimonials(tcont, reviews);
                tcont.style.display = 'block';
                viewBtn.textContent = 'Sembunyikan Testimoni';
            }else{
                tcont.style.display = 'none';
                viewBtn.textContent = 'Lihat Testimoni';
            }
        });

        // open write form
        writeBtn.addEventListener('click', ()=>{
            openTestimonialForm(card, key);
        });

        // handle form actions
        const submitBtn = fcont.querySelector('.form-submit');
        const cancelBtn = fcont.querySelector('.form-cancel');
        submitBtn.addEventListener('click', ()=>{
            submitTestimonialForm(fcont, key, card);
        });
        cancelBtn.addEventListener('click', ()=>{ fcont.style.display='none'; });
    });

    // rating stars behavior
    document.querySelectorAll('.rating').forEach(rEl =>{
        const key = rEl.dataset.key;
        const info = rEl.querySelector('.rating-info');
        const stars = Array.from(rEl.querySelectorAll('.star'));

        // tampilkan nilai awal berdasarkan reviews (1 desimal)
        const reviews = all[key] || [];
        const stats = calcStatsFromReviews(reviews);
        updateStarDisplay(stars, stats.avg);
        info.textContent = `${stats.avg.toFixed(1)} (${stats.count})`;

        // pasang event click: buka form dengan nilai terpilih
        stars.forEach(s => {
            s.addEventListener('click', ()=>{
                const value = Number(s.dataset.value);
                const card = rEl.closest('.card');
                openTestimonialForm(card, key, value);
            });
            s.addEventListener('mouseover', ()=>{
                const v = Number(s.dataset.value);
                updateStarDisplay(stars, v, true);
            });
        });

        rEl.addEventListener('mouseleave', ()=>{
            const curReviews = loadRatings()[key] || [];
            const curStats = calcStatsFromReviews(curReviews);
            updateStarDisplay(stars, curStats.avg);
        });
    });
}

function openTestimonialForm(card, key, preValue){
    const fcont = card.querySelector('.testimoni-form');
    if(!fcont) return;
    const select = fcont.querySelector('.form-rating');
    const textarea = fcont.querySelector('.form-text');
    if(preValue) select.value = String(preValue);
    textarea.value = '';
    fcont.style.display = 'block';
    textarea.focus();
}

function submitTestimonialForm(fcont, key, card){
    const select = fcont.querySelector('.form-rating');
    const textarea = fcont.querySelector('.form-text');
    const val = Number(select.value || 0);
    const text = textarea.value || '';
    const review = {value: val, text: text, time: Date.now()};
    const data = loadRatings();
    if(!Array.isArray(data[key])) data[key] = [];
    data[key].push(review);
    saveRatings(data);

    // update UI counts and stars
    const rEl = card.querySelector('.rating');
    const stars = Array.from(rEl.querySelectorAll('.star'));
    const info = rEl.querySelector('.rating-info');
    const stats = calcStatsFromReviews(data[key]);
    updateStarDisplay(stars, stats.avg);
    info.textContent = `${stats.avg.toFixed(1)} (${stats.count})`;

    // append testimonial if visible
    const tcont = card.querySelector('.testimonials');
    if(tcont && tcont.style.display !== 'none') appendTestimonial(tcont, review);

    fcont.style.display = 'none';
}

function calcStatsFromReviews(reviews){
    const count = reviews.length;
    if(count === 0) return {avg:0, count:0};
    const sum = reviews.reduce((s,r)=>s + (r.value||0),0);
    return {avg: sum / count, count};
}

function renderTestimonials(container, reviews){
    container.innerHTML = '';
    if(!reviews || reviews.length === 0){
        container.innerHTML = '<div class="no-testimoni">Belum ada testimoni.</div>';
        return;
    }
    reviews.slice().reverse().forEach(r => appendTestimonial(container, r));
}

function appendTestimonial(container, review){
    const div = document.createElement('div');
    div.className = 'testimonial-item';
    const date = new Date(review.time || Date.now());
    const count = Math.round(review.value||0);
    let stars = '';
    for(let i=0;i<count;i++) stars += STAR_SVG;
    div.innerHTML = `<div class="testimonial-stars">${stars}</div><div class="testimonial-text">${escapeHtml(review.text||'')}</div><div class="testimonial-time">${date.toLocaleString()}</div>`;
    container.prepend(div);
}

function escapeHtml(s){
    return String(s).replace(/[&<>"']/g, function(m){
        return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m];
    });
}

function updateStarDisplay(stars, avg, isPreview=false){
    // jika isPreview true, isi sampai nilai integer 'avg'
    const fillTo = isPreview ? Math.round(avg) : Math.round(avg);
    stars.forEach(s=>{
        const v = Number(s.dataset.value);
        if(v <= fillTo){
            s.classList.add('filled');
        }else{
            s.classList.remove('filled');
        }
    });
}