import Obfuscate from 'react-obfuscate';

import Link from 'next/link';

import Page from '@/components/base_page';

import css from '@/styles/common.module.scss';
import { fetchPage, useFields, readVunoraVisitorId, vunoraPagesPage as __vunoraPagesPage, vunoraStaticPageProps as __vunoraStaticPageProps } from '../../../lib/vunora';

function ApprenticeshipProjects() {
  const { data: cmsPage } = fetchPage('apprenticeship/projects', { visitorId: readVunoraVisitorId() });
  const f = useFields(cmsPage);
    return (
        <Page>
            <h1 className={css.title}>{f.heading_1 ?? 'Live Instruction Projects'}</h1>

            <br />

            <img
                src={f.image_src_1 ?? 'https://images.unsplash.com/photo-1572177812156-58036aae439c?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}
                className={css.image}
            />

            <div className={css.card}>
                <p>
                    <ul>
                        <li>
                            <Link href={f.link_href_1 ?? 'projects/tictactoe'}>{f.text_1 ?? 'Tic Tac Toe'}</Link>
                        </li>
                    </ul>
                </p>
            </div>
        </Page>
    );
}

// Vunora: this page's words are read from Vunora before it renders, so the HTML the server sends holds them.
export async function getStaticProps() {
  return __vunoraStaticPageProps({ props: {} }, 'apprenticeship/projects', { revalidate: false, blocks: ['1862275f66ab4da9', '25c78168d6ba1cf3', 'd6cd281c7c8597ae'] });
}
export default __vunoraPagesPage(ApprenticeshipProjects);
