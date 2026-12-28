import Link from 'next/link';

import Page from '@/components/base_page';
import Date from '@/components/date';

import { getPosts } from '@/utils/posts';

import css from '@/styles/common.module.scss';
import { fetchPage, useFields, readVunoraVisitorId, vunoraPagesPage as __vunoraPagesPage, vunoraStaticPageProps as __vunoraStaticPageProps } from '../../lib/vunora';

function Blog({ posts }) {
  // Vunora: this page stays statically generated. The visitor variant arrives from the browser refetch below, and the getStaticProps you wrote runs inside the one exported at the end of this file.
  const { data: cmsPage } = fetchPage('blog', { visitorId: readVunoraVisitorId() });
  const f = useFields(cmsPage);
    return (
        <Page>
            <h1 className={css.title}>{f.heading_1 ?? 'Blog'}</h1>

            <br />

            <img
                src={f.image_src_1 ?? 'https://images.unsplash.com/photo-1533000971552-6a962ff0b9f9?ixlib=rb-1.2.1&ixid=MXwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHw%3D&auto=format&fit=crop&w=1267&q=80'}
                className={css.image}
            />

            <div className={css.card}>
                <ul>
                    {posts.map((post) => (
                        <li key={`post-${post.id}`}>
                            <Link
                                href={{
                                    pathname: '/blog/[seoTitleAndId]',
                                    query: {
                                        seoTitleAndId: `${post.meta.seoTitle}-${post.id}`,
                                    },
                                }}
                            >
                                {post.meta.title}
                            </Link>
                            <br />
                            <small>
                                <span>{post.meta.author}</span>
                                <span> - </span>
                                <Date dateString={post.meta.date} />
                            </small>
                        </li>
                    ))}
                </ul>
            </div>
        </Page>
    );
}

async function __vunoraPageGetStaticProps() {
    const posts = getPosts();
    return {
        props: {
            posts,
        },
    };
}

// Vunora: this page's words are read from Vunora before it renders, so the HTML the server sends holds them.
export async function getStaticProps(...args) {
  return __vunoraStaticPageProps(__vunoraPageGetStaticProps(...args), 'blog', { revalidate: false, blocks: ['1862275f66ab4da9', '25c78168d6ba1cf3', 'd6cd281c7c8597ae'] });
}
export default __vunoraPagesPage(Blog);
