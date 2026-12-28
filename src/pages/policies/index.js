import Link from 'next/link';

import Page from '@/components/base_page';

import css from '@/styles/common.module.scss';
import { fetchPage, useFields, readVunoraVisitorId, vunoraPagesPage as __vunoraPagesPage, vunoraStaticPageProps as __vunoraStaticPageProps } from '../../lib/vunora';

function Policies() {
  const { data: cmsPage } = fetchPage('policies', { visitorId: readVunoraVisitorId() });
  const f = useFields(cmsPage);
    return (
        <Page>
            <h1 className={css.title}>{f.heading_1 ?? 'Policies'}</h1>

            <br />

            <div className={css.legalContent}>
                <ul>
                    <li>
                        <Link href={f.link_href_1 ?? '/policies/tos'}>{f.text_1 ?? 'Terms of Service'}</Link>
                    </li>
                    <li>
                        <Link href={f.link_href_2 ?? '/policies/privacy'}>{f.text_2 ?? 'Privacy Policy'}</Link>
                    </li>
                </ul>
            </div>
        </Page>
    );
}

// Vunora: this page's words are read from Vunora before it renders, so the HTML the server sends holds them.
export async function getStaticProps() {
  return __vunoraStaticPageProps({ props: {} }, 'policies', { revalidate: false, blocks: ['1862275f66ab4da9', '25c78168d6ba1cf3', 'd6cd281c7c8597ae'] });
}
export default __vunoraPagesPage(Policies);
