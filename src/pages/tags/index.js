import Link from 'next/link';

import Page from '@/components/base_page';

import { getTags } from '@/utils/posts';

import css from '@/styles/common.module.scss';
import { fetchPage, useFields, readVunoraVisitorId } from '../../lib/vunora';

export default function Tags({ tags }) {
  // Vunora: this page stays statically generated. The visitor variant arrives from the browser refetch below, so getStaticProps is left as you wrote it.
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

export async function getStaticProps() {
    const tags = getTags();
    return {
        props: {
            tags,
        },
    };
}
