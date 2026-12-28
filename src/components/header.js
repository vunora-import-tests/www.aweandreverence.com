import { Container, Navbar } from 'react-bootstrap';
import Nav from 'react-bootstrap/Nav';

import { useRouter } from 'next/router';

import classNames from 'classnames';

import { NAV_LINKS } from '@/config/nav_links.js';

import css from '@/styles/header.module.scss';
import { fetchSharedBlock, useSharedFields } from '../lib/vunora';

export function Header({ children }) {
  const sb = fetchSharedBlock('25c78168d6ba1cf3');
  const f = useSharedFields(sb.data);
    const router = useRouter();
    const navItemsJSX = NAV_LINKS.map((link, index) => {
        const classes = classNames({
            [css.active]: link.url === router.pathname,
            [css.navLink]: true,
            ...{ 'text-dark': true },
        });
        const target = link.url.substring(0, 4) === 'http' ? '_blank' : null;
        const rel = target ? 'noreferrer' : null;
        return (
            <Nav.Item className={css.headerItems} key={`link-${index}`}>
                <Nav.Link
                    href={link.url}
                    className={classes}
                    target={target}
                    rel={rel}
                >
                    {link.name}
                </Nav.Link>
            </Nav.Item>
        );
    });
    return (
        <div className={css.header}>
            <Navbar className={css.navbar} expand="lg" collapseOnSelect>
                <Container className={css.navContainer}>
                    <Navbar.Brand
                        href="/"
                        className={css.brand}
                        aria-label={f.navbar_brand_aria_label_1 ?? 'Awe & Reverence home'}
                    >
                        <img
                            src={f.image_src_1 ?? '/images/brand/awe-reverence-logotype.png'}
                            alt=""
                            className={css.brandWordmark}
                        />
                    </Navbar.Brand>
                    <Navbar.Toggle
                        aria-controls="site-navbar-nav"
                        className={css.toggle}
                    />
                    <Navbar.Collapse
                        id="site-navbar-nav"
                        className={css.collapse}
                    >
                        <Nav className={css.nav}>{navItemsJSX}</Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </div>
    );
}
