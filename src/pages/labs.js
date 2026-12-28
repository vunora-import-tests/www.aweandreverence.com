import { Col, Row } from 'react-bootstrap';

import Page from '@/components/base_page';

import css from '@/styles/common.module.scss';
import { fetchPage, useFields, readVunoraVisitorId, vunoraPagesPage as __vunoraPagesPage, vunoraStaticPageProps as __vunoraStaticPageProps } from '../lib/vunora';

function Labs() {
  const { data: cmsPage } = fetchPage('labs', { visitorId: readVunoraVisitorId() });
  const f = useFields(cmsPage);
    return (
        <Page>
            <h1 className={css.title}>{f.heading_1 ?? 'Labs'}</h1>

            <br />

            <Row className={`${css.imgText} ${css.mobileImageFirst}`}>
                <Col>
                    <div className={css.textleft}>
                        <div className={css.card}>
                            <p>
                                {f.para_1 ?? 'Here at Awe & Reverence, we\'re always cooking up\n                                ideas for new products for Kingdom-impacting\n                                products and building prototypes. As a group of\n                                creatives, artists, and builders endowed with\n                                gifts from the Creator, we\'re always striving to\n                                improve our craft.'}
                            </p>
                            <br />
                            <p>
                                {f.para_2 ?? 'The following are some of the products that are\n                                currently under various stages (prototype,\n                                alpha, or beta) of development:'}
                            </p>
                            <ul>
                                <li>
                                    <a href={f.link_href_1 ?? 'https://john316.aweandreverence.com'}>
                                        {f.link_label_1 ?? 'The Gospel'}
                                    </a>{' '}
                                    {f.item_1 ?? '(React Native app for sharing the gospel)'}
                                </li>
                                <li>
                                    <a href={f.link_href_2 ?? 'http://treasuredword.aweandreverence.com'}>
                                        {f.link_label_2 ?? 'Treasured Word'}
                                    </a>{' '}
                                    {f.item_2 ?? '(social "playlists" for the Bible)'}
                                </li>
                                <li>
                                    <a href={f.link_href_3 ?? 'http://imdbible.aweandreverence.com'}>
                                        {f.link_label_3 ?? 'IMDBible'}
                                    </a>
                                </li>
                                <li>
                                    <a href={f.link_href_4 ?? 'https://slackin.church'}>
                                        {f.slackin_church_1 ?? 'Slackin.Church'}
                                    </a>{' '}
                                    {f.item_3 ?? '(Slack bot for churches)'}
                                </li>
                                <li>
                                    <a href={f.link_href_5 ?? 'http://neighbornear.me'}>
                                        {f.neighbor_near_me_1 ?? 'NeighborNear.Me'}
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </Col>
                <Col>
                    <img
                        src={f.image_src_1 ?? 'https://images.unsplash.com/photo-1531771686035-25f47595c87a?ixid=MXwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHw%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=1001&q=80'}
                        className={css.imgright}
                    />
                </Col>
            </Row>
        </Page>
    );
}

// Vunora: this page's words are read from Vunora before it renders, so the HTML the server sends holds them.
export async function getStaticProps() {
  return __vunoraStaticPageProps({ props: {} }, 'labs', { revalidate: false, blocks: ['1862275f66ab4da9', '25c78168d6ba1cf3', 'd6cd281c7c8597ae'] });
}
export default __vunoraPagesPage(Labs);
