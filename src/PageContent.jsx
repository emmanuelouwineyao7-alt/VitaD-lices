export default function PageContent({
  onSubmit,
  onMenuToggle,
  onNavLinksClick,
  menuOpen,
  splashExiting,
  splashVisible,
  testimonials,
  testimonialSubmitted,
  contactSubmitted,
}) {
  return (
    <div className="react-page" onSubmit={onSubmit}>
    <div
      id="splash"
      className={splashExiting ? 'exit' : ''}
      style={{ display: splashVisible ? undefined : 'none' }}
    >
      <div className="splash-bg" />
      <div className="splash-rings" />
      <div className="splash-rings" />
      <div className="splash-rings" />
      <div className="splash-emoji">
        {"🥛"}
      </div>
      <div className="splash-logo">
        {"Vita"}
        <span>
          {"Délices"}
        </span>
      </div>
      <div className="splash-tagline">
        {"Artisanal · Frais · Togo"}
      </div>
      <div className="splash-bar">
        <div className="splash-bar-fill" />
      </div>
    </div>
    <a href="https://wa.me/+22893356581?text=Bonjour%20YaourtMa%20!%20Je%20voudrais%20commander." target="_blank" className="wa-float" title="Commander via WhatsApp">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
      </svg>
    </a>
    <nav id="nav">
      <div className="nav-logo">
        {"Vita"}
        <span>
          {"Délices"}
        </span>
      </div>
      <ul
        className={menuOpen ? 'nav-links mobile-open' : 'nav-links'}
        onClick={onNavLinksClick}
      >
        <li>
          <a href="#produits">
            {"Produits"}
          </a>
        </li>
        <li>
          <a href="#pourquoi">
            {"À propos"}
          </a>
        </li>
        <li>
          <a href="#commander">
            {"Commander"}
          </a>
        </li>
        <li>
          <a href="#temoignages">
            {"Avis"}
          </a>
        </li>
        <li>
          <a href="#contact">
            {"Contact"}
          </a>
        </li>
      </ul>
      <a href="https://wa.me/+22893356581?text=Bonjour%20!%20Commander%20maintenant." target="_blank" className="nav-btn">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
        {"\n    Commander\n  "}
      </a>
      <button
        className="hamburger"
        id="ham"
        type="button"
        aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        aria-expanded={menuOpen}
        onClick={onMenuToggle}
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
    <section id="hero">
      <div className="kente-strip top" />
      <div className="hero-circle hc1" />
      <div className="hero-circle hc2" />
      <div className="hero-circle hc3" />
      <span className="fruit">
        {"🥭"}
      </span>
      <span className="fruit">
        {"🍓"}
      </span>
      <span className="fruit">
        {"🍍"}
      </span>
      <span className="fruit">
        {"🥥"}
      </span>
      <span className="fruit">
        {"🌸"}
      </span>
      <div className="hero-content">
        <div className="hero-eyebrow">
          {"🌍 Fait au Togo · 100% Artisanal"}
        </div>
        <h1 className="hero-title">
          {"\n      Yaourts"}
          <br />
          <span className="line2">
            {"Frais &"}
          </span>
          <span className="line3">
            {"Savoureux"}
          </span>
        </h1>
        <p className="hero-sub">
          {"\n      Préparés chaque avec du lait en poudre premium, des fruits frais et tout l'amour\n      de nos producteurs togolais. Commandez facilement via WhatsApp.\n    "}
        </p>
        <div className="hero-btns">
          <a href="https://wa.me/+22893356581?text=Bonjour%20YaourtMa%20!%20Je%20veux%20commander." target="_blank" className="btn-hero-wa">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            {"\n        Commander via WhatsApp\n      "}
          </a>
          <a href="#produits" className="btn-hero-ghost">
            {"Voir nos saveurs ↓"}
          </a>
        </div>
      </div>
      <div className="hero-right">
        <div className="hero-pot" style={{position: "relative"}}>
          {"\n      🥛\n      "}
          <div className="orbit-badge ob1">
            <span className="ob-icon">
              {"🌿"}
            </span>
            <div>
              <div className="ob-val">
                {"100%"}
              </div>
              <div style={{fontSize: "0.68rem", color: "#8B5E3C"}}>
                {"Naturel"}
              </div>
            </div>
          </div>
          <div className="orbit-badge ob2">
            <span className="ob-icon">
              {"⚡"}
            </span>
            <div>
              <div className="ob-val">
                {"< 2h"}
              </div>
              <div style={{fontSize: "0.68rem", color: "#8B5E3C"}}>
                {"Livraison"}
              </div>
            </div>
          </div>
          <div className="orbit-badge ob3">
            <span className="ob-icon">
              {"⭐"}
            </span>
            <div>
              <div className="ob-val">
                {"4.9/5"}
              </div>
              <div style={{fontSize: "0.68rem", color: "#8B5E3C"}}>
                {"Avis clients"}
              </div>
            </div>
          </div>
        </div>
        <div className="hero-badges">
          <div className="hero-badge-item">
            <div className="badge-val">
              {"500+"}
            </div>
            <div className="badge-lbl">
              {"Clients"}
            </div>
          </div>
          <div className="hero-badge-item">
            <div className="badge-val">
              {"6"}
            </div>
            <div className="badge-lbl">
              {"Saveurs"}
            </div>
          </div>
          <div className="hero-badge-item">
            <div className="badge-val">
              {"7j/7"}
            </div>
            <div className="badge-lbl">
              {"Ouvert"}
            </div>
          </div>
        </div>
      </div>
      <div className="kente-strip" />
    </section>
    <div className="marquee-wrap">
      <div className="marquee-track" id="mtrack">
        <span className="marquee-item">
          <span className="marquee-dot" />
          {"Yaourt Nature"}
        </span>
        <span className="marquee-item">
          <span className="marquee-dot" />
          {"Yaourt Fraise 🍓"}
        </span>
        <span className="marquee-item">
          <span className="marquee-dot" />
          {"Yaourt Mangue 🥭"}
        </span>
        <span className="marquee-item">
          <span className="marquee-dot" />
          {"Yaourt Bissap 🌺"}
        </span>
        <span className="marquee-item">
          <span className="marquee-dot" />
          {"Yaourt Coco 🥥"}
        </span>
        <span className="marquee-item">
          <span className="marquee-dot" />
          {"Yaourt Gingembre 🫚"}
        </span>
        <span className="marquee-item">
          <span className="marquee-dot" />
          {"Livraison rapide 🛵"}
        </span>
        <span className="marquee-item">
          <span className="marquee-dot" />
          {"Sans conservateurs ✅"}
        </span>
        <span className="marquee-item">
          <span className="marquee-dot" />
          {"Fait au Togo 🇹🇬"}
        </span>
        <span className="marquee-item">
          <span className="marquee-dot" />
          {"Yaourt Nature"}
        </span>
        <span className="marquee-item">
          <span className="marquee-dot" />
          {"Yaourt Fraise 🍓"}
        </span>
        <span className="marquee-item">
          <span className="marquee-dot" />
          {"Yaourt Mangue 🥭"}
        </span>
        <span className="marquee-item">
          <span className="marquee-dot" />
          {"Yaourt Bissap 🌺"}
        </span>
        <span className="marquee-item">
          <span className="marquee-dot" />
          {"Yaourt Coco 🥥"}
        </span>
        <span className="marquee-item">
          <span className="marquee-dot" />
          {"Yaourt Gingembre 🫚"}
        </span>
        <span className="marquee-item">
          <span className="marquee-dot" />
          {"Livraison rapide 🛵"}
        </span>
        <span className="marquee-item">
          <span className="marquee-dot" />
          {"Sans conservateurs ✅"}
        </span>
        <span className="marquee-item">
          <span className="marquee-dot" />
          {"Fait au Togo 🇹🇬"}
        </span>
      </div>
    </div>
    <section id="produits">
      <div className="prod-header fade">
        <span className="section-eyebrow">
          {"Nos saveurs"}
        </span>
        <h2 className="section-title">
          {"Choisissez votre préféré"}
        </h2>
        <p className="section-sub">
          {"6 recettes exclusives élaborées avec les meilleurs fruits locaux du Togo."}
        </p>
      </div>
      <div className="prod-grid">
        <div className="prod-card c-nature fade">
          <div className="prod-top">
            <span className="prod-emoji">
              {"🥄"}
            </span>
          </div>
          <div className="prod-ribbon">
            {"Bestseller"}
          </div>
          <div className="prod-body">
            <div className="prod-name">
              {"Nature Crémeux"}
            </div>
            <div className="prod-desc">
              {"Le classique revisité — lait entier frais, ferments lactiques naturels. Doux, onctueux, sans sucre ajouté."}
            </div>
            <div className="prod-footer">
              <div className="prod-price">
                {"500 FCFA "}
                <small>
                  {"/ pot"}
                </small>
              </div>
              <a href="https://wa.me/+22893356581?text=Bonjour%20!%20Je%20voudrais%20commander%20du%20Yaourt%20Nature." target="_blank" className="btn-wa-small">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                {"\n            Commander\n          "}
              </a>
            </div>
          </div>
        </div>
        <div className="prod-card c-fraise fade">
          <div className="prod-top">
            <span className="prod-emoji">
              {"🍓"}
            </span>
          </div>
          <div className="prod-body">
            <div className="prod-name">
              {"Fraise du Jardin"}
            </div>
            <div className="prod-desc">
              {"De vraies fraises mixées à froid pour préserver tout leur arôme. Acidulé, fruité, irrésistible."}
            </div>
            <div className="prod-footer">
              <div className="prod-price">
                {"600 FCFA "}
                <small>
                  {"/ pot"}
                </small>
              </div>
              <a href="https://wa.me/+22893356581?text=Bonjour%20!%20Je%20voudrais%20commander%20du%20Yaourt%20Fraise." target="_blank" className="btn-wa-small">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                {"\n            Commander\n          "}
              </a>
            </div>
          </div>
        </div>
        <div className="prod-card c-mangue fade">
          <div className="prod-top">
            <span className="prod-emoji">
              {"🥭"}
            </span>
          </div>
          <div className="prod-ribbon vert">
            {"Nouveau"}
          </div>
          <div className="prod-body">
            <div className="prod-name">
              {"Mangue Tropicale"}
            </div>
            <div className="prod-desc">
              {"La reine des fruits d'Afrique de l'Ouest dans votre yaourt. Sucrée, parfumée, profondément estivale."}
            </div>
            <div className="prod-footer">
              <div className="prod-price">
                {"650 FCFA "}
                <small>
                  {"/ pot"}
                </small>
              </div>
              <a href="https://wa.me/+22893356581?text=Bonjour%20!%20Je%20voudrais%20commander%20du%20Yaourt%20Mangue." target="_blank" className="btn-wa-small">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                {"\n            Commander\n          "}
              </a>
            </div>
          </div>
        </div>
        <div className="prod-card c-bissap fade">
          <div className="prod-top">
            <span className="prod-emoji">
              {"🌺"}
            </span>
          </div>
          <div className="prod-ribbon">
            {"Spécial Togo"}
          </div>
          <div className="prod-body">
            <div className="prod-name">
              {"Bissap (Hibiscus)"}
            </div>
            <div className="prod-desc">
              {"Infusion d'hibiscus local au cœur du yaourt. Légèrement acidulé, profondément africain et magnifiquement violet."}
            </div>
            <div className="prod-footer">
              <div className="prod-price">
                {"650 FCFA "}
                <small>
                  {"/ pot"}
                </small>
              </div>
              <a href="https://wa.me/+22893356581?text=Bonjour%20!%20Je%20voudrais%20commander%20du%20Yaourt%20Bissap." target="_blank" className="btn-wa-small">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                {"\n            Commander\n          "}
              </a>
            </div>
          </div>
        </div>
        <div className="prod-card c-coco fade">
          <div className="prod-top">
            <span className="prod-emoji">
              {"🥥"}
            </span>
          </div>
          <div className="prod-ribbon vert">
            {"Populaire"}
          </div>
          <div className="prod-body">
            <div className="prod-name">
              {"Noix de Coco"}
            </div>
            <div className="prod-desc">
              {"Lait de coco pressé à froid mélangé à notre yaourt artisanal. Onctueux, exotique, une douceur tropicale rare."}
            </div>
            <div className="prod-footer">
              <div className="prod-price">
                {"700 FCFA "}
                <small>
                  {"/ pot"}
                </small>
              </div>
              <a href="https://wa.me/+22893356581?text=Bonjour%20!%20Je%20voudrais%20commander%20du%20Yaourt%20Noix%20de%20Coco." target="_blank" className="btn-wa-small">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                {"\n            Commander\n          "}
              </a>
            </div>
          </div>
        </div>
        <div className="prod-card c-gingembre fade">
          <div className="prod-top">
            <span className="prod-emoji">
              {"🫚"}
            </span>
          </div>
          <div className="prod-ribbon vert">
            {"Nouveau"}
          </div>
          <div className="prod-body">
            <div className="prod-name">
              {"Gingembre & Miel"}
            </div>
            <div className="prod-desc">
              {"La chaleur enveloppante du gingembre frais mariée au miel de nos producteurs. Tonique, puissant, unique."}
            </div>
            <div className="prod-footer">
              <div className="prod-price">
                {"700 FCFA "}
                <small>
                  {"/ pot"}
                </small>
              </div>
              <a href="https://wa.me/+22893356581?text=Bonjour%20!%20Je%20voudrais%20commander%20du%20Yaourt%20Gingembre%20Miel." target="_blank" className="btn-wa-small">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                {"\n            Commander\n          "}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section id="pourquoi">
      <div className="pourquoi-grid">
        <div className="fade">
          <span className="section-eyebrow">
            {"Notre différence"}
          </span>
          <h2 className="section-title">
            {"Artisanal,"}
            <br />
            {"local et fier"}
          </h2>
          <p className="section-sub">
            {"Nous soutenons les producteurs togolais en utilisant exclusivement des ingrédients locaux frais."}
          </p>
          <div className="kente-deco" />
          <div className="feats">
            <div className="feat">
              <div className="feat-icon fi-sun">
                {"☀️"}
              </div>
              <div className="feat-body">
                <h4>
                  {"Préparé chaque matin"}
                </h4>
                <p>
                  {"Nos yaourts sont fabriqués avant l'aube pour garantir une fraîcheur absolue à la livraison."}
                </p>
              </div>
            </div>
            <div className="feat">
              <div className="feat-icon fi-green">
                {"🌿"}
              </div>
              <div className="feat-body">
                <h4>
                  {"Zéro additif, zéro conservateur"}
                </h4>
                <p>
                  {"Seulement du lait local, des ferments naturels et les vrais fruits que vous reconnaissez."}
                </p>
              </div>
            </div>
            <div className="feat">
              <div className="feat-icon fi-orange">
                {"🛵"}
              </div>
              <div className="feat-body">
                <h4>
                  {"Livraison dans toute Kara"}
                </h4>
                <p>
                  {"Commandez via WhatsApp, confirmez votre adresse — on arrive chez vous en moins de 2 heures."}
                </p>
              </div>
            </div>
            <div className="feat">
              <div className="feat-icon fi-teal">
                {"🇹🇬"}
              </div>
              <div className="feat-body">
                <h4>
                  {"100% Made in Togo"}
                </h4>
                <p>
                  {"Chaque pot contribue à soutenir l'économie locale et les agriculteurs de notre région."}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="big-pot-wrap fade">
          <div className="big-pot">
            {"🫙\n        "}
            <div className="orbit-badge ob1">
              <span className="ob-icon">
                {"🥛"}
              </span>
              <div>
                <div className="ob-val">
                  {"Lait local"}
                </div>
                <div style={{fontSize: "0.68rem", color: "#8B5E3C"}}>
                  {"Frais chaque jour"}
                </div>
              </div>
            </div>
            <div className="orbit-badge ob2">
              <span className="ob-icon">
                {"🏆"}
              </span>
              <div>
                <div className="ob-val">
                  {"+500"}
                </div>
                <div style={{fontSize: "0.68rem", color: "#8B5E3C"}}>
                  {"Clients fidèles"}
                </div>
              </div>
            </div>
            <div className="orbit-badge ob3">
              <span className="ob-icon">
                {"💚"}
              </span>
              <div>
                <div className="ob-val">
                  {"100%"}
                </div>
                <div style={{fontSize: "0.68rem", color: "#8B5E3C"}}>
                  {"Naturel"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section id="commander">
      <div className="commander-inner">
        <div className="commander-top fade">
          <span className="section-eyebrow">
            {"Simple & rapide"}
          </span>
          <h2 className="section-title">
            {"Commander en 3 étapes"}
          </h2>
          <p className="section-sub">
            {"Pas besoin d'appli, pas de compte. Juste WhatsApp et vous êtes servi."}
          </p>
        </div>
        <div className="steps fade">
          <div className="step">
            <div className="step-num">
              {"01"}
            </div>
            <div className="step-icon-big">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 8H6" />
                <circle cx="10" cy="21" r="1" />
                <circle cx="19" cy="21" r="1" />
              </svg>
            </div>
            <h3>
              {"Choisissez"}
            </h3>
            <p>
              {"Parcourez nos 6 saveurs ci-dessus et notez ce que vous voulez commander avec la quantité."}
            </p>
            <span className="step-connector">
              {"→"}
            </span>
          </div>
          <div className="step">
            <div className="step-num">
              {"02"}
            </div>
            <div className="step-icon-big">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L3 21l1.9-5.3A8.5 8.5 0 1 1 21 11.5Z" />
                <path d="M8 12h.01M12 12h.01M16 12h.01" strokeWidth="2.5" />
              </svg>
            </div>
            <h3>
              {"Envoyez"}
            </h3>
            <p>
              {"Cliquez sur \"Commander via WhatsApp\". Un message pré-rempli s'ouvre — ajoutez votre adresse et envoyez !"}
            </p>
            <span className="step-connector">
              {"→"}
            </span>
          </div>
          <div className="step">
            <div className="step-num">
              {"03"}
            </div>
            <div className="step-icon-big">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="6.5" cy="18.5" r="2.5" />
                <circle cx="18" cy="18.5" r="2.5" />
                <path d="M9 18.5h5.5l-3.5-8h4l2 4H21M7 18.5H4l2-7h4" />
              </svg>
            </div>
            <h3>
              {"Recevez"}
            </h3>
            <p>
              {"On confirme votre commande et vous livrons en moins de 2 heures. Paiement à la livraison."}
            </p>
          </div>
        </div>
        <div className="commander-cta fade">
          <a href="https://wa.me/+22893356581?text=Bonjour%20YaourtMa%20!%20Je%20voudrais%20passer%20une%20commande.%20Voici%20ce%20que%20je%20voudrais%20:" target="_blank" className="big-wa-btn">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            {"\n        Commander maintenant via WhatsApp\n      "}
          </a>
        </div>
      </div>
    </section>
    <section id="temoignages">
      <div className="testi-header fade">
        <span className="section-eyebrow">
          {"Avis clients"}
        </span>
        <h2 className="section-title">
          {"Ils adorent YaourtMa"}
        </h2>
        <p className="section-sub">
          {"Des centaines de familles à Lomé nous font confiance. Voici quelques-uns de leurs retours."}
        </p>
      </div>
      <div className="testi-grid fade">
        <div className="testi-card tc-1">
          <div className="testi-quote">
            {"\""}
          </div>
          <div className="testi-stars">
            {"★★★★★"}
          </div>
          <p className="testi-text">
            {"Le yaourt bissap est une révélation ! Jamais goûté quelque chose d'aussi rafraîchissant. Mon mari et mes enfants se battent pour le dernier pot !"}
          </p>
          <div className="testi-author">
            <div className="t-avatar">
              {"👩🏾"}
            </div>
            <div>
              <div className="t-name">
                {"Akosua T."}
              </div>
              <div className="t-loc">
                {"Lomé, Hédzranawoé"}
              </div>
            </div>
          </div>
        </div>
        <div className="testi-card tc-2">
          <div className="testi-quote">
            {"\""}
          </div>
          <div className="testi-stars">
            {"★★★★★"}
          </div>
          <p className="testi-text">
            {"Livraison ultra rapide, pot bien fermé, yaourt encore très frais. Le gingembre-miel est incroyable pour commencer la journée. Je recommande !"}
          </p>
          <div className="testi-author">
            <div className="t-avatar">
              {"👨🏾"}
            </div>
            <div>
              <div className="t-name">
                {"Kwame B."}
              </div>
              <div className="t-loc">
                {"Lomé, Agbalepedogan"}
              </div>
            </div>
          </div>
        </div>
        <div className="testi-card tc-3">
          <div className="testi-quote">
            {"\""}
          </div>
          <div className="testi-stars">
            {"★★★★☆"}
          </div>
          <p className="testi-text">
            {"Commander sur WhatsApp c'est tellement simple ! En 10 minutes j'ai confirmé et 1h30 après j'avais mes pots. Service au top, produit délicieux."}
          </p>
          <div className="testi-author">
            <div className="t-avatar">
              {"👩🏽"}
            </div>
            <div>
              <div className="t-name">
                {"Efua M."}
              </div>
              <div className="t-loc">
                {"Lomé, Bè Kpota"}
              </div>
            </div>
            {testimonials.map((testimonial) => {
              const rating = Math.max(1, Math.min(5, Number(testimonial.rating) || 5));
              const theme = rating >= 5 ? 'tc-1' : rating >= 4 ? 'tc-2' : 'tc-3';
              return (
                <div className={`testi-card ${theme}`} key={testimonial.id}>
                  <div className="testi-quote">"</div>
                  <div className="testi-stars">
                    {'★'.repeat(rating) + '☆'.repeat(5 - rating)}
                  </div>
                  <p className="testi-text">{testimonial.message}</p>
                  <div className="testi-author">
                    <div className="t-avatar">
                      {testimonial.name.trim().charAt(0).toUpperCase() || '👤'}
                    </div>
                    <div>
                      <div className="t-name">{testimonial.name}</div>
                      {testimonial.location && (
                        <div className="t-loc">{testimonial.location}</div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div />
      <div className="testi-form fade" id="testi-form">
        <h3 className="testi-form-title">
          {"Donnez votre avis ⭐"}
        </h3>
        <form id="tform">
          <div className="testi-form-grid">
            <div className="fg">
              <label htmlFor="tname">
                {"Nom"}
              </label>
              <input id="tname" type="text" placeholder="Votre nom" />
            </div>
            <div className="fg">
              <label htmlFor="tloc">
                {"Localisation (optionnel)"}
              </label>
              <input id="tloc" type="text" placeholder="Ex: Lomé, Kara…" />
            </div>
            <div className="fg">
              <label htmlFor="trating">
                {"Note"}
              </label>
              <select id="trating" defaultValue="5">
                  <option value="5">
                  {"5 - Excellent"}
                </option>
                <option value="4">
                  {"4 - Très bien"}
                </option>
                <option value="3">
                  {"3 - Bien"}
                </option>
                <option value="2">
                  {"2 - Moyen"}
                </option>
                <option value="1">
                  {"1 - Pas satisfait"}
                </option>
              </select>
            </div>
            <div className="fg">
              <label htmlFor="tmessage">
                {"Votre avis"}
              </label>
              <textarea id="tmessage" placeholder="Dites-nous ce que vous avez aimé…" />
            </div>
          </div>
          <button className="btn-send" type="submit">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <path d="M12 5v14" />
              <path d="M5 12h14" />
            </svg>
            {"\n        Publier mon avis\n      "}
          </button>
          <div
            id="tform-ok"
            style={{ display: testimonialSubmitted ? 'block' : 'none' }}
          >
            <div style={{fontSize: "3rem", marginBottom: "10px"}}>
              {"🎉"}
            </div>
            <strong style={{fontFamily: "'Poppins',sans-serif", fontSize: "1.1rem", display: "block", marginBottom: "8px", color: "var(--dark)"}}>
              {"\n          Merci pour votre avis !\n        "}
            </strong>
            {"\n        Votre témoignage a été ajouté sur cette page.\n      "}
          </div>
        </form>
      </div>
    </section>
    <section id="contact">
      <div className="contact-left fade">
        <span className="section-eyebrow">
          {"Contactez-nous"}
        </span>
        <h2 className="section-title">
          {"On est là"}
          <br />
          {"pour vous !"}
        </h2>
        <p className="section-sub">
          {"Une question, une commande en gros, une suggestion ? Écrivez-nous ou appelez-nous directement."}
        </p>
        <div className="contact-ways">
          <a href="https://wa.me/+22893356581" target="_blank" className="cway wa-cway">
            <div className="cw-ic ic-wa">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.79a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.89.34 1.83.58 2.79.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>
            <div>
              <div className="cw-info-lbl">
                {"WhatsApp & Téléphone"}
              </div>
              <div className="cw-info-val">
                {"+228 93 35 65 81"}
              </div>
            </div>
          </a>
          <a href="mailto:sylvieamewu@gmail.com" className="cway email-cway">
            <div className="cw-ic ic-mail">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </div>
            <div>
              <div className="cw-info-lbl">
                {"Email"}
              </div>
              <div className="cw-info-val">
                {"sylvieamewu@gmail.com"}
              </div>
            </div>
          </a>
          <div className="cway">
            <div className="cw-ic ic-loc">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
            </div>
            <div>
              <div className="cw-info-lbl">
                {"Zone de livraison"}
              </div>
              <div className="cw-info-val">
                {"Toute la ville de Kara"}
              </div>
            </div>
          </div>
          <div className="cway">
            <div className="cw-ic ic-time">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
            </div>
            <div>
              <div className="cw-info-lbl">
                {"Horaires de commande"}
              </div>
              <div className="cw-info-val">
                {"Lun–Dim : 6h00 – 19h00"}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="contact-form fade">
        <h3>
          {"Envoyez-nous un message ✉️"}
        </h3>
        <form
          action=""
          method="post"
          id="cform"
          style={{ display: contactSubmitted ? 'none' : undefined }}
        >
          <div className="fg-row">
            <div className="fg">
              <label htmlFor="fn">
                {"Prénom"}
              </label>
              <input id="fn" type="text" placeholder="Kofi" />
            </div>
            <div className="fg">
              <label htmlFor="ln">
                {"Nom"}
              </label>
              <input id="ln" type="text" placeholder="Mensah" />
            </div>
          </div>
          <div className="fg">
            <label htmlFor="em">
              {"Email"}
            </label>
            <input id="em" type="email" placeholder="vous@email.com" />
          </div>
          <div className="fg">
            <label htmlFor="su">
              {"Sujet"}
            </label>
            <select id="su">
              <option value="">
                {"Choisir un sujet…"}
              </option>
              <option>
                {"Question sur un produit"}
              </option>
              <option>
                {"Commande en gros / Revendeur"}
              </option>
              <option>
                {"Problème de livraison"}
              </option>
              <option>
                {"Partenariat"}
              </option>
              <option>
                {"Autre"}
              </option>
            </select>
          </div>
          <div className="fg">
            <label htmlFor="ms">
              {"Message"}
            </label>
            <textarea id="ms" placeholder="Bonjour ! Je voudrais savoir…" />
          </div>
          <button className="btn-send">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <path d="M22 2L11 13" />
              <path d="M22 2L15 22 11 13 2 9l20-7z" />
            </svg>
            {"\n        Envoyer le message\n      "}
          </button>
        </form>
        <div
          id="form-ok"
          style={{ display: contactSubmitted ? 'block' : 'none' }}
        >
          <div style={{fontSize: "3rem", marginBottom: "10px"}}>
            {"🎉"}
          </div>
          <strong style={{fontFamily: "'Poppins',sans-serif", fontSize: "1.1rem", display: "block", marginBottom: "8px", color: "var(--dark)"}}>
            {"\n        Message reçu !\n      "}
          </strong>
          {"\n      Merci ! Nous vous répondons sous 24h.\n    "}
        </div>
      </div>
    </section>
    <div className="kente-footer" />
    <footer>
      <div className="foot-top">
        <div className="foot-brand">
          <div className="nav-logo">
            {"Vita - "}
            <span style={{color: "var(--sun)"}}>
              {"Délices"}
            </span>
          </div>
          <p>
            {"Yaourts artisanaux 100% naturels, préparés chaque matin avec amour. Commandez facilement sur WhatsApp."}
          </p>
          <div className="foot-social">
            <a href="#" className="fsoc">
              {"📘"}
            </a>
            <a href="#" className="fsoc">
              {"📸"}
            </a>
            <a href="https://wa.me/+22893356581" target="_blank" className="fsoc">
              {"💬"}
            </a>
          </div>
        </div>
        <div className="foot-col">
          <h5>
            {"Navigation"}
          </h5>
          <ul>
            <li>
              <a href="#produits">
                {"Nos produits"}
              </a>
            </li>
            <li>
              <a href="#pourquoi">
                {"À propos"}
              </a>
            </li>
            <li>
              <a href="#commander">
                {"Commander"}
              </a>
            </li>
            <li>
              <a href="#temoignages">
                {"Avis"}
              </a>
            </li>
            <li>
              <a href="#contact">
                {"Contact"}
              </a>
            </li>
          </ul>
        </div>
        <div className="foot-col">
          <h5>
            {"Saveurs"}
          </h5>
          <ul>
            <li>
              <a href="#">
                {"Nature Crémeux"}
              </a>
            </li>
            <li>
              <a href="#">
                {"Fraise du Jardin"}
              </a>
            </li>
            <li>
              <a href="#">
                {"Mangue Tropicale"}
              </a>
            </li>
            <li>
              <a href="#">
                {"Bissap (Hibiscus)"}
              </a>
            </li>
            <li>
              <a href="#">
                {"Noix de Coco"}
              </a>
            </li>
            <li>
              <a href="#">
                {"Gingembre & Miel"}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="foot-bottom">
        <span>
          {"© 2025 Vita - Délice · Kara, Togo 🇹🇬"}
        </span>
        <span>
          {"Fait avec ❤️ pour les amoureux du bon yaourt"}
        </span>
      </div>
    </footer>
    </div>
  );
}
