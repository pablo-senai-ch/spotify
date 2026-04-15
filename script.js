document.addEventListener("DOMContentLoaded", () => {

  const artistsData = [
    { 
      name: "Kendrick Lamar", 
      image: "./img/Kendrick_Lamar_-_GNX.png",
      link: "https://open.spotify.com/intl-pt/artist/2YZyLoL8N0Wb9xBt1NhZWg?si=tXHnowqyRk2VP3A50tNbmg" // Link do Kendrick Lamar
    },
    { 
      name: "Bad Bunny", 
      image: "./img/4f60534a0913cb593179fd87651dcef7.avif",
      link: "https://open.spotify.com/intl-pt/artist/4q3ewBCX7sLwd24euuV69X?si=7gvCNzcCQXSX2dSTDZKMJQ" // Link do Bad Bunny
    },
    { 
      name: "Justin Bieber", 
      image: "./img/por-que-o-novo-album-de-justin-bieber-e-o-primeiro-com-100-de-liberdade-criativa_rz183013723.jpg",
      link: "https://open.spotify.com/intl-pt/artist/1uNFoZAHBGtllmzznpCI3s?si=5BJ7AOzeR_KPpPP_7uTrqQ" // Link do Justin Bieber
    },
    { 
      name: "Michael Jackson", 
      image: "./img/michael-jackson-performs-in-concert-circa-1986-news-photo-1690832280.avif",
      link: "https://open.spotify.com/intl-pt/artist/3fMbdgg4jU18AjLCKBhRSm?si=tL3Zz8CVTQaIfp-bEr1hEA" // Link do Michael Jackson
    },
    { 
      name: "Mac Miller", 
      image: "./img/mac-miller-left-behind.webp",
      link: "https://open.spotify.com/intl-pt/artist/4LLpKhyESsyAXpc4laK94U?si=1yQ7D_bNR-2xFfKvAJyP5g" // Link do Mac Miller
    },
    { 
      name: "Rihanna", 
      image: "./img/Diamonds-de-Rihanna-volta-ao-Spotify-Global-em-2020030406900202309101026-3.webp",
      link: "https://open.spotify.com/intl-pt/artist/5pKCCKE2ajJHZ9KAiaK11H?si=_fJEhcEZQ8ezL1hk2srKUA" // Link da Rihanna
    }
  ];

  const albumsData = [
    { 
      name: "GNX", 
      artist: "Kendrick Lamar", 
      image: "./img/Kendrick_Lamar_-_GNX.png",
      link: "https://open.spotify.com/intl-pt/album/0hvT3yIEysuuvkK73vgdcW?si=b2PyttN5QRqNPnZz8dLKTg" // Link do GNX (Kendrick)
    },
    { 
      name: "Debí Tirar Más Fotos", 
      artist: "Bad Bunny", 
      image: "./img/Debí_Tirar_Más_Fotos.png",
      link: "https://open.spotify.com/intl-pt/album/5K79FLRUCSysQnVESLcTdb?si=k9wuFAV5SlqxytCddHaciw" // Link do Debí Tirar Más Fotos (Bad Bunny)
    },
    { 
      name: "Purpose", 
      artist: "Justin Bieber", 
      image: "./img/Capa_de_Purpose.png",
      link: "https://open.spotify.com/intl-pt/album/6Fr2rQkZ383FcMqFyT7yPr?si=c_7oej5WQJilk86lEtucHw" // Link do Purpose (Justin Bieber)
    },
    { 
      name: "Thriller", 
      artist: "Michael Jackson", 
      image: "./img/Michael_Jackson_-_Thriller.jpg",
      link: "https://open.spotify.com/intl-pt/album/2ANVost0y2y52ema1E9xAZ?si=5dFMOvXRQY2OIeh5wwz_uA" // Link do Thriller (Michael Jackson)
    },
    { 
      name: "The Divine Feminine", 
      artist: "Mac Miller", 
      image: "./img/534361474033937.avif",
      link: "https://open.spotify.com/intl-pt/album/6f6tko6NWoH00cyFOl4VYQ?si=t9c_bHNNQHecJrk7Cwkyow" // Link do The Divine Feminine (Mac Miller)
    },
    { 
      name: "ANTI", 
      artist: "Rihanna", 
      image: "./img/Capa_de_Anti_(álbum) (1).png",
      link: "https://open.spotify.com/intl-pt/album/4UlGauD7ROb3YbVOFMgW5u?si=a3At_N-2TLOq7izMDz8j3A" // Link do ANTI (Rihanna)
    }
  ];

  const artistGrid = document.querySelector(".artists-grid");
  const albumsGrid = document.querySelector(".albums-grid");

  console.log("artistGrid:", artistGrid);
  console.log("albumsGrid:", albumsGrid);

  // Criando os artistas COM links do Spotify
  artistsData.forEach(artist => {
    // Criar o elemento <a> que vai envolver o card do artista
    const link = document.createElement("a");
    link.href = artist.link;
    link.target = "_blank"; // Abre em nova aba
    link.rel = "noopener noreferrer"; // Segurança
    link.style.textDecoration = "none";
    link.style.color = "inherit";
    
    // Criar o card do artista
    const div = document.createElement("div");
    div.classList.add("artist-card");

    div.innerHTML = `
      <img src="${artist.image}" alt="${artist.name}">
      <p style="margin-top: 10px; font-weight: 500;">${artist.name}</p>
    `;
    
    // Colocar o card dentro do link
    link.appendChild(div);
    
    // Adicionar ao grid de artistas
    artistGrid.appendChild(link);
  });

  // Criando os álbuns COM links do Spotify
  albumsData.forEach(album => {
    // Criar o elemento <a> que vai envolver o card
    const link = document.createElement("a");
    link.href = album.link;
    link.target = "_blank"; // Abre em nova aba
    link.rel = "noopener noreferrer"; // Segurança
    link.style.textDecoration = "none";
    link.style.color = "inherit";
    
    // Criar o card do álbum
    const div = document.createElement("div");
    div.classList.add("album-card");

    div.innerHTML = `
      <img src="${album.image}" alt="${album.name}">
      <h3 style="margin-top: 10px; font-size: 14px; margin-bottom: 5px;">${album.name}</h3>
      <p style="font-size: 13px; color: #b3b3b3;">${album.artist}</p>
    `;
    
    // Colocar o card dentro do link
    link.appendChild(div);
    
    // Adicionar ao grid de álbuns
    albumsGrid.appendChild(link);
  });

});