import Link from 'next/link';

import { library } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { fab } from '@fortawesome/free-brands-svg-icons';
import { faFacebookF } from '@fortawesome/free-brands-svg-icons';
import { faTwitter } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import css from '@/styles/footer.module.scss';
import { fetchSharedBlock, useSharedFields } from '../lib/vunora';

library.add(fab, faFacebookF, faTwitter);

export function Footer({ children }) {
  const sb = fetchSharedBlock('1862275f66ab4da9');
  const f = useSharedFields(sb.data);
    const currentYear = new Date().getFullYear();

    return (
        <>
            <footer className={css.footer}>
                <div className={css.socialmedia}>
                    <div className={css.facebook}>
                        <a
                            href={f.link_href_1 ?? 'https://www.facebook.com/AweAndReverence'}
                            title={f.link_title_1 ?? 'Awe & Reverence on Facebook'}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <div className={css.icon}>
                                <FontAwesomeIcon icon={['fab', 'facebook-f']} />
                            </div>
                        </a>
                    </div>
                    <div className={css.twitter}>
                        <a
                            href={f.link_href_2 ?? 'https://twitter.com/aweandreverence'}
                            title={f.link_title_2 ?? 'Awe & Reverence on Twitter'}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <div className={css.icon}>
                                <FontAwesomeIcon icon={['fab', 'twitter']} />
                            </div>
                        </a>
                    </div>
                </div>
                <hr className={css.divider} />
                <nav className={css.resources} aria-label={f.nav_aria_label_1 ?? 'More A&R resources'}>
                    <a
                        href={f.link_href_3 ?? 'https://www.about.church'}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {f.about_church_1 ?? 'About.Church'}
                    </a>
                    <a
                        href={f.link_href_4 ?? 'https://www.ab506.church'}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {f.field_ab506_church_1 ?? 'AB506.church'}
                    </a>
                </nav>
                <div className={css.legal}>
                    <Link href="/policies/privacy">{f.text_1 ?? 'Privacy Policy'}</Link>
                    {' · '}
                    <Link href="/policies/tos">{f.text_2 ?? 'Terms of Service'}</Link>
                </div>
                <div className={css.copyright}>
                    <p>{f.para_1 ?? '© Awe & Reverence'} {currentYear}</p>
                </div>
            </footer>
        </>
    );
}
