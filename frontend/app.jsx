const { useEffect, useRef, useState } = React;

const OWNER_PATH = "/owner/f1109c74b0b8118053f2023618878187";

const LANGUAGES = [
  ["en", "English"],
  ["hi", "हिन्दी"],
  ["bn", "বাংলা"],
  ["ta", "தமிழ்"],
  ["te", "తెలుగు"],
  ["mr", "मराठी"],
  ["gu", "ગુજરાતી"],
  ["kn", "ಕನ್ನಡ"],
  ["ml", "മലയാളം"],
  ["pa", "ਪੰਜਾਬੀ"],
  ["ur", "اردو"],
];

const i18n = {
  en: {
    brand: "Retail Nova AI",
    heroTitle: "Shop smarter inside every store.",
    heroText: "A mobile-first AI retail assistant for product discovery, shelf intelligence, crowd prediction, and multilingual customer help.",
    login: "Login",
    signup: "Signup",
    customerLogin: "Customer Login",
    customerSignup: "Customer Signup",
    internalLogin: "Internal Login",
    email: "Email",
    name: "Name",
    password: "Password",
    sendOtp: "Send OTP",
    verifyOtp: "Verify OTP",
    otp: "OTP",
    demoOtp: "Demo OTP",
    createAccount: "Create account",
    passwordStrength: "Password strength",
    show: "Show",
    hide: "Hide",
    explore: "Explore Store",
    dashboard: "Dashboard",
    navigate: "Navigate",
    shelves: "Shelves",
    crowd: "Crowd",
    assistant: "Assistant",
    products: "Products",
    security: "Security",
    feedback: "Feedback",
    feedbacks: "Feedbacks",
    tasks: "Tasks",
    assignTask: "Assign Task",
    taskTitle: "Task title",
    taskDescription: "Task description",
    assignTo: "Assign to staff",
    footerText: "Built for supermarkets, malls, hypermarkets, and large retail chains.",
    productSearch: "Product search",
    findRoute: "Find route",
    scanShelf: "AI shelf scanner",
    addProduct: "Add product",
    saveProduct: "Save product",
    logout: "Logout",
    staffConsole: "Staff Console",
    managerConsole: "Manager Console",
    ownerConsole: "Owner Console",
    staffPage: "Staff Operations Console",
    managerPage: "Manager Marketplace Control",
    ownerPage: "Owner Executive Command",
    customerPage: "Customer Shopping Assistant",
    submitFeedback: "Submit feedback",
    typewriter: "Find products faster. Avoid queues. Never miss a shelf gap.",
  },
  hi: {
    brand: "रिटेल नोवा एआई",
    heroTitle: "हर स्टोर में स्मार्ट शॉपिंग।",
    heroText: "उत्पाद खोज, शेल्फ इंटेलिजेंस, भीड़ पूर्वानुमान और बहुभाषी सहायता के लिए मोबाइल एआई प्लेटफॉर्म।",
    login: "लॉगिन",
    signup: "साइनअप",
    customerLogin: "ग्राहक लॉगिन",
    customerSignup: "ग्राहक साइनअप",
    internalLogin: "आंतरिक लॉगिन",
    email: "ईमेल",
    name: "नाम",
    password: "पासवर्ड",
    sendOtp: "ओटीपी भेजें",
    verifyOtp: "ओटीपी सत्यापित करें",
    otp: "ओटीपी",
    demoOtp: "डेमो ओटीपी",
    createAccount: "खाता बनाएं",
    passwordStrength: "पासवर्ड मजबूती",
    show: "दिखाएं",
    hide: "छुपाएं",
    explore: "स्टोर देखें",
    dashboard: "डैशबोर्ड",
    navigate: "नेविगेशन",
    shelves: "शेल्फ",
    crowd: "भीड़",
    assistant: "सहायक",
    products: "उत्पाद",
    security: "सुरक्षा",
    feedback: "फीडबैक",
    feedbacks: "फीडबैक",
    footerText: "सुपरमार्केट, मॉल, हाइपरमार्केट और बड़ी रिटेल चेन के लिए बनाया गया।",
    productSearch: "उत्पाद खोज",
    findRoute: "मार्ग खोजें",
    scanShelf: "एआई शेल्फ स्कैनर",
    addProduct: "उत्पाद जोड़ें",
    saveProduct: "उत्पाद सेव करें",
    logout: "लॉगआउट",
    staffConsole: "स्टाफ कंसोल",
    managerConsole: "मैनेजर कंसोल",
    ownerConsole: "ओनर कंसोल",
    staffPage: "स्टाफ ऑपरेशन कंसोल",
    managerPage: "मैनेजर मार्केटप्लेस कंट्रोल",
    ownerPage: "ओनर एग्जीक्यूटिव कमांड",
    customerPage: "ग्राहक शॉपिंग असिस्टेंट",
    submitFeedback: "फीडबैक भेजें",
    typewriter: "उत्पाद जल्दी खोजें। भीड़ से बचें। शेल्फ गैप कभी न चूकें।",
  },
  bn: {
    brand: "রিটেল নোভা এআই",
    heroTitle: "প্রতিটি স্টোরে স্মার্ট শপিং।",
    heroText: "পণ্য খোঁজা, শেলফ ইন্টেলিজেন্স, ভিড় পূর্বাভাস ও বহুভাষিক সহায়তার জন্য মোবাইল AI প্ল্যাটফর্ম।",
    login: "লগইন",
    signup: "সাইনআপ",
    customerLogin: "কাস্টমার লগইন",
    customerSignup: "কাস্টমার সাইনআপ",
    internalLogin: "ইন্টারনাল লগইন",
    email: "ইমেইল",
    name: "নাম",
    password: "পাসওয়ার্ড",
    sendOtp: "OTP পাঠান",
    verifyOtp: "OTP যাচাই",
    otp: "OTP",
    demoOtp: "ডেমো OTP",
    createAccount: "অ্যাকাউন্ট তৈরি",
    passwordStrength: "পাসওয়ার্ড শক্তি",
    show: "দেখান",
    hide: "লুকান",
    explore: "স্টোর দেখুন",
    dashboard: "ড্যাশবোর্ড",
    navigate: "নেভিগেশন",
    shelves: "শেলফ",
    crowd: "ভিড়",
    assistant: "সহকারী",
    products: "পণ্য",
    security: "সুরক্ষা",
    feedback: "ফিডব্যাক",
    feedbacks: "ফিডব্যাক",
    footerText: "সুপারমার্কেট, মল, হাইপারমার্কেট ও বড় রিটেল চেইনের জন্য তৈরি।",
    productSearch: "পণ্য খোঁজ",
    findRoute: "রুট খুঁজুন",
    scanShelf: "AI শেলফ স্ক্যানার",
    addProduct: "পণ্য যোগ করুন",
    saveProduct: "সেভ করুন",
    logout: "লগআউট",
    staffConsole: "স্টাফ কনসোল",
    managerConsole: "ম্যানেজার কনসোল",
    ownerConsole: "ওনার কনসোল",
    staffPage: "স্টাফ অপারেশন কনসোল",
    managerPage: "ম্যানেজার মার্কেটপ্লেস কন্ট্রোল",
    ownerPage: "ওনার এক্সিকিউটিভ কমান্ড",
    customerPage: "কাস্টমার শপিং অ্যাসিস্ট্যান্ট",
    submitFeedback: "ফিডব্যাক দিন",
    typewriter: "পণ্য দ্রুত খুঁজুন। ভিড় এড়ান। শেলফ ফাঁক ধরুন।",
  },
};

["ta", "te", "mr", "gu", "kn", "ml", "pa", "ur"].forEach((lang) => {
  i18n[lang] = { ...i18n.en };
});
Object.assign(i18n.ta, { brand: "ரீடெயில் நோவா AI", heroTitle: "ஒவ்வொரு கடையிலும் ஸ்மார்ட் ஷாப்பிங்.", login: "உள்நுழைவு", signup: "பதிவு" });
Object.assign(i18n.te, { brand: "రిటైల్ నోవా AI", heroTitle: "ప్రతి స్టోర్‌లో స్మార్ట్ షాపింగ్.", login: "లాగిన్", signup: "సైన్ అప్" });
Object.assign(i18n.mr, { brand: "रिटेल नोवा एआय", heroTitle: "प्रत्येक स्टोअरमध्ये स्मार्ट शॉपिंग.", login: "लॉगिन", signup: "साइनअप" });
Object.assign(i18n.gu, { brand: "રિટેલ નોવા AI", heroTitle: "દરેક સ્ટોરમાં સ્માર્ટ શોપિંગ.", login: "લૉગિન", signup: "સાઇનઅપ" });
Object.assign(i18n.kn, { brand: "ರಿಟೇಲ್ ನೋವಾ AI", heroTitle: "ಪ್ರತಿ ಅಂಗಡಿಯಲ್ಲಿ ಸ್ಮಾರ್ಟ್ ಶಾಪಿಂಗ್.", login: "ಲಾಗಿನ್", signup: "ಸೈನ್ ಅಪ್" });
Object.assign(i18n.ml, { brand: "റീറ്റെയിൽ നോവ AI", heroTitle: "ഓരോ സ്റ്റോറിലും സ്മാർട്ട് ഷോപ്പിംഗ്.", login: "ലോഗിൻ", signup: "സൈൻ അപ്പ്" });
Object.assign(i18n.pa, { brand: "ਰੀਟੇਲ ਨੋਵਾ AI", heroTitle: "ਹਰ ਸਟੋਰ ਵਿੱਚ ਸਮਾਰਟ ਸ਼ਾਪਿੰਗ।", login: "ਲੌਗਿਨ", signup: "ਸਾਈਨਅਪ" });
Object.assign(i18n.ur, { brand: "ریٹیل نووا AI", heroTitle: "ہر اسٹور میں اسمارٹ شاپنگ۔", login: "لاگ ان", signup: "سائن اپ" });

const internalDefaults = {
  staff: { email: "staff@retailnova.in", password: "Staff@123" },
  manager: { email: "manager@retailnova.in", password: "Manager@123" },
  owner: { email: "owner@retailnova.in", password: "Owner@123" },
};

const viewsByRole = {
  customer: ["dashboard", "navigate", "crowd", "assistant", "feedback"],
  staff: ["dashboard", "tasks", "shelves", "crowd", "assistant"],
  manager: ["dashboard", "tasks", "products", "feedbacks", "shelves", "crowd", "assistant"],
  owner: ["dashboard", "tasks", "products", "feedbacks", "shelves", "security", "crowd"],
};

function tx(lang, key) {
  return i18n[lang]?.[key] || i18n.en[key] || key;
}

async function api(path, options = {}, token = "") {
  const response = await fetch(path, {
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
    ...options,
  });
  const payload = await response.json();
  if (!response.ok) throw new Error(payload.error || "Request failed");
  return payload;
}

function passwordScore(value) {
  let score = 0;
  if (value.length >= 8) score += 25;
  if (/[A-Z]/.test(value)) score += 20;
  if (/[a-z]/.test(value)) score += 15;
  if (/\d/.test(value)) score += 20;
  if (/[^A-Za-z0-9]/.test(value)) score += 20;
  return Math.min(score, 100);
}

function statusClass(value) {
  return String(value || "normal").toLowerCase();
}

function Typewriter({ text }) {
  const [displayed, setDisplayed] = useState("");
  const [charIndex, setCharIndex] = useState(0);
  useEffect(() => {
    if (charIndex < text.length) {
      const timer = setTimeout(() => {
        setDisplayed((prev) => prev + text[charIndex]);
        setCharIndex((prev) => prev + 1);
      }, 55);
      return () => clearTimeout(timer);
    }
    const resetTimer = setTimeout(() => {
      setDisplayed("");
      setCharIndex(0);
    }, 3000);
    return () => clearTimeout(resetTimer);
  }, [charIndex, text]);
  return <span className="typewriter">{displayed}<span className="typewriter-cursor">|</span></span>;
}

function RisingNumber({ value, suffix = "" }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    const target = Number(value) || 0;
    let frame = 0;
    const totalFrames = 42;
    const timer = setInterval(() => {
      frame += 1;
      const eased = 1 - Math.pow(1 - frame / totalFrames, 3);
      setDisplay(Math.round(target * eased));
      if (frame >= totalFrames) clearInterval(timer);
    }, 24);
    return () => clearInterval(timer);
  }, [value]);
  return <strong>{display.toLocaleString("en-IN")}{suffix}</strong>;
}

function LanguagePicker({ lang, setLang }) {
  return (
    <select className="lang-select" value={lang} onChange={(event) => setLang(event.target.value)}>
      {LANGUAGES.map(([code, label]) => <option key={code} value={code}>{label}</option>)}
    </select>
  );
}

function RetailAnimation() {
  return (
    <div className="retail-animation" aria-hidden="true">
      <div className="store-shelves">
        <span /><span /><span /><span />
      </div>
      <div className="shopper">
        <i className="head" />
        <i className="body" />
        <i className="arm" />
        <i className="bag" />
      </div>
      <div className="smart-cart">
        <i /><i />
      </div>
      <div className="scan-beam" />
      <div className="route-dots"><span /><span /><span /><span /></div>
    </div>
  );
}

function StoreScene({ shelves = [], crowd = [] }) {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current || !window.THREE) return undefined;
    const mount = mountRef.current;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x07101d);
    scene.fog = new THREE.Fog(0x07101d, 18, 54);
    const camera = new THREE.PerspectiveCamera(45, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 16, 25);
    camera.lookAt(0, 0, 0);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);
    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const light = new THREE.DirectionalLight(0x99f7ff, 1.1);
    light.position.set(7, 12, 8);
    scene.add(light);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 20), new THREE.MeshStandardMaterial({ color: 0x10202d, roughness: 0.75 }));
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);
    const grid = new THREE.GridHelper(30, 16, 0x28e6d3, 0x24404c);
    grid.position.y = 0.03;
    scene.add(grid);
    const positions = [[-10, -4], [-5, -4], [0, -4], [5, -4], [10, -4], [-8, 2], [-2, 2], [4, 2], [10, 2]];
    shelves.slice(0, 9).forEach((shelf, index) => {
      const [x, z] = positions[index] || [0, 0];
      const mat = new THREE.MeshStandardMaterial({ color: shelf.gapPercent > 60 ? 0xff5368 : shelf.gapPercent > 38 ? 0xffc857 : 0x32e6d3, emissive: shelf.gapPercent > 60 ? 0x3d0710 : 0x06251f });
      const rack = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.3, 0.8), mat);
      rack.position.set(x, 0.7, z);
      scene.add(rack);
    });
    const people = [];
    (crowd.length ? crowd : [{ density: 50 }, { density: 70 }, { density: 35 }]).forEach((zone, zoneIndex) => {
      const count = Math.max(2, Math.round((zone.density || 45) / 22));
      for (let i = 0; i < count; i += 1) {
        const person = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.45, 4, 10), new THREE.MeshStandardMaterial({ color: zone.risk === "critical" ? 0xff5368 : 0x9bffe8 }));
        person.position.set(-10 + zoneIndex * 7 + i * 0.6, 0.55, 6);
        person.userData = { lane: zoneIndex, offset: i };
        people.push(person);
        scene.add(person);
      }
    });
    const cart = new THREE.Mesh(new THREE.BoxGeometry(1, 0.45, 0.75), new THREE.MeshStandardMaterial({ color: 0x4c7dff, metalness: 0.25 }));
    cart.position.y = 0.35;
    scene.add(cart);
    const clock = new THREE.Clock();
    let frame;
    function animate() {
      const t = clock.getElapsedTime();
      people.forEach((person) => {
        person.position.x = -12 + ((t * 1.3 + person.userData.offset * 2 + person.userData.lane * 3) % 24);
        person.position.y = 0.55 + Math.sin(t * 3 + person.userData.offset) * 0.04;
      });
      cart.position.x = Math.sin(t * 0.8) * 10;
      cart.position.z = 5.5 + Math.cos(t * 0.8) * 0.7;
      camera.position.x = Math.sin(t * 0.18) * 2.2;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    }
    animate();
    const resize = () => {
      camera.aspect = mount.clientWidth / Math.max(mount.clientHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, [JSON.stringify(shelves), JSON.stringify(crowd)]);

  return <div className="three-card" ref={mountRef} />;
}

function Landing({ lang, setLang, setScreen, setRole, overview }) {

  function openInternal(nextRole) {
    setRole(nextRole);
    setScreen("internal-login");
    window.history.pushState({}, "", nextRole === "owner" ? OWNER_PATH : `/${nextRole}`);
  }

  return (
    <main className="site-shell">
      <nav className="site-nav">
        <div className="brand-mark"><span>RN</span><strong>{tx(lang, "brand")}</strong></div>
        <div className="nav-actions">
          <LanguagePicker lang={lang} setLang={setLang} />
          <button onClick={() => setScreen("login")}>{tx(lang, "login")}</button>
          <button className="primary-btn" onClick={() => setScreen("signup")}>{tx(lang, "signup")}</button>
        </div>
      </nav>

      <section className="storefront-hero">
        <div className="hero-text">
          <p className="eyebrow">AI-powered store companion</p>
          <h1>{tx(lang, "heroTitle")}</h1>
          <p>{tx(lang, "heroText")}</p>
          <div className="hero-typewriter">
            <Typewriter text={tx(lang, "typewriter")} />
          </div>
        </div>
        <RetailAnimation />
      </section>

      <section className="stats-bar">
        <div className="stat-item"><RisingNumber value={overview?.stats?.customers || 12840} /><span>Happy Customers</span></div>
        <div className="stat-item"><RisingNumber value={overview?.stats?.staff || 38} /><span>Staff Members</span></div>
        <div className="stat-item"><RisingNumber value={overview?.stats?.products || 6} /><span>Products Listed</span></div>
        <div className="stat-item"><RisingNumber value={overview?.stats?.feedback || 0} /><span>Feedbacks</span></div>
      </section>

      <section className="front-sections">
        <article><strong>Product discovery</strong><span>Search products, aisles, and shortest indoor routes.</span></article>
        <article><strong>Shelf intelligence</strong><span>Visual gap detection, stockout risk, and restock actions.</span></article>
        <article><strong>Crowd control</strong><span>Forecast queue pressure and route shoppers around busy zones.</span></article>
      </section>

      <footer className="site-footer">
        <div>
          <div className="brand-mark"><span>RN</span><strong>{tx(lang, "brand")}</strong></div>
          <p>{tx(lang, "footerText")}</p>
          <p className="ai-note">AI is used for shelf-gap scoring, restock priority, crowd prediction, route suggestions, and assistant intent detection.</p>
        </div>
        <FooterFeedback />
      </footer>
    </main>
  );
}

function FooterFeedback() {
  const [feedback, setFeedback] = useState({ name: "", email: "", message: "", rating: 5 });
  const [feedbackMessage, setFeedbackMessage] = useState("");

  async function submitFeedback(event) {
    event.preventDefault();
    const result = await api("/api/feedback", { method: "POST", body: JSON.stringify(feedback) });
    setFeedbackMessage(result.message);
    setFeedback({ name: "", email: "", message: "", rating: 5 });
  }

  return (
    <form className="feedback-form" onSubmit={submitFeedback}>
      <h2>Feedback</h2>
      <input value={feedback.name} onChange={(event) => setFeedback({ ...feedback, name: event.target.value })} placeholder="Name" />
      <input value={feedback.email} onChange={(event) => setFeedback({ ...feedback, email: event.target.value })} placeholder="Email" />
      <select value={feedback.rating} onChange={(event) => setFeedback({ ...feedback, rating: Number(event.target.value) })}>
        {[5, 4, 3, 2, 1].map((rating) => <option key={rating} value={rating}>{"⭐".repeat(rating)} ({rating})</option>)}
      </select>
      <textarea value={feedback.message} onChange={(event) => setFeedback({ ...feedback, message: event.target.value })} placeholder="Tell us what should improve" />
      <button className="primary-btn">Submit feedback</button>
      {feedbackMessage && <span className="success-inline">{feedbackMessage}</span>}
    </form>
  );
}

function CustomerSignup({ lang, setLang, onLogin, setScreen }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [otp, setOtp] = useState("");
  const [demoOtp, setDemoOtp] = useState("");
  const score = passwordScore(password);

  async function signup() {
    setError("");
    setMessage("");
    try {
      const payload = await api("/api/auth/signup", { method: "POST", body: JSON.stringify({ role: "customer", name, email, password }) });
      setMessage(`${payload.message} From: ${payload.from || "mahatosubhasis06@gmail.com"}`);
      if (payload.demoOtp) {
        setDemoOtp(payload.demoOtp);
        setOtp(payload.demoOtp);
      }
    } catch (err) { setError(err.message); }
  }

  async function verify() {
    setError("");
    try {
      const payload = await api("/api/auth/verify-otp", { method: "POST", body: JSON.stringify({ role: "customer", email, otp }) });
      onLogin(payload.token, payload.user);
    } catch (err) { setError(err.message); }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <button className="text-btn" onClick={() => setScreen("landing")}>Back</button>
        <LanguagePicker lang={lang} setLang={setLang} />
        <h1>{tx(lang, "customerSignup")}</h1>
        <div className="field"><label>{tx(lang, "name")}</label><input value={name} onChange={(e) => setName(e.target.value)} /></div>
        <div className="field"><label>{tx(lang, "email")}</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
        <div className="field">
          <label>{tx(lang, "password")}</label>
          <div className="password-row">
            <input type={visible ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} />
            <button onClick={() => setVisible(!visible)}>{tx(lang, visible ? "hide" : "show")}</button>
          </div>
          <div className="strength"><span style={{ width: `${score}%` }} /></div>
          <small>{tx(lang, "passwordStrength")}: {score}%</small>
        </div>
        <button className="primary-btn" onClick={signup}>{tx(lang, "createAccount")}</button>
        {message && <div className="notice">{message}</div>}
        {demoOtp && <div className="otp-box"><span>{tx(lang, "demoOtp")}</span><strong>{demoOtp}</strong></div>}
        <div className="field"><label>{tx(lang, "otp")}</label><input value={otp} onChange={(e) => setOtp(e.target.value)} /></div>
        <button className="ghost-btn" onClick={verify}>{tx(lang, "verifyOtp")}</button>
        {error && <div className="error-box">{error}</div>}
        <button className="text-btn" onClick={() => setScreen("login")}>Already have an account? {tx(lang, "login")}</button>
      </section>
      <RetailAnimation />
    </main>
  );
}

function CustomerLogin({ lang, setLang, onLogin, setScreen }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");

  async function login() {
    setError("");
    try {
      const payload = await api("/api/auth/customer-login", { method: "POST", body: JSON.stringify({ email, password }) });
      onLogin(payload.token, payload.user);
    } catch (err) { setError(err.message); }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <button className="text-btn" onClick={() => setScreen("landing")}>Back</button>
        <LanguagePicker lang={lang} setLang={setLang} />
        <h1>{tx(lang, "customerLogin")}</h1>
        <div className="field"><label>{tx(lang, "email")}</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
        <div className="field">
          <label>{tx(lang, "password")}</label>
          <div className="password-row">
            <input type={visible ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} />
            <button onClick={() => setVisible(!visible)}>{tx(lang, visible ? "hide" : "show")}</button>
          </div>
        </div>
        <button className="primary-btn" onClick={login}>{tx(lang, "login")}</button>
        {error && <div className="error-box">{error}</div>}
        <button className="text-btn" onClick={() => setScreen("signup")}>Don't have an account? {tx(lang, "signup")}</button>
      </section>
      <RetailAnimation />
    </main>
  );
}

function InternalLogin({ role, lang, setLang, onLogin, setScreen }) {
  const defaults = internalDefaults[role] || internalDefaults.staff;
  const [email, setEmail] = useState(defaults.email);
  const [password, setPassword] = useState(defaults.password);
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");
  const score = passwordScore(password);

  async function login() {
    setError("");
    try {
      const payload = await api("/api/auth/internal-login", {
        method: "POST",
        body: JSON.stringify({ role, email, password, portalPath: window.location.pathname }),
      });
      onLogin(payload.token, payload.user);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="auth-page internal">
      <section className="auth-card">
        <button className="text-btn" onClick={() => setScreen("landing")}>Back</button>
        <LanguagePicker lang={lang} setLang={setLang} />
        <h1>{tx(lang, "internalLogin")}</h1>
        <p>{tx(lang, role === "owner" ? "ownerPage" : role === "manager" ? "managerPage" : "staffPage")}</p>
        <div className="field"><label>{tx(lang, "email")}</label><input value={email} onChange={(event) => setEmail(event.target.value)} /></div>
        <div className="field">
          <label>{tx(lang, "password")}</label>
          <div className="password-row">
            <input type={visible ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} />
            <button onClick={() => setVisible(!visible)}>{tx(lang, visible ? "hide" : "show")}</button>
          </div>
          <div className="strength"><span style={{ width: `${score}%` }} /></div>
          <small>{tx(lang, "passwordStrength")}: {score}%</small>
        </div>
        <button className="primary-btn" onClick={login}>{tx(lang, "login")}</button>
        {error && <div className="error-box">{error}</div>}
      </section>
      <StoreScene />
    </main>
  );
}

function Workspace({ lang, setLang, user, token, overview, refresh, logout }) {
  const views = viewsByRole[user.role] || viewsByRole.customer;
  const [view, setView] = useState("dashboard");

  return (
    <main className="workspace">
      <aside className="workspace-nav">
        <div className="brand-mark"><span>RN</span><strong>{tx(lang, "brand")}</strong></div>
        <p>{user.email}</p>
        <nav>
          {views.map((item) => <button key={item} className={view === item ? "active" : ""} onClick={() => setView(item)}>{tx(lang, item)}</button>)}
        </nav>
        <LanguagePicker lang={lang} setLang={setLang} />
        <button className="danger-btn" onClick={logout}>{tx(lang, "logout")}</button>
      </aside>
      <section className="workspace-content">
        <header className="workspace-title">
          <div>
            <p className="eyebrow">{user.role}</p>
            <h1>{tx(lang, `${user.role}Page`)}</h1>
          </div>
        </header>
        <section className="dashboard-scene">
          <StoreScene shelves={overview?.shelves || []} crowd={overview?.crowd || []} />
          <div className="metric-grid">
            <Metric label="Shelf gaps" value={overview?.kpis?.shelfGaps || 0} />
            <Metric label="Stockout risk" value={`${overview?.kpis?.stockoutRisk || 0}%`} />
            <Metric label="Crowd hot spots" value={overview?.kpis?.crowdHotspots || 0} />
            <Metric label="AI confidence" value={`${overview?.kpis?.aiConfidence || 0}%`} />
          </div>
        </section>
        {view === "dashboard" && <Dashboard overview={overview} />}
        {view === "navigate" && <Navigate lang={lang} overview={overview} />}
        {view === "shelves" && <Shelves lang={lang} overview={overview} token={token} refresh={refresh} />}
        {view === "crowd" && <Crowd lang={lang} crowd={overview?.crowd || []} />}
        {view === "assistant" && <Assistant lang={lang} />}
        {view === "products" && <Products lang={lang} overview={overview} token={token} refresh={refresh} />}
        {view === "security" && <Security />}
        {view === "feedbacks" && <Feedbacks lang={lang} token={token} />}
        {view === "feedback" && <CustomerFeedback lang={lang} user={user} />}
        {view === "tasks" && <TasksPanel lang={lang} user={user} token={token} />}
      </section>
    </main>
  );
}

function Metric({ label, value }) {
  return <article className="metric"><span>{label}</span><strong>{value}</strong></article>;
}

function Panel({ title, children }) {
  return <section className="panel"><h2>{title}</h2>{children}</section>;
}

function Dashboard({ overview }) {
  return (
    <div className="grid-two">
      <Panel title="Live incidents">
        {(overview?.alerts || []).map((alert, index) => <div className={`row ${statusClass(alert.priority)}`} key={index}><strong>{alert.title}</strong><span>{alert.detail}</span></div>)}
      </Panel>
      <Panel title="Clear shopping motion">
        <RetailAnimation />
      </Panel>
    </div>
  );
}

function Navigate({ lang, overview }) {
  const [product, setProduct] = useState("Greek Yogurt");
  const [route, setRoute] = useState(null);
  async function find(event) {
    event?.preventDefault();
    setRoute(await api("/api/navigation", { method: "POST", body: JSON.stringify({ from: "entrance", product }) }));
  }
  useEffect(() => { find(); }, []);
  return (
    <Panel title={tx(lang, "navigate")}>
      <form className="search-row" onSubmit={find}><input value={product} onChange={(event) => setProduct(event.target.value)} /><button className="primary-btn">{tx(lang, "findRoute")}</button></form>
      <div className="route-map">
        {(overview?.crowd || []).map((zone) => <span key={zone.id} style={{ left: `${zone.x}%`, top: `${zone.y}%` }}>{zone.name}</span>)}
      </div>
      {route?.product && <div className="notice">{route.product.name} - {route.product.aisle} - ETA {route.route.etaMinutes} min</div>}
    </Panel>
  );
}

function Shelves({ lang, overview, token, refresh }) {
  const shelves = overview?.shelves || [];
  const [shelfId, setShelfId] = useState(shelves[0]?.id || "S-101");
  const [gap, setGap] = useState(70);
  const [message, setMessage] = useState("");
  async function scan() {
    const result = await api("/api/analyze-shelf", { method: "POST", body: JSON.stringify({ shelfId, observedGapPercent: gap }) }, token);
    setMessage(`${result.shelf.name}: ${result.shelf.action.title}`);
    refresh();
  }
  return (
    <Panel title={tx(lang, "scanShelf")}>
      <div className="form-grid">
        <select value={shelfId} onChange={(event) => setShelfId(event.target.value)}>{shelves.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select>
        <input type="range" min="0" max="100" value={gap} onChange={(event) => setGap(event.target.value)} />
        <button className="primary-btn" onClick={scan}>Scan {gap}% gap</button>
      </div>
      {message && <div className="notice">{message}</div>}
      <div className="list">{shelves.map((s) => <div className="row" key={s.id}><strong>{s.name}</strong><span>{s.zone} - {s.stock}/{s.capacity} - {s.status}</span></div>)}</div>
    </Panel>
  );
}

function Crowd({ lang, crowd }) {
  return <Panel title={tx(lang, "crowd")}><div className="list">{crowd.map((z) => <div className={`row ${z.risk}`} key={z.id}><strong>{z.name}</strong><span>{z.recommendation} - {z.predictedDensity}%</span></div>)}</div></Panel>;
}

function Assistant({ lang }) {
  const [message, setMessage] = useState("Where is cough syrup?");
  const [reply, setReply] = useState("");
  async function ask() {
    const result = await api("/api/assistant", { method: "POST", body: JSON.stringify({ message, language: lang }) });
    setReply(result.reply);
  }
  return <Panel title={tx(lang, "assistant")}><textarea value={message} onChange={(event) => setMessage(event.target.value)} /><button className="primary-btn" onClick={ask}>Ask</button>{reply && <div className="notice">{reply}</div>}</Panel>;
}

function Products({ lang, overview, token, refresh }) {
  const [form, setForm] = useState({ name: "Masala Oats", category: "Grocery", zoneId: "snacks", aisle: "D7", stock: 35, capacity: 90 });
  const [message, setMessage] = useState("");
  function update(key, value) { setForm((current) => ({ ...current, [key]: value })); }
  async function save(event) {
    event.preventDefault();
    const result = await api("/api/products/add", { method: "POST", body: JSON.stringify(form) }, token);
    setMessage(result.message);
    refresh();
  }
  return (
    <Panel title={tx(lang, "addProduct")}>
      <form className="form-grid product-form" onSubmit={save}>
        {["name", "category", "aisle", "stock", "capacity"].map((key) => <input key={key} value={form[key]} onChange={(event) => update(key, event.target.value)} placeholder={key} />)}
        <select value={form.zoneId} onChange={(event) => update("zoneId", event.target.value)}>{(overview?.crowd || []).map((z) => <option key={z.id} value={z.id}>{z.name}</option>)}</select>
        <button className="primary-btn">{tx(lang, "saveProduct")}</button>
      </form>
      {message && <div className="notice">{message}</div>}
      <div className="list">{(overview?.products || []).slice(0, 8).map((p) => <div className="row" key={p.sku}><strong>{p.name}</strong><span>{p.sku} - {p.zone} - {p.aisle}</span></div>)}</div>
    </Panel>
  );
}

function Security() {
  return <Panel title="Security controls"><div className="front-sections compact"><article><strong>Hashed owner link</strong><span>Owner route is not exposed in public navigation.</span></article><article><strong>Role permissions</strong><span>Server checks every protected action.</span></article><article><strong>Customer OTP</strong><span>SMTP-ready OTP sender uses configured Gmail identity.</span></article></div></Panel>;
}

function Feedbacks({ lang, token }) {
  const [feedbacks, setFeedbacks] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    api("/api/feedback", {}, token).then((res) => setFeedbacks(res.feedback || [])).catch((err) => setError(err.message));
  }, [token]);
  return (
    <Panel title={tx(lang, "feedbacks")}>
      {error && <div className="error-box">{error}</div>}
      <div className="list">{feedbacks.map((fb) => (
        <div className="row" key={fb.id}>
          <strong>{fb.name} ({fb.email})</strong>
          <span>⭐ {fb.rating}/5 — {fb.message}</span>
          <small style={{color: "var(--muted)"}}>{fb.createdAt}</small>
        </div>
      ))}</div>
      {feedbacks.length === 0 && !error && <div className="notice">No feedback yet.</div>}
    </Panel>
  );
}

function CustomerFeedback({ lang, user }) {
  const [feedback, setFeedback] = useState({ name: user?.email || "", email: user?.email || "", message: "", rating: 5 });
  const [msg, setMsg] = useState("");
  async function submit(e) {
    e.preventDefault();
    try {
      const result = await api("/api/feedback", { method: "POST", body: JSON.stringify(feedback) });
      setMsg(result.message);
      setFeedback({ ...feedback, message: "", rating: 5 });
    } catch (err) { setMsg(err.message); }
  }
  return (
    <Panel title={tx(lang, "feedback")}>
      <form className="form-grid product-form" onSubmit={submit}>
        <input value={feedback.name} onChange={(e) => setFeedback({ ...feedback, name: e.target.value })} placeholder={tx(lang, "name")} />
        <input value={feedback.email} onChange={(e) => setFeedback({ ...feedback, email: e.target.value })} placeholder={tx(lang, "email")} />
        <select value={feedback.rating} onChange={(e) => setFeedback({ ...feedback, rating: Number(e.target.value) })}>
          {[5,4,3,2,1].map((r) => <option key={r} value={r}>{"⭐".repeat(r)} ({r})</option>)}
        </select>
        <textarea style={{gridColumn:"1/-1"}} value={feedback.message} onChange={(e) => setFeedback({ ...feedback, message: e.target.value })} placeholder="Tell us what should improve" />
        <button className="primary-btn">{tx(lang, "submitFeedback")}</button>
      </form>
      {msg && <div className="notice">{msg}</div>}
    </Panel>
  );
}

function TasksPanel({ lang, user, token }) {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", priority: "normal" });
  const [msg, setMsg] = useState("");
  const canAssign = user.role === "manager" || user.role === "owner";

  async function loadTasks() {
    try {
      const res = await api("/api/tasks/list", { method: "POST", body: JSON.stringify({ role: user.role }) }, token);
      setTasks(res.tasks || []);
    } catch (err) { setTasks([]); }
  }

  useEffect(() => { loadTasks(); }, [token]);

  async function assign(e) {
    e.preventDefault();
    try {
      const res = await api("/api/tasks/assign", { method: "POST", body: JSON.stringify(form) }, token);
      setMsg(res.message);
      setForm({ title: "", description: "", priority: "normal" });
      loadTasks();
    } catch (err) { setMsg(err.message); }
  }

  async function complete(taskId) {
    try {
      await api("/api/tasks/complete", { method: "POST", body: JSON.stringify({ taskId }) }, token);
      loadTasks();
    } catch (err) { setMsg(err.message); }
  }

  return (
    <Panel title={tx(lang, "tasks")}>
      {canAssign && (
        <form className="form-grid product-form" onSubmit={assign} style={{marginBottom: 18}}>
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder={tx(lang, "taskTitle")} />
          <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
            <option value="normal">Normal</option>
            <option value="urgent">Urgent</option>
            <option value="critical">Critical</option>
          </select>
          <button className="primary-btn" type="submit">{tx(lang, "assignTask")}</button>
          <textarea style={{gridColumn:"1/-1"}} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder={tx(lang, "taskDescription")} />
        </form>
      )}
      {msg && <div className="notice">{msg}</div>}
      <div className="list">
        {tasks.map((t) => (
          <div className={`row ${t.priority}`} key={t.id}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <strong>{t.title}</strong>
              <span className={`task-badge ${t.status}`}>{t.status}</span>
            </div>
            <span>{t.description}</span>
            <small style={{color:"var(--muted)"}}>Assigned by {t.assignedBy} · {t.createdAt}</small>
            {user.role === "staff" && t.status === "pending" && (
              <button className="primary-btn" style={{marginTop:8,width:"fit-content"}} onClick={() => complete(t.id)}>Mark Complete</button>
            )}
          </div>
        ))}
        {tasks.length === 0 && <div className="notice">No tasks assigned.</div>}
      </div>
    </Panel>
  );
}

function App() {
  const [lang, setLang] = useState(localStorage.getItem("retailNovaLang") || "en");
  const [token, setToken] = useState(localStorage.getItem("retailNovaToken") || "");
  const storedUser = localStorage.getItem("retailNovaUser");
  const [user, setUser] = useState(storedUser && storedUser !== "undefined" ? JSON.parse(storedUser) : null);
  const initialPath = window.location.pathname;
  const initialInternalRole = initialPath === "/manager" ? "manager" : initialPath === "/staff" ? "staff" : initialPath === OWNER_PATH ? "owner" : "staff";
  const initialScreen = initialPath.startsWith("/app/") && token && user ? "workspace" : initialPath === "/manager" || initialPath === "/staff" || initialPath === OWNER_PATH ? "internal-login" : "landing";
  const [screen, setScreen] = useState(initialScreen);
  const [role, setRole] = useState(initialInternalRole);
  const [overview, setOverview] = useState(null);

  useEffect(() => { localStorage.setItem("retailNovaLang", lang); }, [lang]);
  async function refresh() { setOverview(await api("/api/overview")); }
  useEffect(() => { refresh(); const timer = setInterval(refresh, 20000); return () => clearInterval(timer); }, []);

  function onLogin(nextToken, nextUser) {
    setToken(nextToken);
    setUser(nextUser);
    localStorage.setItem("retailNovaToken", nextToken);
    localStorage.setItem("retailNovaUser", JSON.stringify(nextUser));
    setScreen("workspace");
    window.history.pushState({}, "", `/app/${nextUser.role}`);
  }

  function logout() {
    setToken("");
    setUser(null);
    localStorage.removeItem("retailNovaToken");
    localStorage.removeItem("retailNovaUser");
    setScreen("landing");
    window.history.pushState({}, "", "/");
  }

  if (user && token && screen === "workspace") return <Workspace lang={lang} setLang={setLang} user={user} token={token} overview={overview} refresh={refresh} logout={logout} />;
  if (screen === "signup") return <CustomerSignup lang={lang} setLang={setLang} onLogin={onLogin} setScreen={setScreen} />;
  if (screen === "login") return <CustomerLogin lang={lang} setLang={setLang} onLogin={onLogin} setScreen={setScreen} />;
  if (screen === "internal-login") return <InternalLogin role={role} lang={lang} setLang={setLang} onLogin={onLogin} setScreen={setScreen} />;
  return <Landing lang={lang} setLang={setLang} setScreen={setScreen} setRole={setRole} overview={overview} />;
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
