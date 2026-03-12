// App State and Config
const app = {
    state: {
        user: null,
        selectedCategory: null,
        profileData: null,
        selectedSchemeId: null,
        currentLang: 'en'
    },
    history: ['login-screen'],
    
    // Translations Dictionary
    translations: {
        en: {
            title: "Yojna 360", subtitle: "Government Scheme Portal", usernameLabel: "User Name", usernamePlaceholder: "Enter your full name", phoneLabel: "Phone Number", phonePlaceholder: "Enter 10-digit number", continueBtn: "Continue", or: "OR", googleLogin: "Login via Google/Gmail", selectCategory: "Select a Category", scholarship: "Scholarship", farmer: "Farmer Schemes", women: "Women Schemes", startup: "Start-up Schemes", employment: "Employment Schemes", profileTitle: "Profile", fillDetails: "Fill Your Details", ageLabel: "Age", 
            stateLabel: "State", selectState: "Select State", 
            stateAP: "Andhra Pradesh", stateAR: "Arunachal Pradesh", stateAS: "Assam", stateBR: "Bihar", stateCT: "Chhattisgarh", stateGA: "Goa", stateGJ: "Gujarat", stateHR: "Haryana", stateHP: "Himachal Pradesh", stateJH: "Jharkhand", stateKA: "Karnataka", stateKL: "Kerala", stateMP: "Madhya Pradesh", stateMH: "Maharashtra", stateMN: "Manipur", stateML: "Meghalaya", stateMZ: "Mizoram", stateNL: "Nagaland", stateOR: "Odisha", statePB: "Punjab", stateRJ: "Rajasthan", stateSK: "Sikkim", stateTN: "Tamil Nadu", stateTG: "Telangana", stateTR: "Tripura", stateUP: "Uttar Pradesh", stateUT: "Uttarakhand", stateWB: "West Bengal",
            genderLabel: "Gender", selectGender: "Select Gender", male: "Male", female: "Female", other: "Other", casteLabel: "Category (Caste)", selectCaste: "Select Category", gen: "General", obc: "OBC", sc: "SC", st: "ST", showSchemesBtn: "Show Schemes", availableSchemes: "Available Schemes", noSchemes: "No schemes found for this category.", schemeDetails: "Scheme Details", reqDocs: "Required Documents", offLinks: "Official Links"
        },
        hi: {
            title: "योजना 360", subtitle: "सरकारी योजना पोर्टल", usernameLabel: "उपयोगकर्ता का नाम", usernamePlaceholder: "अपना पूरा नाम दर्ज करें", phoneLabel: "फ़ोन नंबर", phonePlaceholder: "10 अंकों का नंबर दर्ज करें", continueBtn: "जारी रखें", or: "या", googleLogin: "Google/Gmail से लॉगिन करें", selectCategory: "श्रेणी चुनें", scholarship: "छात्रवृत्ति", farmer: "किसान योजनाएं", women: "महिला योजनाएं", startup: "स्टार्टअप योजनाएं", employment: "रोजगार योजनाएं", profileTitle: "प्रोफ़ाइल", fillDetails: "अपना विवरण भरें", ageLabel: "आयु", 
            stateLabel: "राज्य", selectState: "राज्य चुनें", 
            stateAP: "आंध्र प्रदेश", stateAR: "अरुणाचल प्रदेश", stateAS: "असम", stateBR: "बिहार", stateCT: "छत्तीसगढ़", stateGA: "गोवा", stateGJ: "गुजरात", stateHR: "हरियाणा", stateHP: "हिमाचल प्रदेश", stateJH: "झारखंड", stateKA: "कर्नाटक", stateKL: "केरल", stateMP: "मध्य प्रदेश", stateMH: "महाराष्ट्र", stateMN: "मणिपुर", stateML: "मेघालय", stateMZ: "मिजोरम", stateNL: "नागालैंड", stateOR: "ओडिशा", statePB: "पंजाब", stateRJ: "राजस्थान", stateSK: "सिक्किम", stateTN: "तमिलनाडु", stateTG: "तेलंगाना", stateTR: "त्रिपुरा", stateUP: "उत्तर प्रदेश", stateUT: "उत्तराखंड", stateWB: "पश्चिम बंगाल",
            genderLabel: "लिंग", selectGender: "लिंग चुनें", male: "पुरुष", female: "महिला", other: "अन्य", casteLabel: "श्रेणी (जाति)", selectCaste: "श्रेणी चुनें", gen: "सामान्य", obc: "ओबीसी", sc: "एससी", st: "एसटी", showSchemesBtn: "योजनाएं दिखाएं", availableSchemes: "उपलब्ध योजनाएं", noSchemes: "इस श्रेणी के लिए कोई योजना नहीं मिली।", schemeDetails: "योजना का विवरण", reqDocs: "आवश्यक दस्तावेज़", offLinks: "आधिकारिक लिंक"
        },
        bn: {
            title: "যোজনা ৩৬০", subtitle: "সরকারি স্কিম পোর্টাল", usernameLabel: "ব্যবহারকারীর নাম", usernamePlaceholder: "আপনার পুরো নাম লিখুন", phoneLabel: "ফোন নম্বর", phonePlaceholder: "১০ অঙ্কের নম্বর লিখুন", continueBtn: "চালিয়ে যান", or: "অথবা", googleLogin: "Google/Gmail দিয়ে লগইন করুন", selectCategory: "একটি বিভাগ নির্বাচন করুন", scholarship: "বৃত্তি", farmer: "কৃষক স্কিম", women: "মহিলা স্কিম", startup: "স্টার্ট-আপ স্কিম", employment: "কর্মসংস্থান স্কিম", profileTitle: "প্রোফাইল", fillDetails: "আপনার বিবরণ পূরণ করুন", ageLabel: "বয়স", 
            stateLabel: "রাজ্য", selectState: "রাজ্য নির্বাচন করুন", 
            stateAP: "অন্ধ্রপ্রদেশ", stateAR: "অরুণাচল প্রদেশ", stateAS: "আসাম", stateBR: "বিহার", stateCT: "ছত্তিশগড়", stateGA: "গোয়া", stateGJ: "গুজরাট", stateHR: "হরিয়ানা", stateHP: "হিমাচল প্রদেশ", stateJH: "ঝাড়খণ্ড", stateKA: "কর্ণাটক", stateKL: "কেরালা", stateMP: "মধ্যপ্রদেশ", stateMH: "মহারাষ্ট্র", stateMN: "মণিপুর", stateML: "মেঘালয়", stateMZ: "মিজোরাম", stateNL: "নাগাল্যান্ড", stateOR: "ওড়িশা", statePB: "পাঞ্জাব", stateRJ: "রাজস্থান", stateSK: "সিকিম", stateTN: "তামিলনাড়ু", stateTG: "তেলেঙ্গানা", stateTR: "ত্রিপুরা", stateUP: "উত্তরপ্রদেশ", stateUT: "উত্তরাখণ্ড", stateWB: "পশ্চিমবঙ্গ",
            genderLabel: "লিঙ্গ", selectGender: "লিঙ্গ নির্বাচন করুন", male: "পুরুষ", female: "মহিলা", other: "অন্যান্য", casteLabel: "বিভাগ (জাতি)", selectCaste: "বিভাগ নির্বাচন করুন", gen: "সাধারণ", obc: "ওবিসি", sc: "এসসি", st: "এসটি", showSchemesBtn: "স্কিম দেখান", availableSchemes: "উপলব্ধ স্কিম", noSchemes: "এই বিভাগের জন্য কোন স্কিম পাওয়া যায়নি।", schemeDetails: "স্কিমের বিবরণ", reqDocs: "প্রয়োজনীয় নথিপত্র", offLinks: "অফিসিয়াল লিঙ্ক"
        },
        te: {
            title: "యోజ్నా 360", subtitle: "ప్రభుత్వ పథకాల పోర్టల్", usernameLabel: "వినియోగదారు పేరు", usernamePlaceholder: "పూర్తి పేరు నమోదు చేయండి", phoneLabel: "ఫోన్ నంబర్", phonePlaceholder: "10 అంకెల నంబర్ నమోదు చేయండి", continueBtn: "కొనసాగించండి", or: "లేదా", googleLogin: "Google/Gmail ద్వారా లాగిన్", selectCategory: "వర్గాన్ని ఎంచుకోండి", scholarship: "ఉపకార వేతనం", farmer: "రైతు పథకాలు", women: "మహిళా పథకాలు", startup: "స్టార్టప్ పథకాలు", employment: "ఉపాధి పథకాలు", profileTitle: "ప్రొఫైల్", fillDetails: "వివరాలు పూరించండి", ageLabel: "వయస్సు", 
            stateLabel: "రాష్ట్రం", selectState: "రాష్ట్రాన్ని ఎంచుకోండి", 
            stateAP: "ఆంధ్రప్రదేశ్", stateAR: "అరుణాచల్ ప్రదేశ్", stateAS: "అస్సాం", stateBR: "బీహార్", stateCT: "ఛత్తీస్‌గఢ్", stateGA: "గోవా", stateGJ: "గుజరాత్", stateHR: "హర్యానా", stateHP: "హిమాచల్ ప్రదేశ్", stateJH: "జార్ఖండ్", stateKA: "కర్ణాటక", stateKL: "కేరళ", stateMP: "మధ్యప్రదేశ్", stateMH: "మహారాష్ట్ర", stateMN: "మణిపూర్", stateML: "మేఘాలయ", stateMZ: "మిజోరం", stateNL: "నాగాలాండ్", stateOR: "ఒడిషా", statePB: "పంజాబ్", stateRJ: "రాజస్థాన్", stateSK: "సిక్కిం", stateTN: "తమిళనాడు", stateTG: "తెలంగాణ", stateTR: "త్రిపుర", stateUP: "ఉత్తరప్రదేశ్", stateUT: "ఉత్తరాఖండ్", stateWB: "పశ్చిమ బెంగాల్",
            genderLabel: "లింగం", selectGender: "లింగం ఎంచుకోండి", male: "పురుషుడు", female: "స్త్రీ", other: "ఇతరులు", casteLabel: "వర్గం (కులం)", selectCaste: "వర్గాన్ని ఎంచుకోండి", gen: "జనరల్", obc: "ఓబీసీ", sc: "ఎస్సీ", st: "ఎస్టీ", showSchemesBtn: "పథకాలు చూపించు", availableSchemes: "అందుబాటులో ఉన్న పథకాలు", noSchemes: "ఈ వర్గానికి పథకాలు లేవు.", schemeDetails: "పథకం వివరాలు", reqDocs: "అవసరమైన పత్రాలు", offLinks: "అధికారిక లింక్‌లు"
        },
        mr: {
            title: "योजना 360", subtitle: "सरकारी योजना पोर्टल", usernameLabel: "वापरकर्त्याचे नाव", usernamePlaceholder: "तुमचे पूर्ण नाव टाका", phoneLabel: "फोन नंबर", phonePlaceholder: "10 अंकी नंबर टाका", continueBtn: "पुढे जा", or: "किंवा", googleLogin: "Google/Gmail द्वारे लॉगिन", selectCategory: "श्रेणी निवडा", scholarship: "शिष्यवृत्ती", farmer: "शेतकरी योजना", women: "महिला योजना", startup: "स्टार्टअप योजना", employment: "रोजगार योजना", profileTitle: "प्रोफाइल", fillDetails: "तुमचा तपशील भरा", ageLabel: "वय", 
            stateLabel: "राज्य", selectState: "राज्य निवडा", 
            stateAP: "आंध्र प्रदेश", stateAR: "अरुणाचल प्रदेश", stateAS: "आसाम", stateBR: "बिहार", stateCT: "छत्तीसगड", stateGA: "गोवा", stateGJ: "गुजरात", stateHR: "हरियाणा", stateHP: "हिमाचल प्रदेश", stateJH: "झारखंड", stateKA: "कर्नाटक", stateKL: "केरळ", stateMP: "मध्य प्रदेश", stateMH: "महाराष्ट्र", stateMN: "मणिपूर", stateML: "मेघालय", stateMZ: "मिझोरम", stateNL: "नागालँड", stateOR: "ओडिशा", statePB: "पंजाब", stateRJ: "राजस्थान", stateSK: "सिक्कीम", stateTN: "तमिळनाडू", stateTG: "तेलंगणा", stateTR: "त्रिपुरा", stateUP: "उत्तर प्रदेश", stateUT: "उत्तराखंड", stateWB: "पश्चिम बंगाल",
            genderLabel: "लिंग", selectGender: "लिंग निवडा", male: "पुरुष", female: "स्त्री", other: "इतर", casteLabel: "प्रवर्ग (जात)", selectCaste: "प्रवर्ग निवडा", gen: "सामान्य", obc: "ओबीसी", sc: "एससी", st: "एसटी", showSchemesBtn: "योजना पहा", availableSchemes: "उपलब्ध योजना", noSchemes: "या श्रेणीसाठी कोणतीही योजना आढळली नाही.", schemeDetails: "योजनेचा तपशील", reqDocs: "आवश्यक कागदपत्रे", offLinks: "अधिकृत लिंक्स"
        },
        ta: {
            title: "யோஜ்னா 360", subtitle: "அரசு வேலைத்திட்ட போர்ட்டல்", usernameLabel: "பயனர் பெயர்", usernamePlaceholder: "உங்கள் முழு பெயரை உள்ளிடவும்", phoneLabel: "தொலைபேசி எண்", phonePlaceholder: "10 இலக்க எண்ணை உள்ளிடவும்", continueBtn: "தொடரவும்", or: "அல்லது", googleLogin: "Google/Gmail வழியாக உள்நுழையவும்", selectCategory: "ஒரு வகையைத் தேர்ந்தெடுக்கவும்", scholarship: "உதவித்தொகை", farmer: "விவசாயி திட்டங்கள்", women: "பெண்கள் திட்டங்கள்", startup: "தொடக்க திட்டங்கள்", employment: "வேலைவாய்ப்பு திட்டங்கள்", profileTitle: "சுயவிவரம்", fillDetails: "உங்கள் விவரங்களை நிரப்பவும்", ageLabel: "வயது", 
            stateLabel: "மாநிலம்", selectState: "மாநிலத்தைத் தேர்வுசெய்க", 
            stateAP: "ஆந்திரப் பிரதேசம்", stateAR: "அருணாச்சல பிரதேசம்", stateAS: "அசாம்", stateBR: "பீகார்", stateCT: "சத்தீஸ்கர்", stateGA: "கோவா", stateGJ: "குஜராத்", stateHR: "ஹரியானா", stateHP: "இமாச்சல பிரதேசம்", stateJH: "ஜார்க்கண்ட்", stateKA: "கர்நாடகா", stateKL: "கேரளா", stateMP: "மத்திய பிரதேசம்", stateMH: "மகாராஷ்டிரா", stateMN: "மணிப்பூர்", stateML: "மேகாலயா", stateMZ: "மிசோரம்", stateNL: "நாகாலாந்து", stateOR: "ஒடிசா", statePB: "பஞ்சாப்", stateRJ: "ராஜஸ்தான்", stateSK: "சிக்கிம்", stateTN: "தமிழ்நாடு", stateTG: "தெலுங்கானா", stateTR: "திரிபுரா", stateUP: "உத்தரபிரதேசம்", stateUT: "உத்தரகண்ட்", stateWB: "மேற்கு வங்காளம்",
            genderLabel: "பாலினம்", selectGender: "பாலினத்தைத் தேர்வுசெய்க", male: "ஆண்", female: "பெண்", other: "மற்றவை", casteLabel: "பிரிவு (சாதி)", selectCaste: "பிரிவைத் தேர்வுசெய்க", gen: "பொது", obc: "ஓபிசி", sc: "எஸ்சி", st: "எஸ்டி", showSchemesBtn: "திட்டங்களைக் காட்டு", availableSchemes: "கிடைக்கும் திட்டங்கள்", noSchemes: "இந்த வகைக்கு எந்த திட்டங்களும் கிடைக்கவில்லை.", schemeDetails: "திட்ட விவரங்கள்", reqDocs: "தேவையான ஆவணங்கள்", offLinks: "அதிகாரபூர்வ இணைப்புகள்"
        },
        ur: {
            title: "یوجنا 360", subtitle: "سرکاری اسکیم پورٹل", usernameLabel: "صارف کا نام", usernamePlaceholder: "اپنا پورا نام درج کریں", phoneLabel: "فون نمبر", phonePlaceholder: "10 ہندسوں کا نمبر درج کریں", continueBtn: "جاری رکھیں", or: "یا", googleLogin: "Google/Gmail سے لاگ ان کریں", selectCategory: "زمرہ منتخب کریں", scholarship: "اسکالرشپ", farmer: "کسان اسکیمیں", women: "خواتین کی اسکیمیں", startup: "اسٹارٹ اپ اسکیمیں", employment: "روزگار کی اسکیمیں", profileTitle: "پروفائل", fillDetails: "اپنی تفصیلات بھریں", ageLabel: "عمر", 
            stateLabel: "ریاست", selectState: "ریاست منتخب کریں", 
            stateAP: "آندھرا پردیش", stateAR: "اروناچل پردیش", stateAS: "آسام", stateBR: "بہار", stateCT: "چھتیس گڑھ", stateGA: "گوا", stateGJ: "گجرات", stateHR: "ہریانہ", stateHP: "ہماچل پردیش", stateJH: "جھارکھنڈ", stateKA: "کرناٹک", stateKL: "کیرالہ", stateMP: "مدھیہ پردیش", stateMH: "مہاراشٹر", stateMN: "منی پور", stateML: "میگھالیہ", stateMZ: "میزورم", stateNL: "ناگالینڈ", stateOR: "اڈیشہ", statePB: "پنجاب", stateRJ: "راجستھان", stateSK: "سکم", stateTN: "تمل ناڈو", stateTG: "تلنگانہ", stateTR: "ترپورہ", stateUP: "اتر پردیش", stateUT: "اتراکھنڈ", stateWB: "مغربی بنگال",
            genderLabel: "صنف", selectGender: "صنف منتخب کریں", male: "مرد", female: "عورت", other: "دیگر", casteLabel: "زمرہ (ذات)", selectCaste: "زمرہ منتخب کریں", gen: "جنرل", obc: "او بی سی", sc: "ایس سی", st: "ایس ٹی", showSchemesBtn: "اسکیمیں دکھائیں", availableSchemes: "دستیاب اسکیمیں", noSchemes: "اس زمرے کے لیے کوئی اسکیم نہیں ملی۔", schemeDetails: "اسکیم کی تفصیلات", reqDocs: "مطلوبہ دستاویزات", offLinks: "سرکاری لنکس"
        },
        gu: {
            title: "યોજના 360", subtitle: "સરકારી યોજના પોર્ટલ", usernameLabel: "વપરાશકર્તા નામ", usernamePlaceholder: "તમારું પૂરું નામ દાખલ કરો", phoneLabel: "ફોન નંબર", phonePlaceholder: "10 અંકનો નંબર દાખલ કરો", continueBtn: "ચાલુ રાખો", or: "અથવા", googleLogin: "Google/Gmail દ્વારા લોગીન", selectCategory: "શ્રેણી પસંદ કરો", scholarship: "શિષ્યવૃત્તિ", farmer: "ખેડૂત યોજનાઓ", women: "મહિલા યોજનાઓ", startup: "સ્ટાર્ટઅપ યોજનાઓ", employment: "રોજગાર યોજનાઓ", profileTitle: "પ્રોફાઇલ", fillDetails: "તમારી વિગતો ભરો", ageLabel: "ઉંમર", 
            stateLabel: "રાજ્ય", selectState: "રાજ્ય પસંદ કરો", 
            stateAP: "આંધ્રપ્રદેશ", stateAR: "અરુણાચલ પ્રદેશ", stateAS: "આસામ", stateBR: "બિહાર", stateCT: "છત્તીસગઢ", stateGA: "ગોવા", stateGJ: "ગુજરાત", stateHR: "હરિયાણા", stateHP: "હિમાચલ પ્રદેશ", stateJH: "ઝારખંડ", stateKA: "કર્ણાટક", stateKL: "કેરળ", stateMP: "મધ્યપ્રદેશ", stateMH: "મહારાષ્ટ્ર", stateMN: "મણિપુર", stateML: "મેઘાલય", stateMZ: "મિઝોરમ", stateNL: "નાગાલેન્ડ", stateOR: "ઓડિશા", statePB: "પંજાબ", stateRJ: "રાજસ્થાન", stateSK: "સિક્કિમ", stateTN: "તમિલનાડુ", stateTG: "તેલંગણા", stateTR: "ત્રિપુરા", stateUP: "ઉત્તરપ્રદેશ", stateUT: "ઉત્તરાખંડ", stateWB: "પશ્ચિમ બંગાળ",
            genderLabel: "જાતિ", selectGender: "જાતિ પસંદ કરો", male: "પુરુષ", female: "સ્ત્રી", other: "અન્ય", casteLabel: "રોજગાર (જાતિ)", selectCaste: "શ્રેણી પસંદ કરો", gen: "સામાન્ય", obc: "ઓબીસી", sc: "એસસી", st: "એસટી", showSchemesBtn: "યોજનાઓ બતાવો", availableSchemes: "ઉપલબ્ધ યોજનાઓ", noSchemes: "આ શ્રેણી માટે કોઈ યોજનાઓ મળી નથી.", schemeDetails: "યોજના વિગત", reqDocs: "જરૂરી દસ્તાવેજો", offLinks: "સત્તાવાર લિંક્સ"
        },
        kn: {
            title: "ಯೋಜನಾ 360", subtitle: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಪೋರ್ಟಲ್", usernameLabel: "ಬಳಕೆದಾರರ ಹೆಸರು", usernamePlaceholder: "ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ", phoneLabel: "ಫೋನ್ ಸಂಖ್ಯೆ", phonePlaceholder: "10 ಅಂಕಿಗಳ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ", continueBtn: "ಮುಂದುವರಿಸಿ", or: "ಅಥವಾ", googleLogin: "Google/Gmail ಮೂಲಕ ಲಾಗಿನ್", selectCategory: "ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ", scholarship: "ವಿದ್ಯಾರ್ಥಿವೇತನ", farmer: "ರೈತ ಯೋಜನೆಗಳು", women: "ಮಹಿಳಾ ಯೋಜನೆಗಳು", startup: "ಸ್ಟಾರ್ಟ್‌ಅಪ್ ಯೋಜನೆಗಳು", employment: "ಉದ್ಯೋಗ ಯೋಜನೆಗಳು", profileTitle: "ಪ್ರೊಫೈಲ್", fillDetails: "ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ", ageLabel: "ವಯಸ್ಸು", 
            stateLabel: "ರಾಜ್ಯ", selectState: "ರಾಜ್ಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ", 
            stateAP: "ಆಂಧ್ರಪ್ರದೇಶ", stateAR: "ಅರುಣಾಚಲ ಪ್ರದೇಶ", stateAS: "ಅಸ್ಸಾಂ", stateBR: "ಬಿಹಾರ", stateCT: "ಛತ್ತೀಸ್‌ಗಢ", stateGA: "ಗೋವಾ", stateGJ: "ಗುಜರಾತ್", stateHR: "ಹರಿಯಾಣ", stateHP: "ಹಿಮಾಚಲ ಪ್ರದೇಶ", stateJH: "ಜಾರ್ಖಂಡ್", stateKA: "ಕರ್ನಾಟಕ", stateKL: "ಕೇರಳ", stateMP: "ಮಧ್ಯಪ್ರದೇಶ", stateMH: "ಮಹಾರಾಷ್ಟ್ರ", stateMN: "ಮಣಿಪುರ", stateML: "ಮೇಘಾಲಯ", stateMZ: "ಮಿಜೋರಾಂ", stateNL: "ನಾಗಾಲ್ಯಾಂಡ್", stateOR: "ಒಡಿಶಾ", statePB: "ಪಂಜಾಬ್", stateRJ: "ರಾಜಸ್ಥಾನ", stateSK: "ಸಿಕ್ಕಿಂ", stateTN: "ತಮಿಳುನಾಡು", stateTG: "ತೆಲಂಗಾಣ", stateTR: "ತ್ರಿಪುರಾ", stateUP: "ಉತ್ತರಪ್ರದೇಶ", stateUT: "ಉತ್ತರಾಖಂಡ", stateWB: "ಪಶ್ಚಿಮ ಬಂಗಾಳ",
            genderLabel: "ಲಿಂಗ", selectGender: "ಲಿಂಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ", male: "ಪುರುಷ", female: "ಮಹಿಳೆ", other: "ಇತರ", casteLabel: "ವರ್ಗ (ಜಾತಿ)", selectCaste: "ವರ್ಗ ಆಯ್ಕೆಮಾಡಿ", gen: "ಸಾಮಾನ್ಯ", obc: "ಒಬಿಸಿ", sc: "ಎಸ್‌ಸಿ", st: "ಎಸ್‌ಟಿ", showSchemesBtn: "ಯೋಜನೆಗಳನ್ನು ತೋರಿಸಿ", availableSchemes: "ಲಭ್ಯವಿರುವ ಯೋಜನೆಗಳು", noSchemes: "ಈ ವರ್ಗಕ್ಕೆ ಯಾವುದೇ ಯೋಜನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ.", schemeDetails: "ಯೋಜನೆಯ ವಿವರಗಳು", reqDocs: "ಅಗತ್ಯವಾದ ದಾಖಲೆಗಳು", offLinks: "ಅಧಿಕೃತ ಲಿಂಕ್‌ಗಳು"
        },
        or: {
            title: "ଯୋଜନା 360", subtitle: "ସରକାରୀ ଯୋଜନା ପୋର୍ଟାଲ୍", usernameLabel: "ବ୍ୟବହାରକାରୀ ନାମ", usernamePlaceholder: "ଆପଣଙ୍କର ପୂରା ନାମ ପ୍ରବେଶ କରନ୍ତୁ", phoneLabel: "ଫୋନ୍ ନମ୍ବର", phonePlaceholder: "10 ଅଙ୍କ ବିଶିଷ୍ଟ ନମ୍ବର ପ୍ରବେଶ କରନ୍ତୁ", continueBtn: "ଜାରି ରଖନ୍ତୁ", or: "କିମ୍ବା", googleLogin: "Google/Gmail ଦ୍ୱାରା ଲଗଇନ୍ କରନ୍ତୁ", selectCategory: "ଗୋଟିଏ ବର୍ଗ ବାଛନ୍ତୁ", scholarship: "ବୃତ୍ତି", farmer: "କୃଷକ ଯୋଜନା", women: "ମହିଳା ଯୋଜନା", startup: "ଷ୍ଟାର୍ଟଅପ୍ ଯୋଜନା", employment: "ନିଯୁକ୍ତି ଯୋଜନା", profileTitle: "ପ୍ରୋଫାଇଲ୍", fillDetails: "ଆପଣଙ୍କର ବିବରଣୀ ପୂରଣ କରନ୍ତୁ", ageLabel: "ବୟସ", 
            stateLabel: "ରାଜ୍ୟ", selectState: "ରାଜ୍ୟ ବାଛନ୍ତୁ", 
            stateAP: "ଆନ୍ଧ୍ରପ୍ରଦେଶ", stateAR: "ଅରୁଣାଚଳ ପ୍ରଦେଶ", stateAS: "ଆସାମ", stateBR: "ବିହାର", stateCT: "ଛତିଶଗଡ", stateGA: "ଗୋଆ", stateGJ: "ଗୁଜୁରାଟ", stateHR: "ହରିୟାଣା", stateHP: "ହିମାଚଳ ପ୍ରଦେଶ", stateJH: "ଝାଡଖଣ୍ଡ", stateKA: "କର୍ଣ୍ଣାଟକ", stateKL: "କେରଳ", stateMP: "ମଧ୍ୟପ୍ରଦେଶ", stateMH: "ମହାରାଷ୍ଟ୍ର", stateMN: "ମଣିପୁର", stateML: "ମେଘାଳୟ", stateMZ: "ମିଜୋରାମ", stateNL: "ନାଗାଲାଣ୍ଡ", stateOR: "ଓଡିଶା", statePB: "ପଞ୍ଜାବ", stateRJ: "ରାଜସ୍ଥାନ", stateSK: "ସିକ୍କିମ୍", stateTN: "ତାମିଲନାଡୁ", stateTG: "ତେଲେଙ୍ଗାନା", stateTR: "ତ୍ରିପୁରା", stateUP: "ଉତ୍ତରପ୍ରଦେଶ", stateUT: "ଉତ୍ତରାଖଣ୍ଡ", stateWB: "ପଶ୍ଚିମବଙ୍ଗ",
            genderLabel: "ଲିଙ୍ଗ", selectGender: "ଲିଙ୍ଗ ବାଛନ୍ତୁ", male: "ପୁରୁଷ", female: "ମହିଳା", other: "ଅନ୍ୟାନ୍ୟ", casteLabel: "ବର୍ଗ (ଜାତି)", selectCaste: "ବର୍ଗ ବାଛନ୍ତୁ", gen: "ସାଧାରଣ", obc: "ଓବିସି", sc: "ଏସସି", st: "ଏସଟି", showSchemesBtn: "ଯୋଜନା ଦେଖନ୍ତୁ", availableSchemes: "ଉପଲବ୍ଧ ଯୋଜନାଗୁଡିକ", noSchemes: "ଏହି ବର୍ଗ ପାଇଁ କୌଣସି ଯୋଜନା ମିଳିଲା ନାହିଁ।", schemeDetails: "ଯୋଜନା ବିବରଣୀ", reqDocs: "ଆବଶ୍ୟକ ଦସ୍ତାବେଜଗୁଡିକ", offLinks: "ସରକାରୀ ଲିଙ୍କଗୁଡିକ"
        },
        ml: {
            title: "യോജന 360", subtitle: "സർക്കാർ സ്കീം പോർട്ടൽ", usernameLabel: "ഉപയോക്തൃനാമം", usernamePlaceholder: "നിങ്ങളുടെ പൂർണ്ണമായ പേര് നൽകുക", phoneLabel: "ഫോൺ നമ്പർ", phonePlaceholder: "10 അക്ക നമ്പർ നൽകുക", continueBtn: "തുടരുക", or: "അല്ലെങ്കിൽ", googleLogin: "Google/Gmail വഴി ലോഗിൻ ചെയ്യുക", selectCategory: "ഒരു വിഭാഗം തിരഞ്ഞെടുക്കുക", scholarship: "സ്കോളർഷിപ്പ്", farmer: "കർഷക പദ്ധതികൾ", women: "വനിതാ പദ്ധതികൾ", startup: "സ്റ്റാർട്ടപ്പ് പദ്ധതികൾ", employment: "തൊഴിൽ പദ്ധതികൾ", profileTitle: "പ്രൊഫൈൽ", fillDetails: "നിങ്ങളുടെ വിവരങ്ങൾ പൂരിപ്പിക്കുക", ageLabel: "പ്രായം", 
            stateLabel: "സംസ്ഥാനം", selectState: "സംസ്ഥാനം തിരഞ്ഞെടുക്കുക", 
            stateAP: "ആന്ധ്രാപ്രദേശ്", stateAR: "അരുണാചൽ പ്രദേശ്", stateAS: "അസം", stateBR: "ബീഹാർ", stateCT: "ഛത്തീസ്ഗഡ്", stateGA: "ഗോവ", stateGJ: "ഗുജറാത്ത്", stateHR: "ഹരിയാന", stateHP: "ഹിമാചൽ പ്രദേശ്", stateJH: "ജാർഖണ്ഡ്", stateKA: "കർണാടക", stateKL: "കേരളം", stateMP: "മധ്യപ്രദേശ്", stateMH: "മഹാരാഷ്ട്ര", stateMN: "മണിപ്പൂർ", stateML: "മേഘാലയ", stateMZ: "മിസോറാം", stateNL: "നാഗാലാൻഡ്", stateOR: "ഒഡീഷ", statePB: "പഞ്ചാബ്", stateRJ: "രാജസ്ഥാൻ", stateSK: "സിക്കിം", stateTN: "തമിഴ്നാട്", stateTG: "തെലങ്കാന", stateTR: "ത്രിപുര", stateUP: "ഉത്തർപ്രദേശ്", stateUT: "ഉത്തരാഖണ്ഡ്", stateWB: "പശ്ചിമ ബംഗാൾ",
            genderLabel: "ലിംഗഭേദം", selectGender: "ലിംഗഭേദം തിരഞ്ഞെടുക്കുക", male: "പുരുഷൻ", female: "സ്ത്രീ", other: "മറ്റുള്ളവ", casteLabel: "വിഭാഗം (ജാതി)", selectCaste: "വിഭാഗം തിരഞ്ഞെടുക്കുക", gen: "പൊതുവായത്", obc: "ഒബിസി", sc: "എസ്‌സി", st: "എസ്ടി", showSchemesBtn: "സ്കീമുകൾ കാണിക്കുക", availableSchemes: "ലഭ്യമായ സ്കീമുകൾ", noSchemes: "ഈ വിഭാഗത്തിനായി സ്കീമുകളൊന്നും കണ്ടെത്തിയില്ല.", schemeDetails: "സ്കീം വിശദാംശങ്ങൾ", reqDocs: "ആവശ്യമായ രേഖകൾ", offLinks: "ഔദ്യോഗിക ലിങ്കുകൾ"
        }
    },
    
    // Dummy Database for Schemes (Translations handled visually, core logic uses English keys)
    schemesDB: {
        "Scholarship": [
            { id: 's1', title: 'Medhavi Yojna', desc: 'Financial assistance for meritorious students.', docs: ['Aadhar Card', '12th Marksheet', 'Income Certificate'], links: ['Apply on MP Task', 'Guidelines', 'Eligibility'] },
            { id: 's2', title: 'MPTAAS Scheme', desc: 'Post matric scholarship for ST/SC/OBC.', docs: ['Caste Certificate', 'Aadhar Card', 'Samagra ID'], links: ['Official Portal', 'Track Status'] },
            { id: 's3', title: '10th Scholarship', desc: 'Support for high school students.', docs: ['10th Marksheet', 'Bank Passbook', 'Income Certificate'], links: ['Apply Online'] },
            { id: 's4', title: 'Educational Loan', desc: 'Low interest loans for higher education.', docs: ['College Admission Letter', 'Aadhar Card', 'Pan Card'], links: ['Bank Portals', 'Subsidy Details'] }
        ],
        "Farmer Schemes": [
            { id: 'f1', title: 'PM Kisan Samman Nidhi', desc: 'Income support to farmer families.', docs: ['Land Records', 'Aadhar Card', 'Bank Details'], links: ['PM Kisan Portal', 'Beneficiary Status'] },
            { id: 'f2', title: 'Kisan Credit Card', desc: 'Credit support for agricultural needs.', docs: ['Land Records', 'ID Proof'], links: ['Bank Application', 'Details'] }
        ],
        "Women Schemes": [
            { id: 'w1', title: 'Ladli Laxmi Yojna', desc: 'Empowering the girl child.', docs: ['Birth Certificate', 'Samagra ID', 'Parents Aadhar'], links: ['Official Website', 'Form PDF'] },
            { id: 'w2', title: 'Ujjwala Yojana', desc: 'LPG connections to women of BPL families.', docs: ['BPL Ration Card', 'Aadhar Card'], links: ['Apply Here'] }
        ],
        "Start-up Schemes": [
            { id: 'st1', title: 'Startup India Seed Fund', desc: 'Financial assistance to startups.', docs: ['DPIIT Recognition', 'Project Report'], links: ['Startup India Portal'] }
        ],
        "Employment Schemes": [
            { id: 'e1', title: 'MGNREGA', desc: '100 days wage employment guarantee.', docs: ['Job Card', 'Aadhar Card', 'Bank Passbook'], links: ['MGNREGA Portal', 'Gram Panchayat Details'] }
        ]
    },

    // Navigation and Logic
    nav: {
        to(screenId) {
            const currentId = app.history[app.history.length - 1];
            if (currentId) {
                document.getElementById(currentId).classList.remove('active');
                document.getElementById(currentId).classList.add('hidden');
            }
            document.getElementById(screenId).classList.remove('hidden');
            document.getElementById(screenId).classList.add('active');
            
            app.history.push(screenId);
        },
        back() {
            if (app.history.length > 1) {
                const currentId = app.history.pop();
                document.getElementById(currentId).classList.remove('active');
                document.getElementById(currentId).classList.add('hidden');
                
                const previousId = app.history[app.history.length - 1];
                document.getElementById(previousId).classList.remove('hidden');
                document.getElementById(previousId).classList.add('active');
            }
        }
    },

    init() {
        this.bindEvents();
        this.setLanguage(this.state.currentLang); // Initialize language
    },

    // Translation logic
    setLanguage(langCode) {
        this.state.currentLang = langCode;
        const dict = this.translations[langCode] || this.translations['en'];
        
        // Translate innerText
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) {
                el.innerText = dict[key];
            }
        });

        // Translate placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (dict[key]) {
                el.setAttribute('placeholder', dict[key]);
            }
        });

        // Re-render schemes if on discovery screen
        if (this.history[this.history.length-1] === 'discovery-screen') {
            this.renderSchemes();
        }
    },

    bindEvents() {
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const name = document.getElementById('username').value;
                const phone = document.getElementById('phone').value;
                app.state.user = { name, phone };
                app.nav.to('dashboard-screen');
            });
        }

        const googleLoginBtn = document.getElementById('google-login-btn');
        if (googleLoginBtn) {
            googleLoginBtn.addEventListener('click', () => {
                // Bypass form validation for dummy Google login
                app.state.user = { name: "Google User", phone: "XXXXXXXXXX" };
                alert("Google Login successful!");
                app.nav.to('dashboard-screen');
            });
        }

        document.querySelectorAll('.category-card').forEach(card => {
            card.addEventListener('click', () => {
                const category = card.getAttribute('data-category');
                app.state.selectedCategory = category;
                
                // Update profile title mapping
                const catTitleElem = document.getElementById('profile-category-title');
                if (catTitleElem) {
                    let mapKey = 'scholarship';
                    if (category === 'Farmer Schemes') mapKey = 'farmer';
                    if (category === 'Women Schemes') mapKey = 'women';
                    if (category === 'Start-up Schemes') mapKey = 'startup';
                    if (category === 'Employment Schemes') mapKey = 'employment';
                    
                    const dict = app.translations[app.state.currentLang];
                    catTitleElem.innerText = `${dict[mapKey] || category} - ${dict['profileTitle'] || 'Profile'}`;
                }
                app.nav.to('profile-screen');
            });
        });

        const profileForm = document.getElementById('profile-form');
        if (profileForm) {
            profileForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const age = document.getElementById('age').value;
                const state = document.getElementById('state').value;
                const gender = document.getElementById('gender').value;
                const caste = document.getElementById('caste').value;
                
                app.state.profileData = { age, state, gender, caste };
                
                app.renderSchemes();
                app.nav.to('discovery-screen');
            });
        }
    },

    renderSchemes() {
        const cat = app.state.selectedCategory;
        const schemes = app.schemesDB[cat] || [];
        const container = document.getElementById('schemes-list');
        const dict = app.translations[app.state.currentLang];
        
        container.innerHTML = ''; 

        if (schemes.length === 0) {
            container.innerHTML = `<p style="text-align: center; color: var(--text-muted); padding: 2rem;">${dict['noSchemes']}</p>`;
            return;
        }

        schemes.forEach(scheme => {
            const el = document.createElement('div');
            el.className = 'scheme-item';
            el.innerHTML = `
                <div>
                    <h3>${scheme.title}</h3>
                    <p style="color: var(--text-muted); font-size: 16px;">${scheme.desc}</p>
                </div>
                <div class="arrow">→</div>
            `;
            el.addEventListener('click', () => app.openDetail(scheme));
            container.appendChild(el);
        });
    },

    openDetail(scheme) {
        app.state.selectedSchemeId = scheme.id;
        const container = document.getElementById('scheme-details');
        const dict = app.translations[app.state.currentLang];
        
        let docsHtml = scheme.docs.map(d => `<li>${d}</li>`).join('');
        let linksHtml = scheme.links.map(l => `<a href="#" class="btn-link" onclick="event.preventDefault(); alert('Redirecting to official portal...')">${l}</a>`).join('');

        container.innerHTML = `
            <h2>${scheme.title}</h2>
            <p style="font-size: 1.2rem; color: var(--text-muted); margin-bottom: 2rem;">${scheme.desc}</p>
            
            <h3 data-i18n="reqDocs">${dict['reqDocs']}</h3>
            <ul class="doc-list">
                ${docsHtml}
            </ul>

            <h3 data-i18n="offLinks">${dict['offLinks']}</h3>
            <div class="links-container">
                ${linksHtml}
            </div>
        `;
        
        app.nav.to('detail-screen');
    }
};

document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
