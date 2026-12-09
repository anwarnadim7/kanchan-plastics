(function(){
  var KP_PRODUCTS = [{"id": 0, "slug": "star-bucket-printed", "name": "Star Bucket \u2014 Printed", "sizes": "13 L & 16 L", "colors": ["Printed"], "cat": "buckets", "img": "/assets/products/star-bucket-printed.jpg"}, {"id": 1, "slug": "frosty-bucket-blue", "name": "Frosty Bucket \u2014 Blue", "sizes": "11 L, 13 L & 16 L", "colors": ["Blue"], "cat": "buckets", "img": "/assets/products/frosty-bucket-blue.jpg"}, {"id": 2, "slug": "star-bucket", "name": "Star Bucket", "sizes": "13 L, 16 L & 18 L", "colors": ["Yellow", "Orange", "Pink"], "cat": "buckets", "img": "/assets/products/star-bucket.jpg"}, {"id": 3, "slug": "spiral-bucket", "name": "Spiral Bucket", "sizes": "11 L, 13 L & 16 L", "colors": ["Yellow", "Orange", "Blue", "Red"], "cat": "buckets", "img": "/assets/products/spiral-bucket.jpg"}, {"id": 4, "slug": "ribbed-bucket-lid", "name": "Ribbed Bucket + Lid", "sizes": "5, 7, 13, 16, 18 & 20 L", "colors": ["Blue", "Green", "Peach", "Pink", "Red"], "cat": "buckets", "img": "/assets/products/ribbed-bucket-lid.jpg"}, {"id": 5, "slug": "ribbed-bucket-transparent-lid", "name": "Ribbed Bucket + Transparent Lid", "sizes": "With transparent lid", "colors": ["Blue", "Green", "Pink", "White"], "cat": "buckets", "img": "/assets/products/ribbed-bucket-transparent-lid.jpg"}, {"id": 6, "slug": "hector-bucket", "name": "Hector Bucket", "sizes": "Heavy-duty bucket", "colors": ["Blue"], "cat": "buckets", "img": "/assets/products/hector-bucket.jpg"}, {"id": 7, "slug": "bathroom-set-1", "name": "Bathroom Set 1", "sizes": "Bucket, mug & accessories", "colors": ["Blue"], "cat": "buckets", "img": "/assets/products/bathroom-set-1.jpg"}, {"id": 8, "slug": "bathroom-set-4", "name": "Bathroom Set 4", "sizes": "Bucket, mug & accessories", "colors": ["Green", "Red"], "cat": "buckets", "img": "/assets/products/bathroom-set-4.jpg"}, {"id": 9, "slug": "swing-dustbin-30-l", "name": "Swing Dustbin 30 L", "sizes": "30 litres", "colors": ["Red", "Yellow", "Blue", "Black"], "cat": "dustbins", "img": "/assets/products/swing-dustbin-30-l.jpg"}, {"id": 10, "slug": "pedal-dustbin", "name": "Pedal Dustbin", "sizes": "Pedal-operated, with lid", "colors": ["Black", "Blue", "Yellow", "Red"], "cat": "dustbins", "img": "/assets/products/pedal-dustbin.jpg"}, {"id": 11, "slug": "jally-net-dustbin", "name": "Jally (Net) Dustbin", "sizes": "Net / jally body", "colors": ["Pink", "Red", "Blue", "Green"], "cat": "dustbins", "img": "/assets/products/jally-net-dustbin.jpg"}, {"id": 12, "slug": "plain-dustbin-10-l", "name": "Plain Dustbin 10 L", "sizes": "10 litres", "colors": ["Blue", "Red", "Green", "Pink"], "cat": "dustbins", "img": "/assets/products/plain-dustbin-10-l.jpg"}, {"id": 13, "slug": "dust-pan", "name": "Dust Pan", "sizes": "With handle", "colors": ["Blue", "Green", "Red"], "cat": "dustbins", "img": "/assets/products/dust-pan.jpg"}, {"id": 14, "slug": "deep-tub", "name": "Deep Tub", "sizes": "18 L & 25 L", "colors": ["Peach", "Red", "Pink"], "cat": "tubs", "img": "/assets/products/deep-tub.jpg"}, {"id": 15, "slug": "deep-tub-red", "name": "Deep Tub \u2014 Red", "sizes": "18 L & 25 L", "colors": ["Red"], "cat": "tubs", "img": "/assets/products/deep-tub-red.jpg"}, {"id": 16, "slug": "basin", "name": "Basin", "sizes": "14, 16, 18 & 20 L", "colors": ["Pink", "Peach", "Red", "Green", "Blue"], "cat": "tubs", "img": "/assets/products/basin.jpg"}, {"id": 17, "slug": "container-set", "name": "Container Set", "sizes": "Nested set with lids", "colors": ["Blue", "Green", "Red"], "cat": "storage", "img": "/assets/products/container-set.jpg"}, {"id": 18, "slug": "square-container", "name": "Square Container", "sizes": "13 litres", "colors": ["White", "Blue"], "cat": "storage", "img": "/assets/products/square-container.jpg"}, {"id": 19, "slug": "storage-container", "name": "Storage Container", "sizes": "5, 7 & 10 L", "colors": ["Red", "Blue", "Green"], "cat": "storage", "img": "/assets/products/storage-container.jpg"}, {"id": 20, "slug": "euro-container", "name": "Euro Container", "sizes": "With cover", "colors": ["Blue", "Green", "Pink"], "cat": "storage", "img": "/assets/products/euro-container.jpg"}, {"id": 21, "slug": "rani-mug", "name": "Rani Mug", "sizes": "1000 ml & 1500 ml", "colors": ["Orange"], "cat": "mugs", "img": "/assets/products/rani-mug.jpg"}, {"id": 22, "slug": "prince-mug", "name": "Prince Mug", "sizes": "1000 ml & 1500 ml", "colors": ["Blue", "Red"], "cat": "mugs", "img": "/assets/products/prince-mug.jpg"}, {"id": 23, "slug": "bathroom-mug", "name": "Bathroom Mug", "sizes": "1000 ml & 1500 ml", "colors": ["Blue", "Orange", "Red", "Yellow", "Green", "Peach", "Pink"], "cat": "mugs", "img": "/assets/products/bathroom-mug.jpg"}, {"id": 24, "slug": "water-jug-blue", "name": "Water Jug \u2014 Blue", "sizes": "Bathroom / kitchen jug", "colors": ["Blue"], "cat": "mugs", "img": "/assets/products/water-jug-blue.jpg"}, {"id": 25, "slug": "round-stool", "name": "Round Stool", "sizes": "Bathroom / household stool", "colors": ["Blue", "Green", "Orange"], "cat": "stools", "img": "/assets/products/round-stool.jpg"}, {"id": 26, "slug": "round-stool-orange", "name": "Round Stool \u2014 Orange", "sizes": "Bathroom / household stool", "colors": ["Orange"], "cat": "stools", "img": "/assets/products/round-stool-orange.jpg"}, {"id": 27, "slug": "patla-low-stool", "name": "Patla (Low Stool)", "sizes": "Floor-level seating", "colors": ["Red", "Blue", "Green", "Yellow"], "cat": "stools", "img": "/assets/products/patla-low-stool.jpg"}, {"id": 28, "slug": "bowl", "name": "Bowl", "sizes": "Kitchen / dining bowl", "colors": ["Blue", "Green", "Purple", "Red", "Yellow"], "cat": "essentials", "img": "/assets/products/bowl.jpg"}, {"id": 29, "slug": "soap-case", "name": "Soap Case", "sizes": "Bathroom soap case", "colors": ["Blue", "Pink", "Green"], "cat": "essentials", "img": "/assets/products/soap-case.jpg"}, {"id": 30, "slug": "kulla", "name": "Kulla", "sizes": "Household kulla", "colors": ["Green", "Orange", "Red"], "cat": "essentials", "img": "/assets/products/kulla.jpg"}, {"id": 31, "slug": "vegetable-basket", "name": "Vegetable Basket", "sizes": "Kitchen veg basket", "colors": ["Green", "Red"], "cat": "essentials", "img": "/assets/products/vegetable-basket.jpg"}, {"id": 32, "slug": "hanger", "name": "Hanger", "sizes": "Clothes hanger", "colors": ["Blue", "Red", "Green"], "cat": "essentials", "img": "/assets/products/hanger.jpg"}, {"id": 33, "slug": "medicine-box", "name": "Medicine Box", "sizes": "Home medicine storage", "colors": ["White", "Blue"], "cat": "essentials", "img": "/assets/products/medicine-box.jpg"}, {"id": 34, "slug": "milk-tray", "name": "Milk Tray", "sizes": "Milk / utility tray", "colors": ["Blue", "Green"], "cat": "essentials", "img": "/assets/products/milk-tray.jpg"}];
  var PHONE = '919437055591';
  var EMAIL = 'kanchanplastics09@gmail.com';
  var KEY = 'kanchan-basket';
  function getBasket(){
    try {
      var b = JSON.parse(localStorage.getItem(KEY) || '[]');
      return Array.isArray(b) ? b.filter(function(id){ return KP_PRODUCTS[id]; }) : [];
    } catch(e){ return []; }
  }
  function saveBasket(b){ try { localStorage.setItem(KEY, JSON.stringify(b)); } catch(e){} }
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); }

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  var burger = document.getElementById('burger'), mainNav = document.getElementById('mainNav');
  if (burger && mainNav) burger.addEventListener('click', function(){
    var open = mainNav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  if (mainNav) mainNav.addEventListener('click', function(e){
    if (e.target.tagName === 'A') {
      mainNav.classList.remove('open');
      if (burger) burger.setAttribute('aria-expanded', 'false');
    }
  });

  function toast(msg){
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg; t.classList.add('show');
    clearTimeout(t._h); t._h = setTimeout(function(){ t.classList.remove('show'); }, 2600);
  }

  function updateBadge(){
    var bc = document.getElementById('basketCount');
    if (!bc) return;
    var n = getBasket().length;
    bc.textContent = n; bc.hidden = n === 0;
  }

  function updateButtons(){
    var b = getBasket();
    document.querySelectorAll('button[onclick^="toggleBasket("]').forEach(function(btn){
      if (!btn.classList.contains('btn')) return; // skip basket "Remove" buttons
      var m = btn.getAttribute('onclick').match(/toggleBasket\((\d+)\)/);
      if (!m) return;
      var inB = b.indexOf(+m[1]) > -1;
      if (btn.classList.contains('btn-sm')) {
        btn.textContent = inB ? '✓ In Enquiry' : 'Add to Enquiry';
        btn.classList.toggle('btn-blue', inB);
        btn.classList.toggle('btn-ghost', !inB);
      } else {
        btn.textContent = inB ? '✓ In Your Enquiry' : 'Add to Enquiry';
        btn.classList.toggle('btn-blue', inB);
        btn.classList.toggle('btn-red', !inB);
      }
    });
  }

  function basketItemHTML(id){
    var p = KP_PRODUCTS[id];
    return '<div class="basket-item"><span><b>' + esc(p.name) + '</b><br><span class="note">' +
      esc(p.sizes) + ' · ' + esc(p.colors.join(', ')) + '</span></span>' +
      '<button type="button" onclick="toggleBasket(' + p.id + ')" aria-label="Remove ' + esc(p.name) + '">Remove</button></div>';
  }

  function renderBasketList(){
    var list = document.getElementById('basketList');
    var title = document.getElementById('basketTitle');
    var b = getBasket();
    if (title) title.textContent = 'Your enquiry list (' + b.length + ')';
    if (!list) return;
    list.innerHTML = b.length ? b.map(basketItemHTML).join('') :
      '<p class="note">No products added yet. <a href="/products">Browse products</a> and tap “Add to Enquiry” — they will appear here and be included in your message.</p>';
  }

  function updateBasketCta(){
    var cta = document.getElementById('basketCta');
    if (!cta) return;
    var n = getBasket().length;
    cta.hidden = n === 0;
    var a = cta.querySelector('a');
    if (a) a.textContent = 'Send enquiry for ' + n + ' item' + (n > 1 ? 's' : '') + ' →';
  }

  window.toggleBasket = function(id){
    var b = getBasket();
    var i = b.indexOf(id);
    if (i > -1) { b.splice(i, 1); toast('Removed from your enquiry list'); }
    else { b.push(id); toast(KP_PRODUCTS[id].name + ' added to your enquiry list'); }
    saveBasket(b);
    updateBadge(); renderBasketList(); updateButtons(); updateBasketCta();
  };

  window.sendEnquiry = function(kind){
    function v(id){ var e = document.getElementById(id); return e ? e.value.trim() : ''; }
    var lines = ['Hello Kanchan Plastics, I would like to enquire about your products.'];
    if (v('fName')) lines.push('Name: ' + v('fName'));
    if (v('fShop')) lines.push('Shop/Company: ' + v('fShop'));
    if (v('fCity')) lines.push('City: ' + v('fCity'));
    if (v('fPhone')) lines.push('Phone: ' + v('fPhone'));
    if (v('fCat')) lines.push('Interested in: ' + v('fCat'));
    var b = getBasket();
    if (b.length) {
      lines.push('Products:');
      b.forEach(function(id){
        var p = KP_PRODUCTS[id];
        lines.push('- ' + p.name + ' (' + p.sizes + '; ' + p.colors.join(', ') + ')');
      });
    }
    if (v('fMsg')) lines.push('Message: ' + v('fMsg'));
    var text = lines.join('\n');
    if (kind === 'wa') window.open('https://wa.me/' + PHONE + '?text=' + encodeURIComponent(text), '_blank');
    else window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Product enquiry — Kanchan Plastics website') + '&body=' + encodeURIComponent(text);
  };

  // products page: search + category filter over the static cards
  var filterCat = 'all';
  var searchBox = document.getElementById('searchBox');
  function applyFilter(){
    var q = searchBox ? searchBox.value.toLowerCase() : '';
    var cards = document.querySelectorAll('.prod-grid .prod');
    var shown = 0;
    cards.forEach(function(card){
      var okCat = filterCat === 'all' || card.getAttribute('data-cat') === filterCat;
      var okQ = !q || card.textContent.toLowerCase().indexOf(q) > -1;
      card.style.display = (okCat && okQ) ? '' : 'none';
      if (okCat && okQ) shown++;
    });
    var rc = document.querySelector('.result-count');
    if (rc) rc.textContent = 'Showing ' + shown + ' of ' + KP_PRODUCTS.length + ' products';
    var grid = document.querySelector('.prod-grid');
    var empty = document.getElementById('emptyState');
    if (shown === 0 && grid) {
      if (!empty) {
        empty = document.createElement('div');
        empty.className = 'empty'; empty.id = 'emptyState';
        empty.innerHTML = '<h3>No products match your search</h3><p>Try a size like “16 L”, a colour, or clear the category filter.</p><button type="button" class="btn btn-blue btn-sm" onclick="clearSearch()">Clear search</button>';
        grid.parentNode.insertBefore(empty, grid.nextSibling);
      }
      empty.hidden = false;
      var h = empty.querySelector('h3');
      if (h && q) h.textContent = 'No products match “' + searchBox.value + '”';
    } else if (empty) { empty.hidden = true; }
  }
  function syncChips(){
    document.querySelectorAll('.chip').forEach(function(ch){
      var on = ch.getAttribute('onclick') && ch.getAttribute('onclick').indexOf("'" + filterCat + "'") > -1;
      ch.classList.toggle('active', on);
      ch.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  window.setFilter = function(c){ filterCat = c; syncChips(); applyFilter(); };
  window.clearSearch = function(){
    filterCat = 'all';
    if (searchBox) searchBox.value = '';
    syncChips(); applyFilter();
  };
  if (searchBox) searchBox.addEventListener('input', applyFilter);

  updateBadge(); renderBasketList(); updateButtons(); updateBasketCta();
})();
