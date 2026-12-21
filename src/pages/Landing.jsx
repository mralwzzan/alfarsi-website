import React, { useState } from 'react';
import {
  Menu, X, Phone, Mail, MapPin, Clock, ArrowRight, Check, LogIn, LayoutDashboard, User,
  Scale, Briefcase, ClipboardList, FileSignature, HardHat, ShieldCheck, Handshake, Lightbulb, BadgeCheck,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LanguageContext';
import LanguageToggle from '../components/LanguageToggle';
import BrandLogo, { BrandMark } from '../components/BrandLogo';

// يزيل الرموز التعبيرية من العناوين الصغيرة لتطابق أسلوب البروفايل الرسمي
const plain = (s) => (typeof s === 'string' ? s.replace(/[\p{Extended_Pictographic}\uFE0F]/gu, '').trim() : s);

// عنوان قسم بنمط البروفايل: عنوان صغير + عنوان كبير بخط أميري + خط ذهبي
function SectionHead({ eyebrow, title, subtitle, light = false, center = true }) {
  return (
    <div className={`mb-14 ${center ? 'text-center' : ''}`}>
      {eyebrow && (
        <p className={`eyebrow mb-3 ${light ? 'text-gold-400' : 'text-brand-600'}`}>{plain(eyebrow)}</p>
      )}
      <h2 className={`font-display text-4xl md:text-5xl font-bold mb-4 leading-snug ${light ? 'text-white' : 'text-brand-600'}`}>
        {title}
      </h2>
      <span className={`gold-rule ${center ? 'mx-auto' : ''} mb-5`}></span>
      {subtitle && <p className={`text-lg ${light ? 'text-brand-100' : 'text-ink/70'}`}>{subtitle}</p>}
    </div>
  );
}

export default function AlFarsiLawOffice() {
  const navigate = useNavigate();
  const { user, isOwner } = useAuth();
  const { t, lang } = useLang();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  // رقم الواتساب الذي تصل إليه رسائل التواصل (صيغة دولية بدون + أو 00)
  const WHATSAPP_NUMBER = '966551055959';

  // الوجهة المناسبة بحسب حالة المستخدم
  const accountPath = user ? (isOwner ? '/admin' : '/dashboard') : '/login';

  // زر "احجز الآن" يوجّه العميل إلى المنصة (تسجيل دخول ثم لوحة الحجز)
  // عند تمرير نوع الخدمة، يُحفظ ليُحدَّد مسبقاً في نموذج الحجز (المفتاح بالعربية دائماً)
  const openBookingForm = (serviceType) => {
    if (serviceType) sessionStorage.setItem('selectedService', serviceType);
    navigate(accountPath);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const text =
      `${t('contact.waText')}\n\n` +
      `👤 ${t('contact.waName')}: ${formData.name}\n` +
      `📧 ${t('contact.waEmail')}: ${formData.email}\n` +
      `📞 ${t('contact.waPhone')}: ${formData.phone}\n` +
      `📝 ${t('contact.waMsg')}: ${formData.message}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const accountLabel = user ? (isOwner ? t('nav.ownerPanel') : t('nav.account')) : t('nav.login');

  // الخدمات (المفتاح العربي يُمرَّر لنموذج الحجز كما هو)
  const services = [
    { key: 'احوال شخصية', icon: Scale, title: t('services.personalTitle'), desc: t('services.personalDesc') },
    { key: 'تجارية', icon: Briefcase, title: t('services.commercialTitle'), desc: t('services.commercialDesc') },
    { key: 'عامة', icon: ClipboardList, title: t('services.generalTitle'), desc: t('services.generalDesc') },
    { key: 'التوثيق', icon: FileSignature, title: t('services.docTitle'), desc: t('services.docDesc') },
    { key: 'عمالية', icon: HardHat, title: t('services.laborTitle'), desc: t('services.laborDesc') },
  ];

  const prices = [
    { key: 'احوال شخصية', icon: Scale, title: t('prices.personalTitle'), price: 300, features: t('prices.personalF') },
    { key: 'تجارية', icon: Briefcase, title: t('prices.commercialTitle'), price: 750, features: t('prices.commercialF'), popular: true },
    { key: 'عامة', icon: ClipboardList, title: t('prices.generalTitle'), price: 500, features: t('prices.generalF') },
    { key: 'التوثيق', icon: FileSignature, title: t('prices.docTitle'), price: 750, features: t('prices.docF') },
    { key: 'عمالية', icon: HardHat, title: t('prices.laborTitle'), price: 500, features: t('prices.laborF') },
  ];

  const inputClass =
    'w-full bg-cream border border-gold-200 text-ink px-4 py-3 rounded-sm focus:outline-none focus:border-brand-600 focus:ring-1 focus:ring-brand-600';

  const DiscountNote = () => (
    <div className="mt-12 max-w-3xl mx-auto bg-sand border-s-4 border-gold-500 p-6 flex items-start gap-4">
      <Lightbulb className="text-gold-600 shrink-0 mt-1" size={26} />
      <div>
        <h4 className="text-lg font-bold text-brand-600 mb-1">{t('services.discountTitle')}</h4>
        <p className="text-ink/80 leading-relaxed">
          {t('services.discountBody')}
          <span className="block text-sm text-ink/60 mt-1">{t('services.discountNote')}</span>
        </p>
      </div>
    </div>
  );

  return (
    <div className="w-full bg-cream text-ink">
      {/* Navigation */}
      <nav className="fixed w-full top-0 bg-cream/95 backdrop-blur border-b border-gold-200 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          <a href="#" className="flex items-center">
            <BrandLogo alt={t('hero.logoAlt')} markClass="h-10 md:h-11 w-auto" wordClass="h-8 md:h-10 w-auto" />
          </a>

          {/* Desktop Menu */}
          <div className="hidden lg:flex gap-8">
            <a href="#services" className="text-ink/80 hover:text-brand-600 font-medium transition">{t('nav.services')}</a>
            <a href="#prices" className="text-ink/80 hover:text-brand-600 font-medium transition">{t('nav.prices')}</a>
            <a href="#about" className="text-ink/80 hover:text-brand-600 font-medium transition">{t('nav.about')}</a>
            <a href="#contact" className="text-ink/80 hover:text-brand-600 font-medium transition">{t('nav.contact')}</a>
          </div>

          <div className="hidden lg:flex gap-3 items-center">
            <LanguageToggle className="border-gold-300 text-ink/80 hover:border-brand-600 hover:text-brand-600 !rounded-sm" />
            <button onClick={() => navigate(accountPath)} className="flex items-center gap-2 text-ink/80 hover:text-brand-600 font-medium transition">
              {user ? <LayoutDashboard size={20} /> : <LogIn size={20} />}
              {accountLabel}
            </button>
            <button onClick={() => openBookingForm()} className="bg-brand-600 hover:bg-brand-700 text-white px-6 py-2 rounded-sm font-semibold transition">
              {t('nav.book')}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <LanguageToggle className="border-gold-300 text-ink/80 !rounded-sm" />
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-brand-600">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-cream border-t border-gold-200 py-4 px-4 space-y-3">
            <a href="#services" onClick={() => setIsMenuOpen(false)} className="block text-ink/80 hover:text-brand-600 font-medium py-2">{t('nav.services')}</a>
            <a href="#prices" onClick={() => setIsMenuOpen(false)} className="block text-ink/80 hover:text-brand-600 font-medium py-2">{t('nav.prices')}</a>
            <a href="#about" onClick={() => setIsMenuOpen(false)} className="block text-ink/80 hover:text-brand-600 font-medium py-2">{t('nav.about')}</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="block text-ink/80 hover:text-brand-600 font-medium py-2">{t('nav.contact')}</a>
            <button onClick={() => {setIsMenuOpen(false); navigate(accountPath);}} className="w-full border border-brand-600 text-brand-600 px-4 py-3 rounded-sm font-semibold text-center transition">
              {accountLabel}
            </button>
            <button onClick={() => {setIsMenuOpen(false); openBookingForm();}} className="w-full bg-brand-600 hover:bg-brand-700 text-white px-4 py-3 rounded-sm font-semibold text-center transition">{t('nav.book')}</button>
          </div>
        )}
      </nav>

      {/* Hero Section — بنمط غلاف البروفايل */}
      <section className="profile-cover overflow-hidden pt-36 pb-24 px-4">
        <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <div>
            <p className="hero-enter eyebrow text-gold-400 mb-6">{plain(t('hero.badge'))}</p>
            <h1 className="hero-enter-2 mb-8">
              <span className="sr-only">{t('hero.titleBefore')}{t('hero.titleName')}{t('hero.titleAfter')}</span>
              {/* العنوان بخط البروفايل (الخط المستخرج من ملف البروفايل) */}
              <img
                src={lang === 'ar' ? '/brand/wordmark-ar-light.png' : '/brand/wordmark-en-light.png'}
                alt=""
                aria-hidden="true"
                className="block w-full max-w-md md:max-w-xl"
              />
            </h1>
            <span className="gold-rule mb-6"></span>
            <p className="hero-enter-3 text-lg md:text-xl text-brand-100 mb-10 leading-relaxed">
              {t('hero.subtitle')}
            </p>
            <div className="hero-enter-3 flex gap-4 flex-wrap">
              <button
                onClick={() => openBookingForm('احوال شخصية')}
                className="bg-gold-500 hover:bg-gold-400 text-brand-900 px-8 py-4 rounded-sm font-bold text-lg transition flex items-center gap-2"
              >
                {t('hero.bookBtn')} <ArrowRight size={20} />
              </button>
              <a href="#contact" className="border border-white/60 text-white hover:bg-white/10 px-8 py-4 rounded-sm font-bold text-lg transition">
                {t('hero.contactBtn')}
              </a>
            </div>
          </div>

          <div className="hero-enter-card">
            <div className="border border-white/25 p-10 md:p-12 text-center">
              <BrandMark tone="light" className="h-28 w-auto mx-auto mb-8" />
              <span className="gold-rule mx-auto mb-8"></span>
              <h3 className="font-display text-2xl font-bold text-white mb-2">{t('hero.cardTitle')}</h3>
              <p className="text-brand-100 mb-8">{t('hero.cardSubtitle')}</p>
              <div className="space-y-3 text-start max-w-xs mx-auto">
                {[t('hero.cardF1'), t('hero.cardF2'), t('hero.cardF3')].map((f, i) => (
                  <div key={i} className="flex items-center gap-3 text-brand-50">
                    <span className="w-2 h-2 bg-gold-500 shrink-0"></span>
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="gold-band"></div>

      {/* Mission / Goal Section */}
      <section className="py-24 px-4 bg-cream">
        <div className="max-w-5xl mx-auto">
          <SectionHead eyebrow={t('mission.badge')} title={t('mission.title')} />
          <div className="max-w-3xl mx-auto text-center -mt-6 mb-14">
            <p className="text-xl text-ink/80 leading-loose mb-4">{t('mission.p1')}</p>
            <p className="text-lg text-ink/60 leading-loose">{t('mission.p2')}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 text-start">
            {[
              { icon: ShieldCheck, title: t('mission.c1Title'), body: t('mission.c1Body'), dark: false },
              { icon: Scale, title: t('mission.c2Title'), body: t('mission.c2Body'), dark: true },
              { icon: Handshake, title: t('mission.c3Title'), body: t('mission.c3Body'), dark: false },
            ].map(({ icon: Icon, title, body, dark }, i) => (
              <div key={i} className={`profile-card p-8 border-t-2 ${dark ? 'bg-brand-600 border-gold-500 text-white' : 'bg-sand border-brand-600'}`}>
                <Icon className={dark ? 'text-gold-400 mb-4' : 'text-brand-600 mb-4'} size={34} strokeWidth={1.5} />
                <h3 className={`font-display text-2xl font-bold mb-2 ${dark ? 'text-white' : 'text-brand-600'}`}>{title}</h3>
                <p className={`leading-relaxed ${dark ? 'text-brand-100' : 'text-ink/70'}`}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-4 bg-brand-600">
        <div className="max-w-6xl mx-auto">
          <SectionHead light eyebrow={t('services.badge')} title={t('services.title')} subtitle={t('services.subtitle')} />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(({ key, icon: Icon, title, desc }, i) => (
              <div
                key={key}
                className="profile-card bg-cream border-t-2 border-gold-500 p-8 cursor-pointer flex flex-col"
                onClick={() => openBookingForm(key)}
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-display text-4xl font-bold text-gold-500">{String(i + 1).padStart(2, '0')}</span>
                  <Icon className="text-brand-600" size={32} strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-2xl font-bold text-brand-600 mb-3">{title}</h3>
                <p className="text-ink/75 mb-6 leading-relaxed flex-1">{desc}</p>
                <button onClick={(e) => { e.stopPropagation(); openBookingForm(key); }} className="flex items-center text-brand-600 font-semibold hover:gap-3 transition-all gap-2">
                  {t('services.book')} <ArrowRight size={20} />
                </button>
              </div>
            ))}
          </div>

          <DiscountNote />
        </div>
      </section>

      {/* Prices Section */}
      <section id="prices" className="py-24 px-4 bg-sand">
        <div className="max-w-6xl mx-auto">
          <SectionHead title={t('prices.title')} subtitle={t('prices.subtitle')} />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {prices.map(({ key, icon: Icon, title, price, features, popular }) => (
              <div
                key={key}
                className={`profile-card bg-cream p-8 relative flex flex-col border-t-2 ${popular ? 'border-gold-500 ring-1 ring-gold-500' : 'border-brand-600'}`}
              >
                {popular && (
                  <div className="absolute -top-3.5 start-8 bg-gold-500 text-brand-900 px-4 py-1 text-sm font-bold">{t('prices.popular')}</div>
                )}
                <Icon className="text-brand-600 mb-4" size={32} strokeWidth={1.5} />
                <h3 className="font-display text-2xl font-bold text-brand-600 mb-2">{title}</h3>
                <div className="text-4xl font-bold text-ink mb-6">
                  {price} <span className="text-lg font-medium text-ink/60">{t('prices.currency')}</span>
                </div>
                <ul className="space-y-3 mb-8 text-ink/80 flex-1">
                  {features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2"><Check size={18} className="text-gold-600 shrink-0" /> {f}</li>
                  ))}
                </ul>
                <button
                  onClick={() => openBookingForm(key)}
                  className={`w-full py-3 rounded-sm font-bold transition ${popular ? 'bg-gold-500 hover:bg-gold-400 text-brand-900' : 'bg-brand-600 hover:bg-brand-700 text-white'}`}
                >
                  {t('prices.book')}
                </button>
              </div>
            ))}
          </div>

          <DiscountNote />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 bg-cream">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <div>
            <SectionHead center={false} eyebrow={t('nav.about')} title={t('about.title')} />
            <p className="text-lg text-ink/80 mb-6 leading-relaxed -mt-6">{t('about.p1')}</p>
            <p className="text-lg text-ink/80 mb-8 leading-relaxed">{t('about.p2')}</p>
            <div className="space-y-5">
              {[
                [t('about.f1Title'), t('about.f1Body')],
                [t('about.f2Title'), t('about.f2Body')],
                [t('about.f3Title'), t('about.f3Body')],
              ].map(([title, body], i) => (
                <div key={i} className="flex items-start gap-4">
                  <span className="w-2.5 h-2.5 bg-brand-600 mt-2.5 shrink-0"></span>
                  <div>
                    <h4 className="text-lg font-bold text-brand-600">{title}</h4>
                    <p className="text-ink/70">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 border-t border-b border-brand-600">
            {[
              ['50+', t('about.stat1')],
              ['100%', t('about.stat2')],
              ['24/7', t('about.stat3')],
              [t('about.stat4City'), t('about.stat4')],
            ].map(([num, label], i) => (
              <div key={i} className={`p-8 ${i % 2 === 0 ? 'border-e' : ''} ${i < 2 ? 'border-b' : ''} border-gold-200 ${i === 1 || i === 2 ? 'bg-sand' : ''}`}>
                <div className="font-display text-5xl font-bold text-brand-600 mb-2">{num}</div>
                <p className="text-ink/70">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section — بنمط الصفحة الأخيرة من البروفايل */}
      <section id="contact" className="py-24 px-4 bg-brand-600">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <SectionHead light center={false} title={t('contact.title')} />

              <div className="space-y-6 mb-10 -mt-4">
                {[
                  { icon: User, title: t('contact.gmTitle'), body: <p className="text-white text-lg">{t('contact.gmName')}</p> },
                  { icon: Phone, title: t('contact.phoneTitle'), body: (
                    <div className="space-y-0.5">
                      <a href="https://wa.me/966590164400" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gold-300 text-lg block" dir="ltr">
                        0590164400
                      </a>
                      <a href="tel:+966126069977" className="text-white hover:text-gold-300 text-lg block" dir="ltr">012 606 9977</a>
                      <a href="tel:+966126068606" className="text-white hover:text-gold-300 text-lg block" dir="ltr">012 606 8606</a>
                    </div>
                  ) },
                  { icon: Mail, title: t('contact.emailTitle'), body: (
                    <div className="space-y-0.5">
                      <a href="mailto:info@sfm.com.sa" className="text-white hover:text-gold-300 text-lg block">info@sfm.com.sa</a>
                      <a href="mailto:mr.alwzzan@gmail.com" className="text-white hover:text-gold-300 text-lg block">mr.alwzzan@gmail.com</a>
                    </div>
                  ) },
                  { icon: BadgeCheck, title: t('contact.licenseTitle'), body: <p className="text-white text-lg" dir="ltr">32/408</p> },
                  { icon: MapPin, title: t('contact.addrTitle'), body: (
                    <>
                      <p className="text-white">{t('contact.addr1')}</p>
                      <p className="text-brand-100">{t('contact.addr2')}</p>
                    </>
                  ) },
                  { icon: Clock, title: t('contact.hoursTitle'), body: (
                    <>
                      <p className="text-white">{t('contact.hours1')}</p>
                      <p className="text-white">{t('contact.hours2')}</p>
                    </>
                  ) },
                ].map(({ icon: Icon, title, body }, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <span className="bg-cream text-brand-600 p-2.5 shrink-0"><Icon size={22} strokeWidth={1.6} /></span>
                    <div>
                      <h4 className="text-sm font-medium text-brand-200 mb-0.5">{title}</h4>
                      {body}
                    </div>
                  </div>
                ))}
              </div>

              <a href="https://maps.google.com/?q=برج+الشاشة+جدة" target="_blank" rel="noopener noreferrer" className="inline-block bg-gold-500 hover:bg-gold-400 text-brand-900 px-8 py-3 rounded-sm font-bold transition">
                {t('contact.mapBtn')}
              </a>
            </div>

            <form onSubmit={handleContactSubmit} className="bg-cream p-8 border-t-2 border-gold-500">
              <h3 className="font-display text-2xl font-bold text-brand-600 mb-6">{t('contact.formTitle')}</h3>

              <div className="mb-4">
                <label className="block text-ink/80 font-semibold mb-2">{t('contact.name')}</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className={inputClass}
                  placeholder={t('contact.namePh')}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block text-ink/80 font-semibold mb-2">{t('contact.email')}</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className={inputClass}
                  placeholder="example@email.com"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block text-ink/80 font-semibold mb-2">{t('contact.phone')}</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className={inputClass}
                  placeholder="0551234567"
                  required
                />
              </div>

              <div className="mb-6">
                <label className="block text-ink/80 font-semibold mb-2">{t('contact.message')}</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className={`${inputClass} h-32 resize-none`}
                  placeholder={t('contact.messagePh')}
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 rounded-sm transition"
              >
                {t('contact.send')}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* App CTA Section */}
      <section className="py-24 px-4 bg-cream">
        <div className="max-w-4xl mx-auto text-center">
          <BrandMark className="h-16 w-auto mx-auto mb-8" />
          <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-600 mb-5">{t('cta.title')}</h2>
          <span className="gold-rule mx-auto mb-6"></span>
          <p className="text-xl text-ink/70 mb-10 max-w-2xl mx-auto">
            {t('cta.body')}
          </p>
          <button onClick={() => openBookingForm('احوال شخصية')} className="bg-brand-600 hover:bg-brand-700 text-white px-12 py-4 rounded-sm font-bold text-lg transition">
            {t('cta.btn')}
          </button>
          <p className="text-ink/60 mt-6 text-sm">
            {t('cta.note')}
          </p>
        </div>
      </section>

      {/* Footer */}
      <div className="gold-band"></div>
      <footer className="bg-brand-900 text-brand-100 py-14 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-10 mb-10">
            <div>
              <div className="mb-5">
                <BrandLogo tone="light" alt={t('hero.logoAlt')} markClass="h-12 w-auto" wordClass="h-10 w-auto" />
              </div>
              <p className="text-sm mb-4">{t('footer.tagline')}</p>
              <div className="border-t border-white/15 pt-4 space-y-1.5">
                <p className="text-xs text-gold-400">{t('footer.gmLabel')}</p>
                <p className="text-white font-bold">{t('footer.gmName')}</p>
                <p className="text-sm flex items-center gap-2"><Phone size={14} className="text-gold-400" /><a href="tel:0551055959" className="hover:text-white transition"><span dir="ltr">0551055959</span></a></p>
                <p className="text-sm flex items-center gap-2"><Mail size={14} className="text-gold-400" /><a href="mailto:mr.alwzzan@gmail.com" className="hover:text-white transition">mr.alwzzan@gmail.com</a></p>
                <a href="https://x.com/lawyeralwazzan" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm hover:text-white transition pt-1">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true" className="text-gold-400">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                  <span dir="ltr">@lawyeralwazzan</span>
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-gold-400 font-bold mb-4">{t('footer.quickLinks')}</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#services" className="hover:text-white transition">{t('nav.services')}</a></li>
                <li><a href="#prices" className="hover:text-white transition">{t('nav.prices')}</a></li>
                <li><a href="#about" className="hover:text-white transition">{t('nav.about')}</a></li>
                <li><a href="#contact" className="hover:text-white transition">{t('nav.contact')}</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-gold-400 font-bold mb-4">{t('footer.quickContact')}</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2"><Phone size={14} className="text-gold-400" /><span dir="ltr">0590164400</span> {t('footer.office')}</li>
                <li className="flex items-center gap-2"><Phone size={14} className="text-gold-400" /><a href="tel:+966126069977" className="hover:text-white transition"><span dir="ltr">012 606 9977</span></a> {t('footer.landline')}</li>
                <li className="flex items-center gap-2"><Phone size={14} className="text-gold-400" /><a href="tel:+966126068606" className="hover:text-white transition"><span dir="ltr">012 606 8606</span></a> {t('footer.landline')}</li>
                <li className="flex items-center gap-2"><Phone size={14} className="text-gold-400" /><a href="https://wa.me/966551055959" target="_blank" rel="noopener noreferrer" className="hover:text-white transition"><span dir="ltr">0551055959</span> {t('footer.whatsapp')}</a></li>
                <li className="flex items-center gap-2"><Mail size={14} className="text-gold-400" /><a href="mailto:info@sfm.com.sa" className="hover:text-white transition">info@sfm.com.sa</a></li>
                <li className="flex items-center gap-2"><Mail size={14} className="text-gold-400" /><a href="mailto:mr.alwzzan@gmail.com" className="hover:text-white transition">mr.alwzzan@gmail.com</a></li>
                <li>{t('footer.addr')}</li>
                <li>{t('footer.hours')}</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/15 pt-8 text-center text-sm">
            <p>{t('footer.copyright')}</p>
            <p className="mt-2 text-gold-400">{t('footer.license')}</p>
            <p className="mt-2 text-brand-200">{t('footer.built')}</p>
          </div>
        </div>
      </footer>

      {/* زر واتساب عائم للتواصل السريع */}
      <a
        href="https://wa.me/966551055959"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('whatsappAria')}
        className="fixed bottom-6 left-6 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-2xl transition hover:scale-110 flex items-center justify-center"
      >
        <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" aria-hidden="true">
          <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 0 1 8.413 3.488 11.82 11.82 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.978-.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
        </svg>
      </a>
    </div>
  );
}
