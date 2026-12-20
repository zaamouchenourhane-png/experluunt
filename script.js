/* =========================================
   Experlunte - Complete JavaScript
   Languages: English / French / Arabic
   Publishing: Opportunities / Volunteers / Events
   Backend: PHP + MySQL
   ========================================= */


/* =========================================
   1. LANGUAGE SETTINGS
   ========================================= */

const DEFAULT_LANGUAGE = "en";
const LANGUAGE_STORAGE_KEY = "experlunteLanguage";

const LANGUAGES = {
    en: { dir: "ltr" },
    fr: { dir: "ltr" },
    ar: { dir: "rtl" }
};

let currentLanguage = DEFAULT_LANGUAGE;


/* =========================================
   2. TRANSLATIONS
   ========================================= */

const translations = {

    en: {
        meta: {
            title: "Experlunte - Your Wilaya. Your Opportunities. Your Future.",
            description: "Discover volunteering, internships, student activities and local opportunities across Algeria with Experlunte."
        },

        header: {
            language: "Language"
        },

    hero: {
    title: "Your Wilaya. Your *Opportunities. Your Future.*",
    tagline: "Explore Today, *Build Your Future* in Algeria.",
    text: "Explore opportunities across Algeria, connect with local initiatives, develop practical skills, and gain experience that brings you closer to your career goals."
},

about: {
    title: "About *Experlunte*",
    text: "Experlunte is a platform created to help Algerian students and young people discover opportunities beyond the classroom.\n\nFrom volunteering initiatives and internships to university activities, exhibitions, and local events, Experlunte brings opportunities from different Algerian wilayas closer to those who want to learn, participate, and gain practical experience.\n\nWhether you are a university student looking to develop your skills or a young person searching for your first experience, your next step can start right here."
},
        how: {
            title: "How It *Works*",
            description: "Discover how Experlunte helps people participate in volunteering activities.",
            step1: {
                title: "Discover",
                text: "Explore volunteer opportunities, volunteers and events."
            },
            step2: {
                title: "Participate",
                text: "Find activities and take part in volunteering experiences."
            },
            step3: {
                title: "Gain Experience",
                text: "Develop your skills and gain valuable practical experience."
            }
        },

        explore: {
            title: "Explore *Experlunte*",
            description: "Discover the different sections of our platform.",

            count: {
                zero: "No ads yet",
                one: "1 ad",
                two: "2 ads",
                many: "{n} ads",
                large: "{n} ads"
            },

            browse: "Browse listings →",

            opportunities: {
                alt: "Volunteer Opportunities",
                title: "Volunteer Opportunities",
                text: "Discover available volunteering opportunities and take part in meaningful activities."
            },

            volunteers: {
                alt: "Volunteers",
                title: "Volunteers",
                text: "Discover volunteers and their interests, skills and volunteering announcements."
            },

            events: {
                alt: "Events",
                title: "Events",
                text: "Explore exhibitions, forums and community events."
            },

            internships: {
                alt: "Internships",
                title: "Internships",
                text: "Find internship opportunities and gain professional experience in your field."
            }
        },

        opportunities: {
            title: "Available *Volunteer* Opportunities",
            description: "Discover available opportunities and find your next volunteering experience.",
            publishButton: "+ Publish an Opportunity",
            formTitle: "Publish a New Opportunity",
            success: "Your volunteer opportunity has been published!"
        },

        volunteers: {
            title: "*Volunteers*",
            description: "Discover volunteers, their skills, interests and volunteering announcements.",
            publishButton: "+ Publish a Volunteer Announcement",
            formTitle: "Publish a Volunteer Announcement",
            success: "Your volunteer announcement has been published!"
        },

        events: {
            title: "Available *Events*",
            description: "Explore exhibitions, forums and community events.",
            publishButton: "+ Publish an Event",
            formTitle: "Publish a New Event",
            success: "Your event has been published!"
        },

        internships: {
            title: "Available *Internships*",
            description: "Discover internship offers and find the right placement to start your career.",
            publishButton: "+ Publish an Internship",
            formTitle: "Publish a New Internship",
            success: "Your internship has been published!"
        },

        form: {
            contact: "Contact (phone or email)",
            adTitle: "Ad Title",
            wilaya: "Wilaya",
            field: "Field / Domain",
            description: "Description",
            date: "Date",
            image: "Image (Optional)",
            publish: "Publish",
            cancel: "Cancel"
        },

        placeholder: {
            contact: "Phone number or email address",
            adTitle: "Enter advertisement title",
            wilaya: "Enter your wilaya",
            volunteeringField: "Enter the volunteering field",
            eventField: "Enter the event field",
            internshipField: "Enter the internship field",
            adDescription: "Write your advertisement...",
            eventDescription: "Write your event description..."
        },

        card: {
            contact: "Contact",
            published: "Published",
            ended: "Ended",
            wilaya: "Wilaya",
            field: "Field",
            date: "Date"
        },

        filter: {
            search: "Search...",
            allWilayas: "Wilaya...",
            allFields: "Field / Domain...",
            reset: "Reset",
            noResults: "No results found."
        },

        messages: {
            invalidContact: "Please enter a valid phone number or email address.",
            fillAll: "Please fill in all fields.",
            required: "Please fill out this field."
        }
    },


    fr: {
        meta: {
            title: "Experlunte - Votre Wilaya. Vos Opportunités. Votre Avenir.",
            description: "Découvrez le bénévolat, les stages, les activités étudiantes et les opportunités locales partout en Algérie avec Experlunte."
        },

        header: {
            language: "Langue"
        },

        hero: {
    title: "Votre Wilaya. Vos *Opportunités. Votre Avenir.*",
    tagline: "Explorez aujourd'hui, *construisez votre avenir* en Algérie.",
    text: "Découvrez des opportunités partout en Algérie, participez aux initiatives locales, développez vos compétences pratiques et acquérez une expérience qui vous rapproche de vos objectifs professionnels."
},

about: {
    title: "À propos de *Experlunte*",
    text: "Experlunte est une plateforme conçue pour aider les étudiants et les jeunes Algériens à découvrir des opportunités au-delà des études.\n\nDes initiatives de bénévolat aux stages, en passant par les activités universitaires, les expositions et les événements locaux, Experlunte rapproche les opportunités des différentes wilayas d'Algérie de ceux qui souhaitent apprendre, participer et acquérir une expérience pratique.\n\nQue vous soyez étudiant universitaire ou jeune à la recherche de votre première expérience, votre prochaine étape peut commencer ici."
},

        how: {
            title: "Comment ça *marche*",
            description: "Découvrez comment Experlunte aide les gens à participer à des activités de bénévolat.",

            step1: {
                title: "Découvrir",
                text: "Explorez les opportunités de bénévolat, les bénévoles et les événements."
            },

            step2: {
                title: "Participer",
                text: "Trouvez des activités et prenez part à des expériences de bénévolat."
            },

            step3: {
                title: "Acquérir de l'expérience",
                text: "Développez vos compétences et acquérez une précieuse expérience pratique."
            }
        },

        explore: {
            title: "Explorer *Experlunte*",
            description: "Découvrez les différentes rubriques de notre plateforme.",

            count: {
                zero: "Aucune annonce pour l'instant",
                one: "1 annonce",
                two: "2 annonces",
                many: "{n} annonces",
                large: "{n} annonces"
            },

            browse: "Parcourir les annonces →",

            opportunities: {
                alt: "Opportunités de bénévolat",
                title: "Opportunités de bénévolat",
                text: "Découvrez les opportunités de bénévolat disponibles et participez à des activités enrichissantes."
            },

            volunteers: {
                alt: "Bénévoles",
                title: "Bénévoles",
                text: "Découvrez les bénévoles, leurs centres d'intérêt, leurs compétences et leurs annonces de bénévolat."
            },

            events: {
                alt: "Événements",
                title: "Événements",
                text: "Explorez des expositions, des forums et des événements communautaires."
            },

            internships: {
                alt: "Stages",
                title: "Stages",
                text: "Trouvez des offres de stage et acquérez une expérience professionnelle dans votre domaine."
            }
        },

        opportunities: {
            title: "Opportunités de *bénévolat* disponibles",
            description: "Découvrez les opportunités disponibles et trouvez votre prochaine expérience de bénévolat.",
            publishButton: "+ Publier une opportunité",
            formTitle: "Publier une nouvelle opportunité",
            success: "Votre opportunité de bénévolat a été publiée !"
        },

        volunteers: {
            title: "*Bénévoles* disponibles",
            description: "Découvrez les bénévoles, leurs compétences, leurs centres d'intérêt et leurs annonces de bénévolat.",
            publishButton: "+ Publier une annonce de bénévole",
            formTitle: "Publier une annonce de bénévole",
            success: "Votre annonce de bénévole a été publiée !"
        },

        events: {
            title: "*Événements* disponibles",
            description: "Explorez des expositions, des forums et des événements communautaires.",
            publishButton: "+ Publier un événement",
            formTitle: "Publier un nouvel événement",
            success: "Votre événement a été publié !"
        },

        internships: {
            title: "*Stages* disponibles",
            description: "Découvrez les offres de stage et trouvez celui qui lancera votre carrière.",
            publishButton: "+ Publier un stage",
            formTitle: "Publier un nouveau stage",
            success: "Votre stage a été publié !"
        },

        form: {
            contact: "Contact (téléphone ou e-mail)",
            adTitle: "Titre de l'annonce",
            wilaya: "Wilaya",
            field: "Domaine",
            description: "Description",
            date: "Date",
            image: "Image (facultatif)",
            publish: "Publier",
            cancel: "Annuler"
        },

        placeholder: {
            contact: "Numéro de téléphone ou adresse e-mail",
            adTitle: "Saisissez le titre de l'annonce",
            wilaya: "Saisissez votre wilaya",
            volunteeringField: "Saisissez le domaine de bénévolat",
            eventField: "Saisissez le domaine de l'événement",
            internshipField: "Saisissez le domaine du stage",
            adDescription: "Rédigez votre annonce...",
            eventDescription: "Rédigez la description de votre événement..."
        },

        card: {
            contact: "Contact",
            published: "Publié le",
            ended: "Terminé",
            wilaya: "Wilaya",
            field: "Domaine",
            date: "Date"
        },

        filter: {
            search: "Rechercher...",
            allWilayas: "Wilaya...",
            allFields: "Domaine...",
            reset: "Réinitialiser",
            noResults: "Aucun résultat trouvé."
        },

        messages: {
            invalidContact: "Veuillez saisir un numéro de téléphone ou une adresse e-mail valide.",
            fillAll: "Veuillez remplir tous les champs.",
            required: "Veuillez remplir ce champ."
        }
    },


    ar: {
        meta: {
            title: "Experlunte - ولايتك، فرصك، مستقبلك",
            description: "اكتشف فرص التطوع والتربص والأنشطة الطلابية والفرص المحلية عبر ولايات الجزائر مع Experlunte."
        },

        header: {
            language: "اللغة"
        },

        hero: {
    title: "ولايتك، *فرصك، مستقبلك.*",
    tagline: "اكتشف اليوم، و*ابنِ مستقبلك* في الجزائر.",
    text: "اكتشف فرص التطوع والتربص عبر ولايات الجزائر، وشارك في المبادرات المحلية والأنشطة الطلابية، وطوّر مهاراتك واكتسب خبرة عملية تقرّبك من أهدافك المهنية."
},

about: {
    title: "عن *Experlunte*",
    text: "Experlunte منصة صُممت لمساعدة الطلبة والشباب الجزائري على اكتشاف فرص تتجاوز حدود الدراسة.\n\nمن المبادرات التطوعية والتربصات إلى الأنشطة الجامعية والمعارض والفعاليات المحلية، تقرّب Experlunte الفرص المتاحة في مختلف ولايات الجزائر من الأشخاص الراغبين في التعلم والمشاركة واكتساب الخبرة العملية.\n\nسواء كنت طالباً جامعياً تسعى إلى تطوير مهاراتك أو شاباً تبحث عن أول تجربة عملية، يمكن أن تبدأ خطوتك القادمة من هنا."
},
        how: {
            title: "كيف *يعمل*",
            description: "اكتشف كيف تساعد Experlunte الناس على المشاركة في الأنشطة التطوعية.",

            step1: {
                title: "اكتشف",
                text: "استكشف فرص التطوع والمتطوعين والفعاليات."
            },

            step2: {
                title: "شارك",
                text: "ابحث عن الأنشطة وشارك في تجارب التطوع."
            },

            step3: {
                title: "اكتسب الخبرة",
                text: "طوّر مهاراتك واكتسب خبرة عملية قيّمة."
            }
        },

        explore: {
            title: "استكشف *Experlunte*",
            description: "اكتشف الأقسام المختلفة في منصتنا.",

            count: {
                zero: "لا توجد إعلانات بعد",
                one: "إعلان واحد",
                two: "إعلانان",
                many: "{n} إعلانات",
                large: "{n} إعلانًا"
            },

            browse: "تصفح الإعلانات ←",

            opportunities: {
                alt: "فرص التطوع",
                title: "فرص التطوع",
                text: "اكتشف فرص التطوع المتاحة وشارك في أنشطة هادفة."
            },

            volunteers: {
                alt: "المتطوعون",
                title: "المتطوعون",
                text: "اكتشف المتطوعين واهتماماتهم ومهاراتهم وإعلانات التطوع الخاصة بهم."
            },

            events: {
                alt: "الفعاليات",
                title: "الفعاليات",
                text: "استكشف المعارض والمنتديات والفعاليات المجتمعية."
            },

            internships: {
                alt: "التربصات",
                title: "التربصات",
                text: "اكتشف عروض التربص واكتسب خبرة مهنية في مجالك."
            }
        },

        opportunities: {
            title: "فرص *التطوع* المتاحة",
            description: "اكتشف الفرص المتاحة وابحث عن تجربتك التطوعية القادمة.",
            publishButton: "+ نشر فرصة",
            formTitle: "نشر فرصة جديدة",
            success: "تم نشر فرصة التطوع الخاصة بك!"
        },

        volunteers: {
            title: "*المتطوعون* المتاحون",
            description: "اكتشف المتطوعين ومهاراتهم واهتماماتهم وإعلانات التطوع الخاصة بهم.",
            publishButton: "+ نشر إعلان متطوع",
            formTitle: "نشر إعلان متطوع",
            success: "تم نشر إعلان التطوع الخاص بك!"
        },

        events: {
            title: "الفعاليات *المتاحة*",
            description: "استكشف المعارض والمنتديات والفعاليات المجتمعية.",
            publishButton: "+ نشر فعالية",
            formTitle: "نشر فعالية جديدة",
            success: "تم نشر فعاليتك!"
        },

        internships: {
            title: "التربصات *المتاحة*",
            description: "اكتشف عروض التربص وابحث عن التربص المناسب لبداية مسارك المهني.",
            publishButton: "+ نشر تربص",
            formTitle: "نشر تربص جديد",
            success: "تم نشر التربص الخاص بك!"
        },

        form: {
            contact: "التواصل (هاتف أو بريد إلكتروني)",
            adTitle: "عنوان الإعلان",
            wilaya: "الولاية",
            field: "المجال",
            description: "الوصف",
            date: "التاريخ",
            image: "صورة (اختياري)",
            publish: "نشر",
            cancel: "إلغاء"
        },

        placeholder: {
            contact: "رقم الهاتف أو البريد الإلكتروني",
            adTitle: "أدخل عنوان الإعلان",
            wilaya: "أدخل ولايتك",
            volunteeringField: "أدخل مجال التطوع",
            eventField: "أدخل مجال الفعالية",
            internshipField: "أدخل مجال التربص",
            adDescription: "اكتب إعلانك...",
            eventDescription: "اكتب وصف فعاليتك..."
        },

        card: {
            contact: "تواصل",
            published: "نُشر في",
            ended: "انتهت",
            wilaya: "الولاية",
            field: "المجال",
            date: "التاريخ"
        },

        filter: {
            search: "بحث...",
            allWilayas: "الولاية...",
            allFields: "المجال...",
            reset: "إعادة تعيين",
            noResults: "لا توجد نتائج."
        },

        messages: {
            invalidContact: "يرجى إدخال رقم هاتف أو بريد إلكتروني صحيح.",
            fillAll: "يرجى ملء جميع الحقول.",
            required: "يرجى ملء هذا الحقل."
        }
    }
};


/* =========================================
   3. TRANSLATION HELPERS
   ========================================= */

function lookupTranslation(language, key) {
    return key.split(".").reduce(function (object, part) {
        if (object && Object.prototype.hasOwnProperty.call(object, part)) {
            return object[part];
        }

        return undefined;

    }, translations[language]);
}


function t(key) {
    const translated = lookupTranslation(currentLanguage, key);

    if (translated !== undefined) {
        return translated;
    }

    const fallback = lookupTranslation(DEFAULT_LANGUAGE, key);

    return fallback !== undefined ? fallback : key;
}


function isSupportedLanguage(language) {
    return Object.prototype.hasOwnProperty.call(LANGUAGES, language);
}


/* =========================================
   4. SAVE AND LOAD LANGUAGE
   ========================================= */

function getSavedLanguage() {
    try {
        const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);

        if (isSupportedLanguage(saved)) {
            return saved;
        }

    } catch (error) {
        console.warn("Could not read saved language.");
    }

    return DEFAULT_LANGUAGE;
}


function saveLanguage(language) {
    try {
        localStorage.setItem(LANGUAGE_STORAGE_KEY, language);

    } catch (error) {
        console.warn("Could not save language.");
    }
}


/* =========================================
   5. APPLY TRANSLATIONS
   ========================================= */

const languageSelect = document.getElementById("language");


function setRichText(element, text) {
    element.textContent = "";

    String(text).split("*").forEach(function (part, index) {

        if (!part) return;

        if (index % 2 === 1) {
            const accent = document.createElement("span");

            accent.className = "accent";
            accent.textContent = part;

            element.appendChild(accent);

        } else {
            element.appendChild(
                document.createTextNode(part)
            );
        }
    });
}


/* Number of ads shown on each category card (null = not loaded yet) */
const postCounts = {
    opportunities: null,
    volunteers: null,
    events: null,
    internships: null
};

function formatAdCount(number) {

    let form = "many";

    if (number === 0) form = "zero";
    else if (number === 1) form = "one";
    else if (number === 2) form = "two";
    else if (number >= 11) form = "large";

    return t("explore.count." + form).replace(
        "{n}",
        number.toLocaleString("en-US")
    );
}

function renderCardCounts() {

    document.querySelectorAll("[data-count]").forEach(function (element) {

        const number = postCounts[element.dataset.count];

        // Keep the badge hidden until the database answered
        if (!Number.isInteger(number)) return;

        element.textContent = formatAdCount(number);
        element.hidden = false;
    });
}


function applyTranslations() {

    document.querySelectorAll("[data-i18n]").forEach(function (element) {

        setRichText(
            element,
            t(element.dataset.i18n)
        );

    });


    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (element) {

        element.setAttribute(
            "placeholder",
            t(element.dataset.i18nPlaceholder)
        );

    });


    document.querySelectorAll("[data-i18n-alt]").forEach(function (element) {

        element.setAttribute(
            "alt",
            t(element.dataset.i18nAlt)
        );

    });


    document.querySelectorAll("[data-i18n-aria-label]").forEach(function (element) {

        element.setAttribute(
            "aria-label",
            t(element.dataset.i18nAriaLabel)
        );

    });


    document.title = t("meta.title");

    refreshPostDates();
    renderCardCounts();

    const metaDescription = document.querySelector(
        'meta[name="description"]'
    );

    if (metaDescription) {
        metaDescription.setAttribute(
            "content",
            t("meta.description")
        );
    }
}


function setLanguage(language, shouldSave = true) {

    if (!isSupportedLanguage(language)) {
        language = DEFAULT_LANGUAGE;
    }

    currentLanguage = language;

    document.documentElement.lang = language;
    document.documentElement.dir = LANGUAGES[language].dir;

    if (languageSelect) {
        languageSelect.value = language;
    }

    if (shouldSave) {
        saveLanguage(language);
    }

    applyTranslations();
    translateUserContent();
}


if (languageSelect) {

    languageSelect.addEventListener("change", function () {

        setLanguage(this.value, true);

    });

}


/* =========================================
   6. NAVIGATION
   ========================================= */

const opportunitiesLink = document.getElementById("opportunitiesLink");
const volunteersLink = document.getElementById("volunteersLink");
const eventsLink = document.getElementById("eventsLink");
const internshipsLink = document.getElementById("internshipsLink");

const opportunitiesSection = document.getElementById("opportunities-list");
const volunteersSection = document.getElementById("volunteers-list");
const eventsSection = document.getElementById("events-list");
const internshipsSection = document.getElementById("internships-list");


const sections = [
    opportunitiesSection,
    volunteersSection,
    eventsSection,
    internshipsSection
];


function showSection(section) {

    sections.forEach(function (item) {

        if (item) {
            item.hidden = true;
        }

    });

    if (section) {

        section.hidden = false;

        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }
}


if (opportunitiesLink) {

    opportunitiesLink.addEventListener("click", function (event) {

        event.preventDefault();
        showSection(opportunitiesSection);

    });

}


if (volunteersLink) {

    volunteersLink.addEventListener("click", function (event) {

        event.preventDefault();
        showSection(volunteersSection);

    });

}


if (eventsLink) {

    eventsLink.addEventListener("click", function (event) {

        event.preventDefault();
        showSection(eventsSection);

    });

}


if (internshipsLink) {

    internshipsLink.addEventListener("click", function (event) {

        event.preventDefault();
        showSection(internshipsSection);

    });

}


/* =========================================
   7. FORM VALIDATION
   ========================================= */

function setupValidationMessages(form) {

    form.querySelectorAll("[required]").forEach(function (field) {

        field.addEventListener("invalid", function () {

            field.setCustomValidity("");

            if (!field.validity.valid) {
                field.setCustomValidity(
                    t("messages.required")
                );
            }

        });


        field.addEventListener("input", function () {
            field.setCustomValidity("");
        });


        field.addEventListener("change", function () {
            field.setCustomValidity("");
        });

    });

}


/* =========================================
   8. CARD ICONS
   ========================================= */

const SVG_NS = "http://www.w3.org/2000/svg";


function createIcon(name, className = "ico") {

    const svg = document.createElementNS(SVG_NS, "svg");

    svg.setAttribute("class", className);
    svg.setAttribute("aria-hidden", "true");

    const use = document.createElementNS(SVG_NS, "use");

    use.setAttribute("href", "#i-" + name);

    svg.appendChild(use);

    return svg;
}


/* =========================================
   8B. HELPERS: CONTACT, DATES, FILTER TEXT
   ========================================= */

const DATE_LOCALES = {
    en: "en-GB",
    fr: "fr-FR",
    ar: "ar-DZ-u-nu-latn"
};

const CONTACT_INPUT_IDS = {
    opportunity: "opportunityContact",
    volunteer: "volunteerContact",
    event: "eventContact",
    internship: "internshipContact"
};


function normalizeText(value) {
    return String(value || "")
        .toLowerCase()
        .trim()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}


function isEmailContact(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}


function isPhoneContact(value) {
    return /^\+?[0-9\s\-().]{8,20}$/.test(value) &&
        value.replace(/\D/g, "").length >= 8;
}


function isValidContact(value) {
    return isEmailContact(value) || isPhoneContact(value);
}


function formatPostDate(raw) {

    const date = new Date(String(raw).replace(" ", "T"));

    if (isNaN(date.getTime())) {
        return "";
    }

    return date.toLocaleDateString(
        DATE_LOCALES[currentLanguage] || "en-GB",
        { year: "numeric", month: "long", day: "numeric" }
    );
}


function refreshPostDates() {

    document.querySelectorAll("[data-posted]").forEach(function (element) {

        element.textContent = formatPostDate(element.dataset.posted);

    });
}


function isPastDate(value) {

    const match = /^(\d{4}-\d{2}-\d{2})/.exec(String(value || ""));

    if (!match) {
        return false;
    }

    const now = new Date();

    const today =
        now.getFullYear() + "-" +
        String(now.getMonth() + 1).padStart(2, "0") + "-" +
        String(now.getDate()).padStart(2, "0");

    return match[1] < today;
}


// Data used by search/filter + "Ended" badge for events
function decorateCard(card, config, values) {

    const wilayaText = String(values[config.fields[1].id] || "").trim();
    const fieldText = String(values[config.fields[2].id] || "").trim();

    card.dataset.wilaya = normalizeText(wilayaText);
    card.dataset.wilayaLabel = wilayaText;

    card.dataset.field = normalizeText(fieldText);
    card.dataset.fieldLabel = fieldText;

    let searchText = config.fields.map(function (field) {
        return values[field.id] || "";
    }).join(" ");

    // search works in every language of the post
    if (values.translations) {
        Object.values(values.translations).forEach(function (entry) {
            Object.values(entry || {}).forEach(function (text) {
                searchText += " " + text;
            });
        });
    }

    card.dataset.search = normalizeText(searchText);

    if (config.sectionName === "event" && isPastDate(values.eventDate)) {

        card.classList.add("is-ended");

        const badge = document.createElement("span");

        badge.className = "ended-badge";
        badge.setAttribute("data-i18n", "card.ended");
        badge.textContent = t("card.ended");

        card.appendChild(badge);
    }
}


// Publication date + Contact button at the bottom of a card
function appendCardFooter(info, values) {

    if (!values.created_at && !values.contact) {
        return;
    }

    const footer = document.createElement("div");

    footer.className = "card-footer";


    if (values.created_at) {

        const posted = document.createElement("div");

        posted.className = "posted";

        posted.appendChild(createIcon("calendar"));

        const label = document.createElement("span");

        label.setAttribute("data-i18n", "card.published");
        label.textContent = t("card.published");

        const date = document.createElement("bdi");

        date.setAttribute("data-posted", values.created_at);
        date.textContent = formatPostDate(values.created_at);

        posted.appendChild(label);
        posted.appendChild(document.createTextNode(": "));
        posted.appendChild(date);

        footer.appendChild(posted);
    }


    if (values.contact) {

        const contact = String(values.contact).trim();

        const button = document.createElement("button");

        button.type = "button";
        button.className = "contact-btn";

        button.appendChild(createIcon("chat"));

        const buttonText = document.createElement("span");

        buttonText.setAttribute("data-i18n", "card.contact");
        buttonText.textContent = t("card.contact");

        button.appendChild(buttonText);


        const box = document.createElement("div");

        box.className = "contact-box";
        box.hidden = true;

        const link = document.createElement("a");

        link.setAttribute("dir", "ltr");

        link.href = isEmailContact(contact)
            ? "mailto:" + contact
            : "tel:" + contact.replace(/[^\d+]/g, "");

        link.textContent = contact;

        box.appendChild(link);


        button.addEventListener("click", function () {
            box.hidden = !box.hidden;
        });


        footer.appendChild(button);
        footer.appendChild(box);
    }


    info.appendChild(footer);
}


/* =========================================
   9. CREATE PUBLISHED CARD
   ========================================= */

// Keeps the translations saved in the database on the element itself
function attachStoredTranslations(element, values, key) {

    const all = values.translations;

    if (!all) return;

    const stored = {};

    ["en", "fr", "ar"].forEach(function (language) {
        if (all[language] && all[language][key]) {
            stored[language] = all[language][key];
        }
    });

    if (Object.keys(stored).length > 0) {
        element.dataset.stored = JSON.stringify(stored);
    }
}


function createCard(config, values) {

    const card = document.createElement("div");

    card.className = "category-card";

    decorateCard(card, config, values);


    // Optional image
    if (values.image) {

        const image = document.createElement("img");

        image.className = "ad-image";
        image.src = values.image;
        image.alt = values[config.fields[0].id] || "Published image";

        card.appendChild(image);

    }


    const info = document.createElement("div");

    info.className = "category-info";


    // Optional top icon
    if (config.topIcon) {

        const top = document.createElement("div");

        top.className = "card-top-icon";

        const circle = document.createElement("span");

        circle.className = "icon-circle";

        circle.appendChild(
            createIcon(config.topIcon, "")
        );

        top.appendChild(circle);

        info.appendChild(top);

    }


    // Card fields
    config.fields.forEach(function (field, index) {

        const value = values[field.id] || "";

        if (index === 0) {

            const heading = document.createElement("h3");

            heading.textContent = value;
            heading.setAttribute("dir", "auto");
            heading.classList.add("ugc");
            attachStoredTranslations(heading, values, "title");

            info.appendChild(heading);

            return;
        }


        const paragraph = document.createElement("p");


        if (field.icon) {
            paragraph.appendChild(
                createIcon(field.icon)
            );
        }


        if (field.labelKey) {

            paragraph.className = "meta";

            const wrapper = document.createElement("span");

            const label = document.createElement("span");

            label.setAttribute(
                "data-i18n",
                field.labelKey
            );

            label.textContent = t(field.labelKey);

            const text = document.createElement("bdi");

            text.textContent = value;

            // translate the field, but not the wilaya (city names) or the date
            if (index !== 1 && field.id !== "eventDate") {
                text.classList.add("ugc");

                if (index === 2) {
                    attachStoredTranslations(text, values, "field");
                }
            }

            wrapper.appendChild(label);

            wrapper.appendChild(
                document.createTextNode(": ")
            );

            wrapper.appendChild(text);

            paragraph.appendChild(wrapper);

        } else {

            paragraph.className = "desc";

            const text = document.createElement("span");

            text.textContent = value;
            text.setAttribute("dir", "auto");
            text.classList.add("ugc");
            attachStoredTranslations(text, values, "description");

            paragraph.appendChild(text);

        }


        info.appendChild(paragraph);

    });


    appendCardFooter(info, values);

    card.appendChild(info);

    return card;
}


/* =========================================
   10. PUBLISHING FORM FUNCTION
   ========================================= */

function setupPublishingForm(config) {

    const showButton = document.getElementById(config.showButton);
    const cancelButton = document.getElementById(config.cancelButton);
    const form = document.getElementById(config.form);
    const grid = document.getElementById(config.grid);

    const imageInput = config.imageInput
        ? document.getElementById(config.imageInput)
        : null;


    if (!showButton || !cancelButton || !form || !grid) {

        console.warn(
            "Missing HTML element for:",
            config.form
        );

        return;
    }


    setupValidationMessages(form);


    // Show form
    showButton.addEventListener("click", function () {

        form.hidden = false;

        form.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });


    // Cancel form
    cancelButton.addEventListener("click", function () {

        form.reset();
        form.hidden = true;

    });


    // Submit form
    form.addEventListener("submit", async function (event) {

        event.preventDefault();

        const values = {};

        let isValid = true;


        // Validate required text fields
        config.fields.forEach(function (field) {

            const input = document.getElementById(field.id);

            const value = input
                ? input.value.trim()
                : "";

            if (!input || !value) {

                isValid = false;

                if (input) {
                    input.reportValidity();
                }

                return;
            }

            values[field.id] = value;

        });


        if (!isValid) {

            alert(t("messages.fillAll"));

            return;
        }


        // Validate contact (phone or email)
        const contactInput = document.getElementById(
            CONTACT_INPUT_IDS[config.sectionName]
        );

        const contactValue = contactInput
            ? contactInput.value.trim()
            : "";

        if (!isValidContact(contactValue)) {

            alert(t("messages.invalidContact"));

            if (contactInput) {
                contactInput.focus();
            }

            return;
        }


        // Prepare data for PHP
        const formData = new FormData();

        formData.append("section", config.sectionName);

        formData.append("contact", contactValue);

        formData.append(
            "title",
            values[config.fields[0].id]
        );

        formData.append(
            "wilaya",
            values[config.fields[1].id]
        );

        formData.append(
            "field",
            values[config.fields[2].id]
        );


        // Description
        const descriptionInput = document.getElementById(
            config.sectionName === "event"
                ? "eventDescription"
                : config.fields[3].id
        );

        formData.append(
            "description",
            descriptionInput
                ? descriptionInput.value.trim()
                : ""
        );


        // Event date
        if (config.sectionName === "event") {

            const dateInput = document.getElementById("eventDate");

            formData.append(
                "event_date",
                dateInput ? dateInput.value : ""
            );

        }


        // Optional image upload
        if (
            imageInput &&
            imageInput.files &&
            imageInput.files.length > 0
        ) {

            const file = imageInput.files[0];

            if (!file.type || !file.type.startsWith("image/")) {

                alert("Please choose a valid image file.");

                return;
            }

            formData.append(
                "image",
                file,
                file.name
            );

        }


        const submitButton = form.querySelector(
            'button[type="submit"]'
        );


        if (submitButton) {
            submitButton.disabled = true;
        }


        try {

            const response = await fetch("publish_api.php", {

                method: "POST",

                body: formData

            });


            const responseText = await response.text();

            let data;


            try {

                data = JSON.parse(responseText);

            } catch (parseError) {

                throw new Error(
                    "The server did not return valid JSON. Check publish_api.php and PHP errors."
                );

            }


            if (!response.ok || data.status !== "success") {

                throw new Error(
                    data.message || "The post could not be saved."
                );

            }


            // Reload every post from the database (keeps filters in sync)
            await loadPublishedPosts();


            form.reset();

            form.hidden = true;


            alert(
                t(config.successKey)
            );


        } catch (error) {

            console.error(
                "Publishing error:",
                error
            );

            alert(
                "Publishing failed: " + error.message
            );


        } finally {

            if (submitButton) {
                submitButton.disabled = false;
            }

        }

    });

}


/* =========================================
   11. VOLUNTEER OPPORTUNITIES FORM
   ========================================= */

setupPublishingForm({

    showButton: "showFormBtn",

    cancelButton: "cancelFormBtn",

    form: "opportunityForm",

    grid: "opportunityGrid",

    imageInput: "opportunityImage",

    sectionName: "opportunity",

    fields: [

        {
            id: "opportunityTitle"
        },

        {
            id: "opportunityLocation",
            labelKey: "card.wilaya",
            icon: "pin"
        },

        {
            id: "opportunityCategory",
            labelKey: "card.field",
            icon: "briefcase"
        },

        {
            id: "opportunityDescription",
            icon: "heart"
        }

    ],

    successKey: "opportunities.success"

});


/* =========================================
   12. VOLUNTEERS FORM
   ========================================= */

setupPublishingForm({

    showButton: "showVolunteerFormBtn",

    cancelButton: "cancelVolunteerFormBtn",

    form: "volunteerForm",

    grid: "volunteerGrid",

    imageInput: "volunteerImage",

    sectionName: "volunteer",

    fields: [

        {
            id: "volunteerName"
        },

        {
            id: "volunteerLocation",
            labelKey: "card.wilaya",
            icon: "pin"
        },

        {
            id: "volunteerSkills",
            labelKey: "card.field",
            icon: "briefcase"
        },

        {
            id: "volunteerDescription",
            icon: "leaf"
        }

    ],

    successKey: "volunteers.success"

});


/* =========================================
   13. EVENTS FORM
   ========================================= */

setupPublishingForm({

    showButton: "showEventFormBtn",

    cancelButton: "cancelEventFormBtn",

    form: "eventForm",

    grid: "eventGrid",

    imageInput: "eventImage",

    topIcon: "calendar",

    sectionName: "event",

    fields: [

        {
            id: "eventTitle"
        },

        {
            id: "eventLocation",
            labelKey: "card.wilaya",
            icon: "pin"
        },

        {
            id: "eventType",
            labelKey: "card.field",
            icon: "briefcase"
        },

        {
            id: "eventDate",
            labelKey: "card.date",
            icon: "calendar"
        },

        {
            id: "eventDescription",
            icon: "chat"
        }

    ],

    successKey: "events.success"

});


/* =========================================
   13B. INTERNSHIPS FORM
   ========================================= */

setupPublishingForm({

    showButton: "showInternshipFormBtn",

    cancelButton: "cancelInternshipFormBtn",

    form: "internshipForm",

    grid: "internshipGrid",

    imageInput: "internshipImage",

    sectionName: "internship",

    fields: [

        {
            id: "internshipTitle"
        },

        {
            id: "internshipLocation",
            labelKey: "card.wilaya",
            icon: "pin"
        },

        {
            id: "internshipField",
            labelKey: "card.field",
            icon: "briefcase"
        },

        {
            id: "internshipDescription",
            icon: "book"
        }

    ],

    successKey: "internships.success"

});


/* =========================================
   14. DATABASE CARD CONFIGURATIONS
   ========================================= */

const publishingConfigs = {

    opportunity: {

        sectionName: "opportunity",

        grid: "opportunityGrid",

        fields: [

            { id: "opportunityTitle" },

            {
                id: "opportunityLocation",
                labelKey: "card.wilaya",
                icon: "pin"
            },

            {
                id: "opportunityCategory",
                labelKey: "card.field",
                icon: "briefcase"
            },

            {
                id: "opportunityDescription",
                icon: "heart"
            }

        ]

    },


    volunteer: {

        sectionName: "volunteer",

        grid: "volunteerGrid",

        fields: [

            { id: "volunteerName" },

            {
                id: "volunteerLocation",
                labelKey: "card.wilaya",
                icon: "pin"
            },

            {
                id: "volunteerSkills",
                labelKey: "card.field",
                icon: "briefcase"
            },

            {
                id: "volunteerDescription",
                icon: "leaf"
            }

        ]

    },


    event: {

        sectionName: "event",

        grid: "eventGrid",

        topIcon: "calendar",

        fields: [

            { id: "eventTitle" },

            {
                id: "eventLocation",
                labelKey: "card.wilaya",
                icon: "pin"
            },

            {
                id: "eventType",
                labelKey: "card.field",
                icon: "briefcase"
            },

            {
                id: "eventDate",
                labelKey: "card.date",
                icon: "calendar"
            },

            {
                id: "eventDescription",
                icon: "chat"
            }

        ]

    },


    internship: {

        sectionName: "internship",

        grid: "internshipGrid",

        fields: [

            { id: "internshipTitle" },

            {
                id: "internshipLocation",
                labelKey: "card.wilaya",
                icon: "pin"
            },

            {
                id: "internshipField",
                labelKey: "card.field",
                icon: "briefcase"
            },

            {
                id: "internshipDescription",
                icon: "book"
            }

        ]

    }

};


/* =========================================
   15. DATABASE ROW TO CARD VALUES
   ========================================= */

function parseTranslations(raw) {

    if (!raw) return null;

    try {
        const data = typeof raw === "string" ? JSON.parse(raw) : raw;

        return data && typeof data === "object" ? data : null;

    } catch (error) {
        return null;
    }
}


function databaseRowToCardValues(config, item) {

    const values = {};

    values[config.fields[0].id] = item.title || "";

    values[config.fields[1].id] = item.wilaya || "";

    values[config.fields[2].id] = item.field || "";


    if (config.sectionName === "event") {

        values.eventDate = item.event_date || "";

        values.eventDescription = item.description || "";

    } else {

        values[config.fields[3].id] = item.description || "";

    }


    if (item.image) {
        values.image = item.image;
    }

    values.created_at = item.created_at || "";

    values.contact = item.contact || "";

    // EN / FR / AR versions saved when the post was published
    values.translations = parseTranslations(item.translations);


    return values;
}


/* =========================================
   16. LOAD PUBLISHED POSTS FROM MYSQL
   ========================================= */

async function loadPublishedPosts() {

    try {

        const response = await fetch("get_posts.php", {

            method: "GET",

            cache: "no-store"

        });


        const responseText = await response.text();

        let data;


        try {

            data = JSON.parse(responseText);

        } catch (parseError) {

            throw new Error(
                "get_posts.php did not return valid JSON. Check PHP errors."
            );

        }


        if (!response.ok || data.status !== "success") {

            throw new Error(
                data.message || "Could not load posts from the database."
            );

        }


        const sectionsData = [

            {
                key: "opportunities",
                config: publishingConfigs.opportunity
            },

            {
                key: "volunteers",
                config: publishingConfigs.volunteer
            },

            {
                key: "events",
                config: publishingConfigs.event
            },

            {
                key: "internships",
                config: publishingConfigs.internship
            }

        ];


        let total = 0;

        sectionsData.forEach(function (section) {

            const grid = document.getElementById(
                section.config.grid
            );

            if (!grid) return;


            // Clear old sample cards after successful database response
            grid.replaceChildren();


            const rows = Array.isArray(data[section.key])
                ? data[section.key]
                : [];


            total += rows.length;
            postCounts[section.key] = rows.length;

            rows.forEach(function (item) {

                const values = databaseRowToCardValues(
                    section.config,
                    item
                );


                const card = createCard(
                    section.config,
                    values
                );


                grid.appendChild(card);

            });

            applyFilters(section.config);

        });

        renderCardCounts();

        translateUserContent();


    } catch (error) {

        console.error(
            "Error loading posts:",
            error
        );

        // Keep existing cards if database loading fails

    }

}


/* =========================================
   16B. SEARCH AND FILTER BARS
   ========================================= */

function makeFilterInput(placeholderKey) {

    const input = document.createElement("input");

    input.type = "search";
    input.setAttribute("dir", "auto");
    input.setAttribute("data-i18n-placeholder", placeholderKey);
    input.setAttribute("placeholder", t(placeholderKey));

    return input;
}


function setupFilters(config) {

    const grid = document.getElementById(config.grid);

    if (!grid || config.filter) {
        return;
    }

    const bar = document.createElement("div");

    bar.className = "filter-bar";


    const search = document.createElement("input");

    search.type = "search";
    search.setAttribute("dir", "auto");
    search.setAttribute("data-i18n-placeholder", "filter.search");
    search.setAttribute("placeholder", t("filter.search"));

    const wilaya = makeFilterInput("filter.allWilayas");
    const field = makeFilterInput("filter.allFields");

    const reset = document.createElement("button");

    reset.type = "button";
    reset.setAttribute("data-i18n", "filter.reset");
    reset.textContent = t("filter.reset");

    bar.appendChild(search);
    bar.appendChild(wilaya);
    bar.appendChild(field);
    bar.appendChild(reset);


    const noResults = document.createElement("p");

    noResults.className = "no-results";
    noResults.hidden = true;
    noResults.setAttribute("data-i18n", "filter.noResults");
    noResults.textContent = t("filter.noResults");


    grid.parentNode.insertBefore(bar, grid);
    grid.parentNode.insertBefore(noResults, grid.nextSibling);


    config.filter = {
        search: search,
        wilaya: wilaya,
        field: field,
        noResults: noResults
    };


    search.addEventListener("input", function () {
        applyFilters(config);
    });

    wilaya.addEventListener("input", function () {
        applyFilters(config);
    });

    field.addEventListener("input", function () {
        applyFilters(config);
    });

    reset.addEventListener("click", function () {

        search.value = "";
        wilaya.value = "";
        field.value = "";

        applyFilters(config);
    });
}


function applyFilters(config) {

    if (!config.filter) return;

    const grid = document.getElementById(config.grid);

    const query = normalizeText(config.filter.search.value);
    const wilaya = normalizeText(config.filter.wilaya.value);
    const field = normalizeText(config.filter.field.value);

    let total = 0;
    let visible = 0;

    grid.querySelectorAll(".category-card").forEach(function (card) {

        total++;

        const match =
            (!query || (card.dataset.search || "").includes(query)) &&
            (!wilaya || (card.dataset.wilaya || "").includes(wilaya)) &&
            (!field || (card.dataset.field || "").includes(field));

        card.hidden = !match;

        if (match) visible++;
    });

    config.filter.noResults.hidden = total === 0 || visible > 0;
}


/* =========================================
   16C. TRANSLATE USER-PUBLISHED CONTENT
   ========================================= */

const TRANSLATION_CACHE_KEY = "experlunteTranslations_v2";
let translationCache = {};
let translationRun = 0;

try {
    translationCache = JSON.parse(localStorage.getItem(TRANSLATION_CACHE_KEY)) || {};
} catch (e) {
    translationCache = {};
}

function saveTranslationCache() {
    try {
        localStorage.setItem(TRANSLATION_CACHE_KEY, JSON.stringify(translationCache));
    } catch (e) { /* ignore */ }
}

function splitIntoChunks(text, max = 450) {
    const parts = text.match(/[^.!?؟\n]+[.!?؟\n]*/g) || [text];
    const chunks = [];
    let current = "";

    parts.forEach(function (part) {
        if ((current + part).length > max && current) {
            chunks.push(current);
            current = "";
        }
        // a single very long sentence: cut it
        while (part.length > max) {
            chunks.push(part.slice(0, max));
            part = part.slice(max);
        }
        current += part;
    });

    if (current) chunks.push(current);
    return chunks;
}

async function translateWithMyMemory(chunk, source, target) {

    const url = "https://api.mymemory.translated.net/get?q=" +
        encodeURIComponent(chunk) +
        "&langpair=" + source + "|" + target;

    const response = await fetch(url);
    const data = await response.json();

    const translated = data && data.responseData && data.responseData.translatedText;

    if (
        Number(data.responseStatus) !== 200 ||
        !translated ||
        /MYMEMORY WARNING|INVALID|PLEASE SELECT/i.test(translated)
    ) {
        throw new Error("MyMemory failed: " + (data.responseDetails || data.responseStatus));
    }

    return translated;
}


// Backup service (free, no key) used when MyMemory fails or its quota ends
async function translateWithGoogle(chunk, source, target) {

    const url = "https://translate.googleapis.com/translate_a/single?client=gtx&dt=t" +
        "&sl=" + (source === "autodetect" ? "auto" : source) +
        "&tl=" + target +
        "&q=" + encodeURIComponent(chunk);

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Backup translation failed: " + response.status);
    }

    const data = await response.json();

    return data[0].map(function (part) { return part[0]; }).join("");
}


// Same-origin PHP translator (works with XAMPP, no browser/CORS problems)
async function translateWithServer(chunk, target) {

    const body = new FormData();

    body.append("text", chunk);
    body.append("target", target);

    const response = await fetch("translate.php", {
        method: "POST",
        body: body
    });

    const data = await response.json();

    if (data.status !== "success" || !data.translation) {
        throw new Error("Server translation failed: " + (data.message || response.status));
    }

    return data.translation;
}


async function translateChunk(chunk, target) {

    const source = /[\u0600-\u06FF]/.test(chunk) ? "ar" : "autodetect";

    if (source === target) return chunk;

    // 1) our server  2) Google (browser)  3) MyMemory
    const providers = [
        function () { return translateWithServer(chunk, target); },
        function () { return translateWithGoogle(chunk, source, target); },
        function () { return translateWithMyMemory(chunk, source, target); }
    ];

    let lastError;

    for (const provider of providers) {

        try {
            return await provider();

        } catch (error) {
            lastError = error;
            console.warn("Translation provider failed, trying next.", error);
        }
    }

    throw lastError;
}


async function translateText(text, target) {

    const key = target + "|" + text;

    if (translationCache[key]) return translationCache[key];

    const chunks = splitIntoChunks(text);
    const results = [];

    // if any chunk fails this throws, and nothing is cached
    for (const chunk of chunks) {
        results.push(await translateChunk(chunk, target));
    }

    const output = results.join("").trim();

    translationCache[key] = output;
    saveTranslationCache();

    return output;
}


async function translateUserContent() {

    const run = ++translationRun;
    const elements = document.querySelectorAll(".ugc");

    for (const element of elements) {

        if (element.dataset.original === undefined) {
            element.dataset.original = element.textContent;
        }

        const original = element.dataset.original;

        // Translation saved in the database when the post was published
        if (element.dataset.stored) {

            try {
                const stored = JSON.parse(element.dataset.stored);

                if (stored[currentLanguage]) {
                    element.textContent = stored[currentLanguage];
                    continue;
                }

            } catch (error) {
                // broken data: fall back to live translation below
            }
        }

        // Arabic selected -> show the original text
        if (currentLanguage === "ar" && /[\u0600-\u06FF]/.test(original)) {
            element.textContent = original;
            continue;
        }

        try {
            const translated = await translateText(original, currentLanguage);

            // user switched language again while waiting
            if (run !== translationRun) return;

            element.textContent = translated;

        } catch (error) {
            console.error("Translation failed:", error);
            element.textContent = original;
        }
    }
}


/* =========================================
   17. INITIALIZE WEBSITE
   ========================================= */

/* Visit counter: one count per browser session (stored in the database) */
function trackVisit() {

    try {
        if (sessionStorage.getItem("experlunte_visit_counted")) return;
        sessionStorage.setItem("experlunte_visit_counted", "1");
    } catch (error) {
        // Storage blocked: the visit is still counted, only once per page load
    }

    fetch("tarck_visit.php", {
        method: "POST",
        cache: "no-store"
    }).catch(function () {
        // The visit counter must never break the website
    });
}


function initializeExperlunte() {

    // Search and filter bars
    setupFilters(publishingConfigs.opportunity);
    setupFilters(publishingConfigs.volunteer);
    setupFilters(publishingConfigs.event);
    setupFilters(publishingConfigs.internship);

    // Restore saved language
    setLanguage(
        getSavedLanguage(),
        false
    );

    // Load existing database records
    loadPublishedPosts();

    // Count the visit once per browser session
    trackVisit();

}


// Initialize after HTML is loaded
if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeExperlunte
    );

} else {

    initializeExperlunte();

}


/* =========================================
   UI LAYER: header, smooth scroll, 2 modals (blue redesign)
   ========================================= */
(function () {
    "use strict";

    /* ---------- 1. Texts (EN / FR / AR) ---------- */
    var UX = {
        en: {
            "nav.home": "Home", "nav.about": "About", "nav.how": "How it works", "nav.explore": "Explore",
            "nav.menu": "Menu", "close": "Close",
            "step1.cta": "Go to the sections", "step2.cta": "See how to join", "step3.cta": "See the benefits",
            join: {
                title: "Take part in any field",
                lead: "On Experlunte you can participate in the field that suits you: volunteering, events, community initiatives or internships. Pick one and get started.",
                chips: ["Volunteering", "Events", "Initiatives", "Internships"],
                browse: "Browse fields", joinNow: "Join now"
            },
            gain: {
                title: "What you gain by taking part",
                benefitsTitle: "Benefits",
                benefits: [
                    "Practical skills you can use right away",
                    "Participation certificates, when the organizer provides them",
                    "A network of useful professional contacts",
                    "A stronger CV built on real experience"
                ],
                conditionsTitle: "Conditions",
                conditions: [
                    "Respect the schedule and tasks agreed with the organizer",
                    "Contact the organizer through the details in the post",
                    "Each post sets its own criteria (age, field, duration)"
                ],
                start: "Start now"
            }
        },
        fr: {
            "nav.home": "Accueil", "nav.about": "À propos", "nav.how": "Comment ça marche", "nav.explore": "Explorer",
            "nav.menu": "Menu", "close": "Fermer",
            "step1.cta": "Aller aux rubriques", "step2.cta": "Voir comment participer", "step3.cta": "Voir les avantages",
            join: {
                title: "Participez dans le domaine de votre choix",
                lead: "Sur Experlunte, vous pouvez participer dans le domaine qui vous convient : bénévolat, événements, initiatives locales ou stages. Choisissez et lancez-vous.",
                chips: ["Bénévolat", "Événements", "Initiatives", "Stages"],
                browse: "Parcourir les domaines", joinNow: "Rejoindre"
            },
            gain: {
                title: "Ce que vous gagnez en participant",
                benefitsTitle: "Avantages",
                benefits: [
                    "Des compétences pratiques utilisables tout de suite",
                    "Des attestations de participation, quand l'organisateur en délivre",
                    "Un réseau de contacts professionnels utiles",
                    "Un CV enrichi d'expériences concrètes"
                ],
                conditionsTitle: "Conditions",
                conditions: [
                    "Respecter les horaires et les missions convenus avec l'organisateur",
                    "Contacter l'organisateur via les coordonnées de l'annonce",
                    "Chaque annonce fixe ses propres critères (âge, domaine, durée)"
                ],
                start: "Commencer"
            }
        },
        ar: {
            "nav.home": "الرئيسية", "nav.about": "من نحن", "nav.how": "كيف نعمل", "nav.explore": "استكشف",
            "nav.menu": "القائمة", "close": "إغلاق",
            "step1.cta": "انتقل إلى الأقسام", "step2.cta": "كيف تشارك", "step3.cta": "اطّلع على الفوائد",
            join: {
                title: "شارك في أي مجال",
                lead: "يمكنك المشاركة على Experlunte في المجال الذي يناسبك: التطوع، الفعاليات، المبادرات المحلية أو التربصات. اختر ما يناسبك وابدأ.",
                chips: ["التطوع", "الفعاليات", "المبادرات", "التربصات"],
                browse: "تصفّح المجالات", joinNow: "انضم الآن"
            },
            gain: {
                title: "ماذا تكسب من المشاركة؟",
                benefitsTitle: "الفوائد",
                benefits: [
                    "مهارات عملية تستفيد منها مباشرة",
                    "شهادات مشاركة عندما يوفّرها المنظّم",
                    "شبكة علاقات مهنية مفيدة",
                    "سيرة ذاتية أقوى بخبرات حقيقية"
                ],
                conditionsTitle: "الشروط",
                conditions: [
                    "الالتزام بالمواعيد والمهام المتفق عليها مع المنظّم",
                    "التواصل مع المنظّم عبر بيانات الاتصال الموجودة في الإعلان",
                    "لكل إعلان شروطه الخاصة (السن، المجال، المدة)"
                ],
                start: "ابدأ الآن"
            }
        }
    };

    function lang() {
        var l = (document.documentElement.lang || "en").slice(0, 2);
        return UX[l] ? l : "en";
    }

    function tx(key) {
        var d = UX[lang()];
        return d[key] !== undefined ? d[key] : UX.en[key];
    }

    function reduceMotion() {
        return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }

    function scrollToEl(el) {
        if (!el) { return; }
        el.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: "start" });
    }

    function applyUx() {
        document.querySelectorAll("[data-ux]").forEach(function (el) {
            el.textContent = tx(el.getAttribute("data-ux"));
        });
        document.querySelectorAll("[data-ux-label]").forEach(function (el) {
            el.setAttribute("aria-label", tx(el.getAttribute("data-ux-label")));
        });
    }


    /* ---------- 2. Header: scrolled state, mobile menu, active pill ---------- */
    var header = document.querySelector(".site-header");
    var nav = document.getElementById("mainNav");
    var toggle = document.getElementById("navToggle");

    function onScroll() {
        if (header) { header.classList.toggle("is-scrolled", window.scrollY > 8); }
    }

    var ticking = false;
    window.addEventListener("scroll", function () {
        if (ticking) { return; }
        ticking = true;
        requestAnimationFrame(function () { onScroll(); ticking = false; });
    }, { passive: true });
    onScroll();

    function setMenu(open) {
        if (!nav || !toggle) { return; }
        nav.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
    }

    if (toggle) {
        toggle.addEventListener("click", function () {
            setMenu(toggle.getAttribute("aria-expanded") !== "true");
        });
    }

    if (nav) {
        nav.addEventListener("click", function (e) {
            if (e.target.closest(".nav-pill")) { setMenu(false); }
        });
    }

    document.addEventListener("click", function (e) {
        if (nav && nav.classList.contains("is-open") && !e.target.closest(".site-header")) { setMenu(false); }
    });

    // Highlight the pill of the section being read
    var pills = nav ? Array.prototype.slice.call(nav.querySelectorAll(".nav-pill[href^='#']")) : [];

    if (pills.length && "IntersectionObserver" in window) {
        var map = {};
        pills.forEach(function (p) {
            var target = document.querySelector(p.getAttribute("href"));
            if (target) { map[target.id] = p; }
        });

        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) { return; }
                pills.forEach(function (p) { p.removeAttribute("aria-current"); });
                if (map[entry.target.id]) { map[entry.target.id].setAttribute("aria-current", "true"); }
            });
        }, { rootMargin: "-35% 0px -55% 0px" });

        Object.keys(map).forEach(function (id) { io.observe(document.getElementById(id)); });
    }


    /* ---------- 3. Modal engine ---------- */
    var ICONS = { heart: "i-heart", calendar: "i-calendar", star: "i-star", briefcase: "i-briefcase", users: "i-users", award: "i-award" };

    function icon(name) {
        return '<svg aria-hidden="true"><use href="#' + ICONS[name] + '"/></svg>';
    }

    function esc(s) {
        return String(s).replace(/[&<>"]/g, function (c) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
        });
    }

    var modal, dialog, lastFocus = null, currentKind = null;

    function buildModal() {
        modal = document.createElement("div");
        modal.className = "xp-modal";
        modal.setAttribute("aria-hidden", "true");
        modal.innerHTML = '<div class="xp-dialog" role="dialog" aria-modal="true" aria-labelledby="xpTitle" tabindex="-1"></div>';
        document.body.appendChild(modal);
        dialog = modal.firstChild;

        modal.addEventListener("click", function (e) {
            if (e.target === modal) { closeModal(); }
        });

        dialog.addEventListener("click", function (e) {
            var btn = e.target.closest("[data-xp]");
            if (!btn) { return; }
            var act = btn.getAttribute("data-xp");
            if (act === "close") { closeModal(); }
            if (act === "browse" || act === "start") { closeModal(); scrollToEl(document.getElementById("categories")); }
            if (act === "join") {
                closeModal();
                var link = document.getElementById("opportunitiesLink");
                if (link) { link.click(); } else { scrollToEl(document.getElementById("categories")); }
            }
        });
    }

    function render(kind) {
        var d = UX[lang()][kind];
        var html = '<button type="button" class="xp-close" data-xp="close" aria-label="' + esc(tx("close")) + '">&times;</button>';

        if (kind === "join") {
            var names = ["heart", "calendar", "star", "briefcase"];
            html += '<div class="xp-badge">' + icon("users") + '</div>' +
                '<h2 id="xpTitle">' + esc(d.title) + '</h2>' +
                '<p class="xp-lead">' + esc(d.lead) + '</p>' +
                '<div class="xp-grid">' + d.chips.map(function (c, i) {
                    return '<div class="xp-chip">' + icon(names[i]) + '<span>' + esc(c) + '</span></div>';
                }).join("") + '</div>' +
                '<div class="xp-actions">' +
                '<button type="button" class="xp-btn is-ghost" data-xp="browse">' + esc(d.browse) + '</button>' +
                '<button type="button" class="xp-btn" data-xp="join">' + esc(d.joinNow) + '</button>' +
                '</div>';
        } else {
            html += '<div class="xp-badge">' + icon("award") + '</div>' +
                '<h2 id="xpTitle">' + esc(d.title) + '</h2>' +
                '<h3 class="xp-subtitle">' + esc(d.benefitsTitle) + '</h3>' +
                '<ul class="xp-list">' + d.benefits.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + '</ul>' +
                '<h3 class="xp-subtitle">' + esc(d.conditionsTitle) + '</h3>' +
                '<ul class="xp-list">' + d.conditions.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + '</ul>' +
                '<div class="xp-actions">' +
                '<button type="button" class="xp-btn is-ghost" data-xp="close">' + esc(tx("close")) + '</button>' +
                '<button type="button" class="xp-btn" data-xp="start">' + esc(d.start) + '</button>' +
                '</div>';
        }
        dialog.innerHTML = html;
    }

    function openModal(kind) {
        if (!modal) { buildModal(); }
        lastFocus = document.activeElement;
        currentKind = kind;
        render(kind);
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
        // next frame so the open transition plays
        requestAnimationFrame(function () {
            modal.classList.add("is-open");
            var first = dialog.querySelector(".xp-btn:last-child") || dialog;
            first.focus({ preventScroll: true });
        });
    }

    function closeModal() {
        if (!modal || !modal.classList.contains("is-open")) { return; }
        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");
        currentKind = null;
        if (lastFocus && lastFocus.focus) { lastFocus.focus({ preventScroll: true }); }
    }

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
            closeModal();
            setMenu(false);
            return;
        }
        // keep Tab inside the open modal
        if (e.key === "Tab" && modal && modal.classList.contains("is-open")) {
            var f = dialog.querySelectorAll("button");
            if (!f.length) { return; }
            var first = f[0], last = f[f.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
    });


    /* ---------- 4. The three steps ---------- */
    function runStep(action) {
        if (action === "discover") { scrollToEl(document.getElementById("categories")); }
        if (action === "participate") { openModal("join"); }
        if (action === "gain") { openModal("gain"); }
    }

    document.querySelectorAll(".step[data-step-action]").forEach(function (step) {
        var action = step.getAttribute("data-step-action");
        step.addEventListener("click", function () { runStep(action); });
        step.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); runStep(action); }
        });
    });


    /* ---------- 5. Language changes ---------- */
    applyUx();

    new MutationObserver(function () {
        applyUx();
        if (currentKind && modal && modal.classList.contains("is-open")) { render(currentKind); }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

})();
