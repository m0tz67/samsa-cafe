export type Language = "tr" | "en";

export type NavItem = {
  href: string;
  label: string;
};

type FeatureCard = {
  title: string;
  text: string;
};

type TranslationSchema = {
  brand: string;
  nav: NavItem[];
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: string;
    secondaryCta: string;
    supportLine: string;
    note: string;
    quote: string;
    collageCard: {
      title: string;
      text: string;
    };
    atmosphereCards: FeatureCard[];
  };
  atmosphere: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: FeatureCard[];
  };
  featured: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      name: string;
      detail: string;
      imageAlt: string;
    }[];
  };
  menu: {
    title: string;
    subtitle: string;
    categories: {
      title: string;
      items: {
        name: string;
        price: string;
      }[];
    }[];
  };
  about: {
    title: string;
    body: string[];
    details: string[];
    quote: string;
  };
  contact: {
    title: string;
    subtitle: string;
    whatsapp: string;
    visitNote: string;
    cards: {
      address?: { label: string; value: string };
      phone: { label: string; value: string };
      email?: { label: string; value: string };
      hours: { label: string; value: string };
    };
    mapTitle: string;
    mapPlaceholder?: string;
    framedCaption?: string;
    mapFooter: string;
  };
  footer: {
    closing: string;
  };
};

export const translations: Record<Language, TranslationSchema> = {
  tr: {
    brand: "Samsa cafe",
    nav: [
      { href: "#home", label: "Ana Sayfa" },
      { href: "#why-samsa", label: "Neden Samsa?" },
      { href: "#featured", label: "Seçtiklerimiz" },
      { href: "#contact", label: "İletişim" }
    ],
    hero: {
      eyebrow: "Yeldeğirmeni'nde sakin bir mola",
      title: "Samsa cafe",
      subtitle:
        "Sıcacık atmosferi, ev yapımı lezzetleri ve samimi ortamıyla mahallede keyifli bir mola.",
      cta: "Menüyü Gör",
      secondaryCta: "Bize Ulaşın",
      supportLine: "Ev yapımı lezzetler • sıcak sohbetler • iyi kahve",
      note: "Mahalle sıcaklığı, iyi kahve ve huzurlu masa düzeni.",
      quote: "Sessiz bir kahve, iyi bir kahvaltı ve tanıdık bir sıcaklık.",
      collageCard: {
        title: "Mahalle ruhu",
        text: "Sade detaylar ve sıcak bir atmosferle günün içinde rahat bir durak."
      },
      atmosphereCards: [
        {
          title: "Sıcacık karşılama",
          text: "İçeri girince rahatlatan, gösterişsiz ve içten bir ortam."
        },
        {
          title: "Ev tadında",
          text: "Kahvaltıdan tosta uzanan tanıdık ve doyurucu lezzetler."
        },
        {
          title: "Günün ritmine uygun",
          text: "Sabah uğraması ya da sakin bir kahve için doğal bir durak."
        }
      ]
    },
    atmosphere: {
      eyebrow: "Why Samsa?",
      title: "Neden Samsa?",
      subtitle:
        "Mahallenin ritmine uyan, sıcak ve huzurlu bir kafe deneyimi.",
      cards: [
        {
          title: "Sıcak Atmosfer",
          text: "Renkli tablolar, bitkiler ve yumuşak müzikle huzurlu bir ortam."
        },
        {
          title: "Ev Yapımı Lezzetler",
          text: "Taze malzemelerle hazırlanan kahvaltılar ve sıcak yemekler."
        },
        {
          title: "Samimi Ortam",
          text: "Dost sohbetleri, gülümseyen yüzler ve iyi hissettiren bir deneyim."
        },
        {
          title: "Mahallenin Ruhu",
          text: "Yeldeğirmeni'nin sakinliğinde, gerçek bir mahalle kafesi."
        }
      ]
    },
    featured: {
      eyebrow: "Seçtiklerimiz",
      title: "Sizin için seçtiklerimiz",
      subtitle:
        "Günün farklı anlarına eşlik eden sıcak, sade ve sevilen dört favori.",
      items: [
        {
          name: "Kahvaltı Tabağı",
          detail: "Peynir, zeytin, taze eşlikçiler ve güne yumuşak bir başlangıç.",
          imageAlt: "Samsa cafe kahvaltı tabağı"
        },
        {
          name: "Menemen",
          detail: "Uzun kahvaltı sohbetlerine yakışan sıcak ve klasik bir tabak.",
          imageAlt: "Samsa cafe menemen"
        },
        {
          name: "Kaşarlı Tost",
          detail: "Dışarıdan çıtır, içeriden uzayan peynirli tanıdık bir lezzet.",
          imageAlt: "Samsa cafe kaşarlı tost"
        },
        {
          name: "Sıcak Kahveler",
          detail: "Güne ara vermek ya da sohbeti uzatmak için yumuşak kahve eşlikleri.",
          imageAlt: "Samsa cafe sıcak kahve"
        }
      ]
    },
    menu: {
      title: "Menü",
      subtitle: "Kahvaltılar, tostlar ve sıcak kahveler.",
      categories: [
        {
          title: "Kahvaltı",
          items: [
            { name: "Kahvaltı Tabağı", price: "₺220" },
            { name: "Menemen", price: "₺170" }
          ]
        },
        {
          title: "İçecekler",
          items: [
            { name: "Filtre Kahve", price: "₺95" },
            { name: "Latte", price: "₺110" }
          ]
        }
      ]
    },
    about: {
      title: "Hakkımızda",
      body: [
        "Samsa cafe, sıcak detayları ve mahalle hissiyle sade bir buluşma noktasıdır."
      ],
      details: ["Ev yapımı tatlar", "Sakin kahve molaları", "Mahalle sıcaklığı"],
      quote: "Bazen sadece iyi bir kahve ve huzurlu bir masa yeter."
    },
    contact: {
      title: "Bize ulaşın",
      subtitle:
        "Telefon ve çalışma saatleri burada. Harita kutusundan konumu da görebilirsiniz.",
      whatsapp: "WhatsApp ile Ulaşın",
      visitNote: "Telefon ve saat bilgileri günceldir.",
      cards: {
        address: {
          label: "Adres",
          value: "Rasimpaşa, Yurttaş Sk. No:4/a, 34716 Kadıköy/İstanbul"
        },
        phone: {
          label: "Telefon",
          value: "0538 082 15 54"
        },
        hours: {
          label: "Çalışma Saatleri",
          value: "7 gün açık • 09:00 - 12:00 AM"
        }
      },
      mapTitle: "Konum",
      mapPlaceholder: "Harita burada yer alır.",
      framedCaption: "Sizi bekliyoruz",
      mapFooter: "Sizi bekliyoruz"
    },
    footer: {
      closing: "Samsa cafe, sıcak bir mola için gün boyu sizi bekliyor."
    }
  },
  en: {
    brand: "Samsa cafe",
    nav: [
      { href: "#home", label: "Home" },
      { href: "#why-samsa", label: "Why Samsa?" },
      { href: "#featured", label: "Selected" },
      { href: "#contact", label: "Contact" }
    ],
    hero: {
      eyebrow: "A calm pause in Yeldegirmeni",
      title: "Samsa cafe",
      subtitle:
        "A pleasant neighborhood break with a warm atmosphere, homemade flavors, and a sincere setting.",
      cta: "View Menu",
      secondaryCta: "Contact Us",
      supportLine: "Homemade flavors • warm conversations • good coffee",
      note: "Neighborhood warmth, good coffee, and a peaceful table setting.",
      quote: "A quiet coffee, a good breakfast, and a familiar kind of comfort.",
      collageCard: {
        title: "Neighborhood feeling",
        text: "A simple stop in the day with warm details and a natural atmosphere."
      },
      atmosphereCards: [
        {
          title: "Warm welcome",
          text: "A room that feels relaxed, sincere, and comfortably unpretentious."
        },
        {
          title: "Homemade spirit",
          text: "Familiar and satisfying favorites from breakfast through the afternoon."
        },
        {
          title: "Easy everyday rhythm",
          text: "A natural stop for a morning visit or quiet coffee."
        }
      ]
    },
    atmosphere: {
      eyebrow: "Why Samsa?",
      title: "Why Samsa?",
      subtitle:
        "A warm and peaceful cafe experience that fits the neighborhood rhythm.",
      cards: [
        {
          title: "Warm Atmosphere",
          text: "A peaceful setting with art on the walls, plants, and soft music."
        },
        {
          title: "Homemade Flavors",
          text: "Breakfasts and warm dishes prepared with fresh ingredients."
        },
        {
          title: "Friendly Setting",
          text: "Good conversations, smiling faces, and a genuinely welcoming experience."
        },
        {
          title: "Neighborhood Spirit",
          text: "A real neighborhood cafe in the calm character of Yeldegirmeni."
        }
      ]
    },
    featured: {
      eyebrow: "Selected for you",
      title: "Selected for you",
      subtitle:
        "Four warm favorites that fit naturally into different parts of the day.",
      items: [
        {
          name: "Breakfast Plate",
          detail: "Cheese, olives, fresh sides, and an easy start to the morning.",
          imageAlt: "Samsa cafe breakfast plate"
        },
        {
          name: "Menemen",
          detail: "A warm breakfast classic that belongs beside long conversation.",
          imageAlt: "Samsa cafe menemen"
        },
        {
          name: "Cheese Toast",
          detail: "Crisp outside, melting inside, and comfortably familiar.",
          imageAlt: "Samsa cafe cheese toast"
        },
        {
          name: "Hot Coffees",
          detail: "Soft coffee options for a quick pause or a longer stay.",
          imageAlt: "Samsa cafe hot coffee"
        }
      ]
    },
    menu: {
      title: "Menu",
      subtitle: "Breakfast, toast, and hot coffee.",
      categories: [
        {
          title: "Breakfast",
          items: [
            { name: "Breakfast Plate", price: "₺220" },
            { name: "Menemen", price: "₺170" }
          ]
        },
        {
          title: "Drinks",
          items: [
            { name: "Filter Coffee", price: "₺95" },
            { name: "Latte", price: "₺110" }
          ]
        }
      ]
    },
    about: {
      title: "About",
      body: [
        "Samsa cafe is a simple neighborhood meeting point shaped by warm details and an easy pace."
      ],
      details: ["Homemade flavors", "Quiet coffee breaks", "Neighborhood warmth"],
      quote: "Sometimes a good coffee and a peaceful table are enough."
    },
    contact: {
      title: "Contact us",
      subtitle:
        "You can find the phone number and opening hours here, with the map on the right.",
      whatsapp: "Reach Us on WhatsApp",
      visitNote: "Phone and opening hours are current.",
      cards: {
        address: {
          label: "Address",
          value: "Rasimpaşa, Yurttaş St. No:4/a, 34716 Kadıköy/Istanbul"
        },
        phone: {
          label: "Phone",
          value: "0538 082 15 54"
        },
        hours: {
          label: "Opening Hours",
          value: "Open 7 days • 9:00 AM - 12:00 AM"
        }
      },
      mapTitle: "Location",
      mapPlaceholder: "Map goes here.",
      framedCaption: "We are waiting for you",
      mapFooter: "We are waiting for you"
    },
    footer: {
      closing: "Samsa cafe is here all day for a warm neighborhood break."
    }
  }
};

export const whatsappLink = "https://wa.me/905380821554";
