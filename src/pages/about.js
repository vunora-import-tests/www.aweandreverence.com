import { Col, Row } from 'react-bootstrap';

import Page from '@/components/base_page';

import css from '@/styles/common.module.scss';
import { fetchPage, useFields, readVunoraVisitorId, vunoraPagesPage as __vunoraPagesPage, vunoraStaticPageProps as __vunoraStaticPageProps } from '../lib/vunora';

function About() {
  const { data: cmsPage } = fetchPage('about', { visitorId: readVunoraVisitorId() });
  const f = useFields(cmsPage);
    return (
        <Page>
            <h1 className={css.title}>{f.heading_1 ?? 'About Us'}</h1>

            <br />

            <Row className={`${css.imgText} ${css.mobileImageFirst}`}>
                <Col>
                    <div className={css.textleft}>
                        <div className={css.card}>
                            <h3>{f.heading_2 ?? 'Vision'}</h3>
                            <p>
                                {f.para_1 ?? 'An increasingly digitally connected world brings opportunity to give more access to the Christian gospel and resources to help them live out their faith. Awe & Reverence brings modern technology to an ancient faith. While the Christian life consists of interdependent practices, such as prayer, worship, Bible study, and meditation, the utilization of advanced technology to aid these practices in a harmonious way does not exist. Additionally, world-wide access to Christian worship and study resources in multiple languages is lacking.'}
                            </p>

                            <br />

                            <p>
                                {f.para_2 ?? 'Awe & Reverence is building a world-class ecosystem of meaningful applications designed to facilitate and enhance the practice of the Christian faith. We are doing that by building individual applications focused on particular aspects of Christian worship, while keeping an overall vision to ensure that these individual apps seamlessly integrate within the A&R ecosystem. We will achieve a cohesiveness that has never been done before by utilizing metadata, data science, natural language processing, and other advanced logic. Simply put, we are applying the most advanced technologies to encourage rich and deep worship of the God who is deserving of all of our worship. And we\'re doing this in as many languages as possible!'}
                            </p>

                            <br />
                        </div>
                    </div>
                </Col>
                <Col>
                    <img
                        src={f.image_src_1 ?? 'https://images.unsplash.com/photo-1476041026529-411f6ae1de3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1300&q=80'}
                        className={css.imgright}
                    />
                </Col>
            </Row>
        </Page>
    );
}

// Vunora: this page's words are read from Vunora before it renders, so the HTML the server sends holds them.
export async function getStaticProps() {
  return __vunoraStaticPageProps({ props: {} }, 'about', { revalidate: false, blocks: ['1862275f66ab4da9', '25c78168d6ba1cf3', 'd6cd281c7c8597ae'] });
}
export default __vunoraPagesPage(About);
