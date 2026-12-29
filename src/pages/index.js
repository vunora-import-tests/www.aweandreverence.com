import { Button, Col, Row } from 'react-bootstrap';

import { SITE_TITLE } from '@/config/seo.js';

import Page from '@/components/base_page';

import css from '@/styles/common.module.scss';
import { fetchPage, useFields, readVunoraVisitorId, vunoraPagesPage as __vunoraPagesPage, vunoraStaticPageProps as __vunoraStaticPageProps } from '../lib/vunora';

function Home() {
  const { data: cmsPage } = fetchPage('index', { visitorId: readVunoraVisitorId() });
  const f = useFields(cmsPage);
    return (
        <Page>
            <div className={css.imgwithtext}>
                <img
                    src={f.image_src_1 ?? 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1350&q=80'}
                    alt={f.image_alt_1 ?? 'Sunlight breaking through a forest canopy'}
                    className={css.heroImage}
                />
                <div>
                    <div className={css.heroLogoPanel}>
                        <img
                            src={f.image_src_2 ?? '/images/brand/awe-reverence-logo_full.png'}
                            alt={SITE_TITLE}
                            className={css.heroLogo}
                        />
                        <p className={css.heroVerse}>
                            <i>
                                {f.text_1 ?? 'Because Your'} <b>{f.text_2 ?? 'lovingkindness is better'}</b>{' '}
                                {f.text_3 ?? 'than life, My lips will praise You.'}
                            </i>{' '}
                            <span>{f.text_4 ?? '- Psalm 63:3'}</span>
                        </p>
                    </div>
                    <h1 className={css.screenReaderOnly}>{SITE_TITLE}</h1>
                </div>
            </div>

            <br />
            <Row className={css.imgText}>
                <Col>
                    <img
                        src={f.image_src_3 ?? 'https://images.unsplash.com/photo-1511162862207-a0857d04c7b6?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'}
                        alt={f.image_alt_2 ?? 'Open Bible on a table'}
                        className={css.imgleft}
                    />
                </Col>
                <Col>
                    <div className={css.card}>
                        <h3>{f.heading_1 ?? 'Apprenticeship QA29 Current'}</h3>
                        <p>
                            {f.para_1 ?? 'In the SF Bay Area there is an ever-increasing number of people coming out of coding bootcamps trying to transition into software roles from other industries. Unfortunately, opportunities for bootcamp grads have severely declined since 2015 and many people are struggling to find employment after investing substantially into building their coding skills…'}
                        </p>
                        <br />
                        <Button href={f.button_href_1 ?? '/apprenticeship'} variant="outline-dark">
                            {f.button_label_1 ?? 'Learn More'}
                        </Button>
                    </div>
                </Col>
            </Row>
            <hr />

            <div className={css.card}>
                <h3>{f.heading_2 ?? 'Who We Are QA29 Saved'}</h3>
                <p>
                    {f.para_2 ?? 'Awe & Reverence (A&R) is a software company committed to building a God-glorifying, for-profit (read: sustainable), for-Kingdom benefit, cutting-edge Christian software company.'}
                </p>
                <br />
                <Button href="/about" variant="outline-dark">
                    {f.button_label_2 ?? 'Read More'}
                </Button>
            </div>
        </Page>
    );
}

// Vunora: this page's words are read from Vunora before it renders, so the HTML the server sends holds them.
export async function getStaticProps() {
  return __vunoraStaticPageProps({ props: {} }, 'index', { revalidate: false, blocks: ['1862275f66ab4da9', '25c78168d6ba1cf3', 'd6cd281c7c8597ae'] });
}
export default __vunoraPagesPage(Home);
