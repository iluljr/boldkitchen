const GetDataMenu = async () => {
  try {
    const response = await fetch(
      "https://firestore.googleapis.com/v1/projects/myblog-94fde/databases/(default)/documents/menu?orderBy=id_menu"
    );
    const data = await response.json();
    // Data Firestore diterima

    //* Menu Mobile
    const menuList = document.getElementById("side-menu");
    const GetClassButton =
      document.querySelector(".button-menu").classList.value;
    const getClassLi = document.querySelector(".menu-li").classList.value;

    let menuHTML = "";

    data.documents.forEach((menu) => {
      const namaMenu = menu.fields.nama_menu.stringValue;
      menuHTML += `
          <li class="${getClassLi}">
            <a href="#" class="${GetClassButton}">${namaMenu}</a>
          </li>
        `;
    });
    menuList.innerHTML = menuHTML;
    //* End Menu Mobile

    //* Menu Web
    const menuListWeb = document.getElementById("ul-navbar-web");
    const getClassLiWeb =
      document.querySelector(".li-navbar-web").classList.value;
    const GetClassButtonWeb =
      document.querySelector(".button-navbar-web").classList.value;

    let menuHTMLWeb = "";

    data.documents.forEach((menu) => {
      const namaMenuWeb = menu.fields.nama_menu.stringValue;
      menuHTMLWeb += `
          <li class="${getClassLiWeb}">
            <a href="#" class="${GetClassButtonWeb}">${namaMenuWeb}</a>
          </li>
        `;
    });
    menuListWeb.innerHTML = menuHTMLWeb;
    //* End Menu Web

    return true;
  } catch (error) {
    // Tangani kesalahan jika ada
    console.error("Error:", error);
    return false;
  }
};

const getDataContentCover = async () => {
  try {
    const response = await fetch(
      "https://firestore.googleapis.com/v1/projects/myblog-94fde/databases/(default)/documents/konten?orderBy=total_views%20desc&pageSize=1"
    );
    const data = await response.json();
    var ReturnData = data.documents[0]["fields"];
    // console.log(data.documents);

    const judul_konten_cover = document.getElementById("judul_konten_cover");
    const dekripsi_pendek_cover = document.getElementById(
      "dekripsi_pendek_cover"
    );
    const kategori_cover = document.getElementById("kategori_cover");

    var UrlGambarCover =
      "src/img/image_content/" + ReturnData.url_gambar.stringValue;
    $("#gambar_cover").attr("src", UrlGambarCover);
    // * Set Konten
    judul_konten_cover.textContent = ReturnData.content_title.stringValue;
    dekripsi_pendek_cover.textContent =
      ReturnData.short_description.stringValue;
    kategori_cover.textContent = ReturnData.category.stringValue;
    // * UseJQuery
    $("#link_konten_cover").attr("href", ReturnData.url_tittle.stringValue);
    // * End UseJQuery

    return true;
  } catch (error) {
    // Tangani kesalahan jika ada
    console.error("Error:", error);
    return false;
  }
};

const getDataContentPelengkap = async () => {
  const articleTemplate = document.querySelector(".class_article");
  const articleCover = document.getElementById("article_cover_2");

  try {
    const response = await fetch(
      "https://firestore.googleapis.com/v1/projects/myblog-94fde/databases/(default)/documents/konten?orderBy=total_views%20desc&pageSize=5"
    );
    const data = await response.json();
    // var ReturnData = data.documents[0]["fields"];
    var ReturnData = data.documents;
    const articleDataTampung = [];
    ReturnData.forEach((element) => {
      console.log(element["fields"]);
    });

    // Data dari API (misalnya)
    const articleData = [
      {
        imageSrc: "src/img/dummy/img1.jpg",
        altText: "Description 1",
        articleTitle: "Article Title 1",
        category: "Category 1",
      },
      {
        imageSrc: "src/img/dummy/img2.jpg",
        altText: "Description 2",
        articleTitle: "Article Title 2",
        category: "Category 2",
      },
      {
        imageSrc: "src/img/dummy/img3.jpg",
        altText: "Description 3",
        articleTitle: "Article Title 3",
        category: "Category 3",
      },
      {
        imageSrc: "src/img/dummy/img4.jpg",
        altText: "Description 4",
        articleTitle: "Article Title 4",
        category: "Category 4",
      },
      // Data lainnya...
    ];

    // Menghapus konten asli dalam elemen article_cover_2
    articleCover.innerHTML = "";

    articleData.forEach((data) => {
      const clonedArticle = articleTemplate.cloneNode(true);

      const img = clonedArticle.querySelector("img");
      img.src = data.imageSrc;
      img.alt = data.altText;

      const articleLink = clonedArticle.querySelector(".judul_konten_2");
      // console.log(articleLink);
      if (articleLink) {
        articleLink.textContent = data.articleTitle;
      }

      const category = clonedArticle.querySelector(".text-gray-100");
      category.textContent = data.category;

      articleCover.appendChild(clonedArticle);
    });

    return true;
  } catch (error) {
    // Tangani kesalahan jika ada
    console.error("Error:", error);
    return false;
  }
};

async function getData() {
  const TampilListMenu = await GetDataMenu();
  const TampilDataContentCover = await getDataContentCover();
  const TampilDataContentPelengkap = await getDataContentPelengkap();

  if (
    TampilListMenu &&
    TampilDataContentCover &&
    TampilDataContentPelengkap == true
  ) {
    $("#tampilan_halaman_utama").removeClass("hidden");
    $("#SaatLoading").addClass("hidden");
  } else {
    var object = "Web tidak berhasil dimuat";
    alert("Error: " + object);
    console.log(object);
  }
}
getData();
