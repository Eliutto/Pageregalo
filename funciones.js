'use strict';

(function () {
  const DATA = {
    photos: [
      'fotos/foto1.jpg',
      'fotos/foto2.jpg',
      'fotos/foto3.jpg',
      'fotos/foto4.jpg',
      'fotos/foto5.jpg',
      'fotos/foto6.jpg'
    ],
    letterText:
      'Hay encuentros que llegan sin avisar y terminan cambiando nuestra manera de sentir el tiempo. Tú has sido uno de ellos.\n' +
      'Desde el primer instante me pareciste una mujer hermosa e interesante. Pero mientras te conocía, descubrí algo todavía más especial: tu carisma, tu alegría, esa mezcla tan bonita de extroversión y timidez, y la valentía con la que enfrentas la vida.\n' +
      'En apenas 2 meses y 26 días hemos vivido tantas cosas que a veces siento que el tiempo ha sido nuestro cómplice.\n' +
      'Hemos recorrido pueblitos, improvisado viajes, compartido risas y descubierto que la felicidad también habita en lo sencillo: cocinar juntos, despertar a tu lado, compartir una ducha o cepillarnos los dientes frente al mismo espejo.\n' +
      'Me encanta nuestra espontaneidad, esa forma tan nuestra de vivir sin necesitar que todo esté planeado.\n' +
      'No sé qué escribirá el destino para nosotros. Quizás sea temprano para hablar de años, de una familia o de una vida entera.\n' +
      'Pero si el presente pudiera hablar por mí, te diría que lo quiero todo contigo.\n' +
      'Quiero los viajes y los días tranquilos, las risas y las conversaciones difíciles. Quiero descubrirte sin prisa, comprenderte y aprender a construir algo bonito a tu lado.\n' +
      'No busco un amor perfecto, sino uno real, donde ambos podamos crecer y superar las dificultades sin olvidar por qué decidimos intentarlo.\n' +
      'Contigo quiero sembrar, cuidar nuestras raíces y dejar que el tiempo nos enseñe hasta dónde podemos florecer.\n' +
      'No sé cuánto durará nuestra historia, pero sí sé que quiero vivirla con sinceridad, ternura y la ilusión de que esto que hoy sentimos se convierta en algo extraordinario.\n' +
      'Porque hay personas que llegan para regalarnos momentos, y otras con quienes nace el deseo de construir una vida.\n' +
      'Y hoy, cuando pienso en esa posibilidad, pienso en ti.',
    likesText:
      'Hay tantas cosas de ti que me encantan que no sabría por dónde empezar.\n' +
      'Tal vez por tu sonrisa, donde encuentro una mezcla perfecta de picardía y curiosidad. O por tu mirada, esa que parece contarme sin palabras lo mucho que te gusto. Quizás por tus hermosos ojos café claro, que se iluminan cuando me ves y cuya forma de mirarme me desarma de ternura.\n' +
      'Me encanta tu belleza, la armonía de tu cuerpo y lo increíblemente hermosa que eres. Pero también me enamora lo que no siempre se ve a simple vista: tu valentía frente a las dificultades, la nobleza con la que tratas a los demás, el amor que le tienes a tu familia, tu madurez y esa humildad que te hace todavía más admirable.\n' +
      'Y entre todas esas cosas que me gustan de ti, hay una que tiene un lugar especial: tu forma de quererme. Porque no solo me haces sentir atraído por ti, también me haces sentir querido.',
    dreams: [
      'Viajar juntos',
      'Ver el amanecer juntos',
      'Ir a un concierto',
      'Graduarnos juntos',
      'Bailar toda la noche contigo',
      'Ver las estrellas juntos'
    ],
    vouchers: [
      'Vale por un día sin decir que no.',
      'Vale por un deseo (casi) cualquiera',
      'Vale por una carta a mano',
      'Vale por un picnic en el parque',
      'Vale por un viaje sorpresa',
      'Vale por elegir el restaurante',
      'Vale por un día solo nuestro',
      'Vale por la película que elijas',
      'Vale por un beso',
      'Vale por un abrazo fuerte'
    ],
    locations: [
      {
        name: 'Choachí, Cundinamarca',
        desc: 'Nuestra primera cita. El lugar donde comenzó todo.',
        lat: 4.52897,
        lon: -73.92273,
        special: true
      },
      {
        name: 'Suesca, Cundinamarca',
        desc: 'Nuestra segunda salida, visitamos los rieles del tren y nos divertimos conversando y caminando entre los rieles.',
        lat: 5.10289,
        lon: -73.79845
      },
      {
        name: 'La Calera, Cundinamarca',
        desc: 'Una escapada en la noche para disfrutar de la vista de la ciudad.',
        lat: 4.72069,
        lon: -73.96926
      },
      {
        name: 'Guatavita, Cundinamarca',
        desc: 'Un lugar mágico que nos cautivó con la inmensidad del lago.',
        lat: 4.93658,
        lon: -73.83314
      }
    ]
  };

  const STORAGE_KEY = 'gy-vouchers';
  let startDate = '2026-09-26';
  let pendingVoucherIndex = -1;
  let audioURL = null;

  const $ = (id) => document.getElementById(id);

  function safeGetRedeemed() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function safeSaveRedeemed(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Almacenamiento local no disponible en algunos navegadores privados.
    }
  }

  function spawnHearts() {
    const colors = ['#c45269', '#e9a2ad', '#f07d95'];
    for (let i = 0; i < 20; i++) {
      const el = document.createElement('span');
      el.className = 'confetti';
      el.textContent = '♥';
      el.style.left = Math.random() * 95 + 'vw';
      el.style.top = 70 + Math.random() * 25 + 'vh';
      el.style.color = colors[i % colors.length];
      document.body.append(el);
      setTimeout(() => el.remove(), 2600);
    }
  }

  function updateTime() {
    const startObj = new Date(startDate + 'T00:00:00');
    const now = new Date();
    const diff = Math.max(0, now.getTime() - startObj.getTime());

    let months = 0;
    let cursor = new Date(startObj);
    while (months < 2400) {
      const next = new Date(cursor);
      next.setMonth(next.getMonth() + 1);
      if (next > now) break;
      cursor = next;
      months++;
    }

    const remainingDays = Math.max(0, Math.floor((now - cursor) / 86400000));
    const years = Math.floor(months / 12);
    const remMonths = months % 12;

    const elapsedDaysEl = $('elapsedDays');
    const elapsedTimeEl = $('elapsedTime');
    if (elapsedDaysEl) {
      elapsedDaysEl.textContent = `${years} años, ${remMonths} meses y ${remainingDays} días`;
    }
    if (elapsedTimeEl) {
      const secs = Math.floor(diff / 1000) % 86400;
      elapsedTimeEl.textContent = [
        Math.floor(secs / 3600),
        Math.floor((secs % 3600) / 60),
        secs % 60
      ]
        .map((n) => String(n).padStart(2, '0'))
        .join(' : ');
    }
  }

  function renderVouchers() {
    const container = $('vouchers');
    if (!container) return;
    const used = safeGetRedeemed();
    container.innerHTML = '';

    DATA.vouchers.forEach((text, i) => {
      const row = document.createElement('div');
      row.className = 'voucher';

      const icon = document.createElement('b');
      icon.textContent = '♥';
      icon.style.color = '#bd5369';

      const label = document.createElement('span');
      label.textContent = text;

      const btn = document.createElement('button');
      const isUsed = used.includes(i);
      btn.type = 'button';
      btn.textContent = isUsed ? 'Canjeado ♥' : 'CANJEAR';
      btn.disabled = isUsed;
      btn.addEventListener('click', () => {
        pendingVoucherIndex = i;
        $('voucherText').textContent = text;
        $('confirmModal').classList.remove('hidden');
      });

      row.append(icon, label, btn);
      container.append(row);
    });
  }

  function selectPlace(index) {
    const place = DATA.locations[index];
    if (!place) return;

    const details = $('placeDetails');
    details.innerHTML = '';

    const title = document.createElement('strong');
    title.textContent = `♥ ${place.name}${place.special ? ' · Nuestra primera cita' : ''}`;

    const desc = document.createElement('p');
    desc.textContent = place.desc;

    const link = document.createElement('a');
    link.href = `https://www.openstreetmap.org/?mlat=${place.lat}&mlon=${place.lon}#map=12/${place.lat}/${place.lon}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Ver ubicación real en OpenStreetMap ↗';

    details.append(title, desc, link);

    document.querySelectorAll('#placeList button').forEach((btn, i) => {
      btn.classList.toggle('active', i === index);
    });
  }

  function initMap() {
    const markersContainer = $('markers');
    const listContainer = $('placeList');
    if (!markersContainer || !listContainer) return;

    markersContainer.innerHTML = '';
    listContainer.innerHTML = '';

    DATA.locations.forEach((place, i) => {
      const marker = document.createElement('button');
      marker.type = 'button';
      marker.className = 'marker' + (place.special ? ' special' : '');
      marker.textContent = '♥';
      marker.title = place.name;
      marker.setAttribute('aria-label', 'Ver recuerdo de ' + place.name);
      marker.style.left = ((place.lon + 74.12) / 0.42) * 100 + '%';
      marker.style.top = ((5.18 - place.lat) / 0.75) * 100 + '%';
      marker.addEventListener('click', () => selectPlace(i));
      markersContainer.append(marker);

      const item = document.createElement('button');
      item.type = 'button';
      item.textContent = `♥ ${place.name}${place.special ? ' · Primera cita' : ''}`;
      item.addEventListener('click', () => selectPlace(i));
      listContainer.append(item);
    });

    selectPlace(0);
  }

  function initContent() {
    DATA.photos.forEach((src, i) => {
      const img = $('photo' + i);
      if (img) img.src = src;
    });

    if ($('letter')) $('letter').textContent = DATA.letterText;
    if ($('likes')) $('likes').textContent = DATA.likesText;

    const dreamsContainer = $('dreams');
    if (dreamsContainer) {
      dreamsContainer.innerHTML = '';
      DATA.dreams.forEach((text) => {
        const div = document.createElement('div');
        div.className = 'dream';
        div.textContent = text;
        dreamsContainer.append(div);
      });
    }
  }

  function initEvents() {
    $('open')?.addEventListener('click', () => {
      $('intro').classList.add('hidden');
      $('story').classList.remove('hidden');
      window.scrollTo(0, 0);
      if ($('musicPlayer')?.src) {
        $('musicPlayer').play().catch(() => {});
      }
      spawnHearts();
    });

    $('letterBtn')?.addEventListener('click', () => {
      const isHidden = $('letter').classList.toggle('hidden');
      $('letterBtn').textContent = isHidden ? 'Abrir carta 💌' : 'Cerrar carta';
      if (!isHidden) {
        $('letter').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });

    $('cancel')?.addEventListener('click', () => {
      $('confirmModal').classList.add('hidden');
      pendingVoucherIndex = -1;
    });

    $('confirm')?.addEventListener('click', () => {
      if (pendingVoucherIndex < 0) return;
      const used = safeGetRedeemed();
      if (!used.includes(pendingVoucherIndex)) {
        used.push(pendingVoucherIndex);
        safeSaveRedeemed(used);
      }
      $('confirmModal').classList.add('hidden');
      pendingVoucherIndex = -1;
      renderVouchers();
      spawnHearts();
    });

    $('resetVouchers')?.addEventListener('click', () => {
      safeSaveRedeemed([]);
      renderVouchers();
    });

    $('yes')?.addEventListener('click', () => {
      $('answer').textContent = 'Entonces sigamos escribiendo nuestra historia, mi amor. ♥';
      spawnHearts();
    });

    $('no')?.addEventListener('click', () => {
      $('answer').textContent = 'Está bien, mi amor. Lo bonito es elegirnos con libertad y sinceridad. ♥';
    });

    $('settingsBtn')?.addEventListener('click', () => {
      $('settingsModal').classList.remove('hidden');
    });

    $('closeSettings')?.addEventListener('click', () => {
      $('settingsModal').classList.add('hidden');
    });

    $('apply')?.addEventListener('click', () => {
      const name = $('nameInput').value.trim().slice(0, 50) || 'Yennifer';
      const sender = $('senderInput').value.trim().slice(0, 50) || 'Gerson';
      const date = $('dateInput').value;

      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(new Date(date + 'T00:00:00').getTime())) {
        alert('Escribe una fecha válida.');
        return;
      }

      startDate = date;
      $('introName').textContent = name;
      $('couple').textContent = `${sender} & ${name}`;
      $('likesTitle').textContent = `Lo que más amo de ${name}`;
      $('closing').innerHTML = '';
      $('closing').append(
        document.createTextNode(name + ','),
        document.createElement('br'),
        document.createTextNode('por todo lo que somos.'),
        document.createElement('br')
      );
      const em = document.createElement('span');
      em.style.color = '#bd5369';
      em.textContent = 'Te quiero.';
      $('closing').append(em);
      $('signature').textContent = sender;
      $('occasionText').textContent = $('occasionInput').value.slice(0, 80);
      $('startDateLabel').textContent =
        'Desde el ' +
        new Date(date + 'T12:00:00').toLocaleDateString('es-CO', {
          day: 'numeric',
          month: 'long',
          year: 'numeric'
        });

      updateTime();
      $('settingsModal').classList.add('hidden');
    });

    document.querySelectorAll('.modal').forEach((modal) => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.add('hidden');
      });
    });

    document.querySelectorAll('.polaroid').forEach((fig) => {
      fig.tabIndex = 0;
      fig.setAttribute('role', 'button');
      fig.setAttribute('aria-label', 'Ampliar fotografía');
      const show = () => {
        const img = fig.querySelector('img');
        if (img && img.src) {
          $('largePhoto').src = img.src;
          $('photoModal').classList.remove('hidden');
        }
      };
      fig.addEventListener('click', show);
      fig.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          show();
        }
      });
    });

    $('closePhoto')?.addEventListener('click', () => {
      $('photoModal').classList.add('hidden');
    });

    $('audioFile')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      if (audioURL) URL.revokeObjectURL(audioURL);
      audioURL = URL.createObjectURL(file);
      const player = $('musicPlayer');
      player.src = audioURL;
      $('audioStatus').textContent = `Audio cargado: ${file.name}. Pulsa ▶ si no comienza automáticamente.`;
      player.play().catch(() => {
        $('audioStatus').textContent = 'Audio listo. Pulsa ▶ para reproducirlo.';
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initContent();
    initMap();
    renderVouchers();
    initEvents();
    updateTime();
    setInterval(updateTime, 1000);
  });
})();
