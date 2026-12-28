import Link from 'next/link';

import Page from '@/components/base_page';

import { getTags } from '@/utils/posts';

import css from '@/styles/common.module.scss';
import { fetchPage, useFields, readVunoraVisitorId, vunoraPagesPage as __vunoraPagesPage, vunoraStaticPageProps as __vunoraStaticPageProps } from '../../lib/vunora';

function Tags({ tags }) {
  // Vunora: this page stays statically generated. The visitor variant arrives from the browser refetch below, and the getStaticProps you wrote runs inside the one exported at the end of this file.
  const { data: cmsPage } = fetchPage('tags', { visitorId: readVunoraVisitorId() });
  const f = useFields(cmsPage);
    return (
        <Page>
            <h1 className={css.title}>{f.heading_1 ?? 'Tags'}</h1>

            <br />

            <div className={css.card}>
                <ul>
                    {tags.map((tag) => (
                        <li key={`tag-${tag.id}`}>
                            <Link
                                href={{
                                    pathname: '/tags/[tag]',
                                    query: {
                                        tag: `${tag.id}`,
                                    },
                                }}
                            >
                                {tag.content}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </Page>
    );
}

async function __vunoraPageGetStaticProps() {
    const tags = getTags();
    return {
        props: {
            tags,
        },
    };
}

// Vunora: this page's words are read from Vunora before it renders, so the HTML the server sends holds them.
export async function getStaticProps(...args) {
  return __vunoraStaticPageProps(__vunoraPageGetStaticProps(...args), 'tags', { revalidate: false, blocks: ['1862275f66ab4da9', '25c78168d6ba1cf3', 'd6cd281c7c8597ae'] });
}
export default __vunoraPagesPage(Tags);
