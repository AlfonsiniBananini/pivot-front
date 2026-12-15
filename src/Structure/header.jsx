import { useMemo, useRef, useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Fuse from 'fuse.js';
import { useDebounce } from 'use-debounce';
import './header.css';
import MenuPop from '../Pop-up/menu-pop-up';
import icon from '../icons/Code_Generated_Image.png';
import Clima from './Clima.jsx';
import './Clima.css';
import { apiUrl } from '../api';
import { TbSearch, TbX } from 'react-icons/tb';

const businessCategories = [
    { endpoint: 'businesses/hotels', category: 'Hotel', route: 'hotel' },
    { endpoint: 'businesses/restaurants', category: 'Restaurante', route: 'restaurante' },
    { endpoint: 'businesses/tourist-spots', category: 'Sitio turístico', route: 'sitio' },
];

// eslint-disable-next-line react/prop-types
const Header = ({ changeView, currentView }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [isScrolled, setIsScrolled] = useState(false);
    const [compactExpanded, setCompactExpanded] = useState(false);
    const [activeTab, setActiveTab] = useState(currentView || 'hoteles');
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [debouncedQuery] = useDebounce(searchQuery, 300);
    const [businesses, setBusinesses] = useState([]);
    const [searchLoading, setSearchLoading] = useState(false);
    const [searchError, setSearchError] = useState('');
    const [catalogLoaded, setCatalogLoaded] = useState(false);
    const [searchRetry, setSearchRetry] = useState(0);
    const [usuario, setUsuario] = useState(null);
    const [headerHeight, setHeaderHeight] = useState(0);
    const headerRef = useRef(null);

    useEffect(() => {
        if (currentView) {
            setActiveTab(currentView);
        }
    }, [currentView]);

    const currentActiveNav = useMemo(() => {
        if (searchOpen) return 'buscar';
        if (location.pathname.startsWith('/hotel')) return 'hoteles';
        if (location.pathname.startsWith('/restaurante')) return 'restaurantes';
        if (location.pathname.startsWith('/sitio')) return 'puntos';
        if (location.pathname === '/') return activeTab;
        return '';
    }, [searchOpen, location.pathname, activeTab]);

    const fuse = useMemo(() => new Fuse(businesses, {
        keys: [
            { name: 'nombre', weight: 0.8 },
            { name: 'categoria', weight: 0.2 },
        ],
        threshold: 0.35,
        ignoreLocation: true,
        minMatchCharLength: 2,
    }), [businesses]);

    const searchResults = useMemo(() => {
        const query = debouncedQuery.trim();
        return query.length >= 2
            ? fuse.search(query).slice(0, 8).map(({ item }) => item)
            : [];
    }, [debouncedQuery, fuse]);

    const consultaEscrita = searchQuery.trim();
    const consultaBuscada = debouncedQuery.trim();
    const esperandoDebounce = consultaEscrita.length >= 2 && consultaEscrita !== consultaBuscada;
    const buscando = searchLoading || esperandoDebounce;
    const sinResultados = !buscando && !searchError
        && consultaBuscada.length >= 2
        && searchResults.length === 0;

    useEffect(() => {
        const headerEl = headerRef.current?.querySelector('.header');
        if (!headerEl) return undefined;

        const medir = () => setHeaderHeight(Math.round(headerEl.getBoundingClientRect().height));
        medir();

        if (typeof ResizeObserver === 'undefined') {
            window.addEventListener('resize', medir);
            return () => window.removeEventListener('resize', medir);
        }

        const observer = new ResizeObserver(medir);
        observer.observe(headerEl);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const usuarioGuardado = localStorage.getItem('usuarioPivot');
        if (usuarioGuardado) {
            try {
                setUsuario(JSON.parse(usuarioGuardado));
            } catch {
                localStorage.removeItem('usuarioPivot');
            }
        }

        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (!searchOpen || catalogLoaded) return undefined;

        const controller = new AbortController();
        setSearchLoading(true);
        setSearchError('');

        Promise.all(businessCategories.map(async ({ endpoint, category, route }) => {
            const response = await fetch(apiUrl(endpoint), { signal: controller.signal });
            if (!response.ok) {
                throw new Error(`No se pudieron cargar los resultados (${response.status}).`);
            }

            const data = await response.json();
            if (!Array.isArray(data)) {
                throw new Error('El servidor devolvió un formato de resultados no válido.');
            }

            return data.map((business) => ({
                ...business,
                categoria: category,
                ruta: route,
            }));
        }))
            .then((catalogs) => {
                setBusinesses(catalogs.flat());
                setCatalogLoaded(true);
            })
            .catch((error) => {
                if (error.name !== 'AbortError') {
                    console.error('Error al cargar los negocios para búsqueda:', error);
                    setSearchError('No se pudieron cargar los lugares. Intenta de nuevo.');
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) setSearchLoading(false);
            });

        return () => controller.abort();
    }, [searchOpen, catalogLoaded, searchRetry]);

    useEffect(() => {
        if (!searchOpen) return undefined;

        const handleOutsideClick = (event) => {
            if (!headerRef.current?.contains(event.target)) setSearchOpen(false);
        };
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') setSearchOpen(false);
        };

        document.addEventListener('mousedown', handleOutsideClick);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handleOutsideClick);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [searchOpen]);

    const handleTabClick = (viewName) => {
        setActiveTab(viewName);
        changeView(viewName);
        setSearchOpen(false);
        setCompactExpanded(false);
        navigate('/');
    };

    const handleLogoClick = () => {
        setActiveTab('hoteles');
        changeView('hoteles');
        setSearchOpen(false);
        setCompactExpanded(false);
    };

    const openSearch = () => {
        setSearchOpen(true);
        setSearchError('');
    };

    const toggleSearch = () => {
        if (searchOpen) {
            setSearchOpen(false);
        } else {
            openSearch();
        }
    };

    const handleBusinessClick = (business) => {
        setSearchOpen(false);
        setSearchQuery('');
        setCompactExpanded(false);
        navigate(`/${business.ruta}/${business.id}`);
    };

    return (
        <div ref={headerRef}>
            <header className={`header ${isScrolled ? 'scrolled' : ''} ${compactExpanded ? 'compact-expanded' : ''}`}>
                <div className="top-nav">
                    <div className="top-nav-col col-left">
                        <Link to="/" className="logo logo-home-link" aria-label="Ir al inicio" onClick={handleLogoClick}>
                            <img src={icon} alt="Logo Pivot" className="logo-icon" />
                        </Link>
                        <div className="clima-wrapper">
                            <Clima />
                        </div>
                    </div>

                    <div className="top-nav-col col-center">
                        <button
                            type="button"
                            className="search-bar-compact"
                            onClick={() => setCompactExpanded(true)}
                            aria-label="Expandir navegación"
                            aria-expanded={compactExpanded}
                            aria-controls="header-category-navigation"
                        >
                            <span className="compact-links">Hoteles <span aria-hidden="true">|</span> Restaurantes <span aria-hidden="true">|</span> Experiencias</span>
                            <span className="search-btn-small" aria-hidden="true">
                                <TbSearch aria-hidden="true" />
                            </span>
                        </button>

                        <div className="search-bar-expanded" id="header-category-navigation">
                            <button
                                type="button"
                                className={`search-tab ${currentActiveNav === 'hoteles' ? 'active' : ''}`}
                                onClick={() => handleTabClick('hoteles')}
                            >
                                <div className="tab-text">
                                    <strong>Hoteles</strong>
                                    <span>Buscar hospedaje</span>
                                </div>
                            </button>
                            <div className="divider"></div>
                            <button
                                type="button"
                                className={`search-tab ${currentActiveNav === 'restaurantes' ? 'active' : ''}`}
                                onClick={() => handleTabClick('restaurantes')}
                            >
                                <div className="tab-text">
                                    <strong>Restaurantes</strong>
                                    <span>Buscar restaurantes</span>
                                </div>
                            </button>
                            <div className="divider"></div>
                            <button
                                type="button"
                                className={`search-tab ${currentActiveNav === 'puntos' ? 'active' : ''}`}
                                onClick={() => handleTabClick('puntos')}
                            >
                                <div className="tab-text">
                                    <strong>Puntos Turísticos</strong>
                                    <span>Vive experiencias únicas</span>
                                </div>
                            </button>
                            <button type="button" className="search-action-btn" onClick={openSearch} aria-label="Buscar lugares">
                                <TbSearch aria-hidden="true" />
                            </button>
                        </div>
                    </div>

                    <div className="top-nav-col col-right">
                        <div className="user-menu">
                            {usuario ? (
                                <div className="profile-section">
                                    <span className="user-name">
                                        Hola, {(usuario.nombre_completo || 'Usuario').split(' ')[0]}
                                    </span>
                                    <Link to="/menuUser">
                                        <img
                                            src={usuario.foto_perfil === 'default.jpg'
                                                ? 'https://cdn-icons-png.flaticon.com/512/149/149071.png'
                                                : usuario.foto_perfil}
                                            alt="Perfil"
                                            className="profile-pic"
                                        />
                                    </Link>
                                </div>
                            ) : (
                                <div className="login-section">
                                    <Link to="/login" className="login-link">Iniciar Sesión</Link>
                                    <Link to="/register" className="register-link">Registrarse</Link>
                                </div>
                            )}
                            <MenuPop />
                        </div>
                    </div>
                </div>
            </header>

            {searchOpen && (
                <section
                    className={`search-results-panel ${isScrolled ? 'scrolled' : ''}`}
                    aria-label="Búsqueda de lugares"
                    style={headerHeight ? { top: `${headerHeight + 8}px` } : undefined}
                >
                    <div className="search-input-wrap">
                        <TbSearch className="search-input-icon" aria-hidden="true" />
                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(event) => setSearchQuery(event.target.value)}
                            placeholder="Busca hoteles, restaurantes y sitios turísticos"
                            aria-label="Buscar lugares"
                            autoComplete="off"
                            autoFocus
                        />
                        <button
                            type="button"
                            className="search-close-btn"
                            onClick={() => {
                                setSearchOpen(false);
                                setSearchQuery('');
                            }}
                            aria-label="Cerrar búsqueda"
                        >
                            <TbX aria-hidden="true" />
                        </button>
                    </div>

                    {(buscando || searchError || consultaEscrita.length >= 2) && (
                        <div className="search-results-list" aria-live="polite">
                            {buscando && <p className="search-status">Buscando lugares...</p>}
                            {!buscando && searchError && (
                                <div className="search-status search-error">
                                    <span>{searchError}</span>
                                    <button type="button" onClick={() => setSearchRetry((retry) => retry + 1)}>
                                        Reintentar
                                    </button>
                                </div>
                            )}
                            {sinResultados && (
                                <p className="search-status">No encontramos lugares con ese nombre.</p>
                            )}
                            {!buscando && !searchError && searchResults.map((business) => (
                                <button
                                    type="button"
                                    className="search-result-card"
                                    key={`${business.ruta}-${business.id}`}
                                    onClick={() => handleBusinessClick(business)}
                                >
                                    <span className="search-result-image">
                                        <span className="search-result-placeholder" aria-hidden="true">
                                            {String(business.nombre || 'P').trim().charAt(0).toUpperCase()}
                                        </span>
                                        {business.imagen && (
                                            <img
                                                src={business.imagen}
                                                alt=""
                                                loading="lazy"
                                                onError={(event) => { event.currentTarget.remove(); }}
                                            />
                                        )}
                                    </span>
                                    <span className="search-result-info">
                                        <span
                                            className={`search-result-category category-${business.ruta}`}
                                            title={business.categoria}
                                        >
                                            {business.categoria}
                                        </span>
                                        <span className="search-result-name">{business.nombre}</span>
                                    </span>
                                    <span className="search-result-arrow" aria-hidden="true">›</span>
                                </button>
                            ))}
                        </div>
                    )}
                </section>
            )}

            <nav className="mobile-bottom-nav" aria-label="Navegación móvil">
                <button
                    type="button"
                    className={`mobile-nav-item ${currentActiveNav === 'hoteles' ? 'active' : ''}`}
                    onClick={() => handleTabClick('hoteles')}
                    aria-label="Hoteles"
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 7v11" />
                        <path d="M3 14h18" />
                        <path d="M21 18v-5a3 3 0 0 0-3-3h-6v4" />
                        <circle cx="7.5" cy="10.5" r="1.5" />
                    </svg>
                </button>

                <button
                    type="button"
                    className={`mobile-nav-item ${currentActiveNav === 'restaurantes' ? 'active' : ''}`}
                    onClick={() => handleTabClick('restaurantes')}
                    aria-label="Restaurantes"
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4 3v7a3 3 0 0 0 6 0V3" />
                        <path d="M7 3v18" />
                        <path d="M18 3v18" />
                        <path d="M18 3a4 4 0 0 0-3 4v4h3" />
                    </svg>
                </button>

                <button
                    type="button"
                    className={`mobile-nav-item ${currentActiveNav === 'puntos' ? 'active' : ''}`}
                    onClick={() => handleTabClick('puntos')}
                    aria-label="Puntos Turísticos"
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" />
                        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                    </svg>
                </button>

                <button
                    type="button"
                    className={`mobile-nav-item ${currentActiveNav === 'buscar' ? 'active' : ''}`}
                    onClick={toggleSearch}
                    aria-label="Buscar"
                >
                    <TbSearch aria-hidden="true" />
                </button>
            </nav>
        </div>
    );
};

export default Header;