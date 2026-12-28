import Obfuscate from 'react-obfuscate';

import Link from 'next/link';

import Page from '@/components/base_page';
import { SKILLS_LIST } from '@/components/skills_list.js';

import css from '@/styles/common.module.scss';
import { fetchPage, useFields, readVunoraVisitorId, vunoraPagesPage as __vunoraPagesPage, vunoraStaticPageProps as __vunoraStaticPageProps } from '../../lib/vunora';

function Apprenticeship() {
  const { data: cmsPage } = fetchPage('apprenticeship', { visitorId: readVunoraVisitorId() });
  const f = useFields(cmsPage);
    return (
        <Page>
            <h1 className={css.title}>{f.heading_1 ?? 'Software Apprenticeship'}</h1>

            <br />

            <img
                src={f.image_src_1 ?? 'https://images.unsplash.com/photo-1482192505345-5655af888cc4?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1400&q=80'}
                className={css.image}
            />

            <div className={css.card}>
                <h3>{f.heading_2 ?? 'What is this?'}</h3>
                <p>
                    {f.para_1 ?? 'Our apprenticeship program aims to equip and train aspiring Christian software engineers with tangible skills to succeed in their craft. We have mentored dozens of engineers over the years and provided a post-bootcamp onboarding experience for more junior engineers to get real world, collaborative, team experience. Several of our apprentices have gone on to full-time software engineering roles and are junior, mid-level, and senior-level engineers at household-name tech companies.'}
                </p>
            </div>

            <div className={css.card}>
                <h3>{f.heading_3 ?? 'What are the qualifications?'}</h3>
                <p>{f.para_2 ?? 'Born again Christian that is FAT!'}</p>

                <br />

                <p>{f.para_3 ?? 'F - Faithful'}</p>
                <p>{f.para_4 ?? 'A - Available'}</p>
                <p>{f.para_5 ?? 'T - Teachable'}</p>
            </div>

            <br />

            <div className={css.card}>
                <h3>{f.heading_4 ?? 'What are the responsibilities?'}</h3>
                <p>
                    {f.para_6 ?? 'The first project that A&R has been focused on is called Maskil; envisioned to be the FIRST EVER digital hymnal and worship study Bible. (Imagine every worship song, every language, with (Rap)Genius-style inline annotations and two-way links to Bible passages). Currently Maskil has 500+ songs in English, 650+ songs in Korean, and growing!'}
                </p>

                <br />

                <p>
                    {f.para_7 ?? 'Other apps that we are working on include Awesome.Bible, a Bible study app; Phileo.church, a church directory and membership management app, and a few other projects.'}
                </p>

                <p>
                    {f.para_8 ?? 'We have a feature roadmap planned out for years. You will be working collaboratively with a small team of engineers.'}
                </p>

                <br />

                <p>
                    {f.para_9 ?? 'Some of the technologies you will learn and be exposed to include:'}
                </p>

                <br />

                <SKILLS_LIST />
            </div>

            <div className={css.card}>
                <h3>{f.heading_5 ?? 'Learning Methodologies'}</h3>

                <p>
                    {f.para_10 ?? 'Apprentices have opportunities to learn through working on real world, large-scale software engineering projects and assignments and in teams, so as to learn about SDLC ('}
                    <a
                        href={f.link_href_1 ?? 'https://en.wikipedia.org/wiki/Systems_development_life_cycle'}
                        target="_blank"
                    >
                        {f.link_label_1 ?? 'software development lifecycle'}
                    </a>
                    {f.para_11 ?? ') in a real work setting, which is often not offered in many traditional college or university-level computer science programs; although, the importance of computer science fundamentals is emphasized and we encourage apprentices to pursue these on their own. We also have meetings throughout the week and opportunities to learn in a group setting through building functional software through live instruction (see'}{' '}
                    <Link href="/apprenticeship/projects">
                        {f.text_1 ?? 'some of the projects'}
                    </Link>{' '}
                    {f.para_12 ?? 'we have built through live instruction).'}
                </p>
                <br />
                <p>
                    {f.para_13 ?? 'We also have a strong emphasis on mentorship and apprenticeship, where apprentices are paired with mentors who are experienced software engineers and who can provide guidance and support to the apprentice as they learn and grow in their software engineering skills.'}
                </p>
            </div>

            <div className={css.card}>
                <h3>{f.heading_6 ?? 'Outcomes'}</h3>

                <p>
                    {f.para_14 ?? 'It is difficult to predict with any high degree of certainty what outcomes that each individual apprentice will have. Individual outcomes will vary based on the individual\'s effort, commitment, and ability to learn and grow. However, we have seen that apprentices who have been diligent in their work and have shown a high degree of commitment and effort have been able to secure full-time software engineering roles at companies such as Google and other well-known tech companies and prestigious startups.'}
                </p>

                <p></p>
            </div>

            <div className={css.card}>
                <h3>{f.heading_7 ?? 'Values'}</h3>

                <p>
                    {f.para_15 ?? 'Awe and Reverence is a Christian organization which holds the Bible, which is God\'s word, as our highest authority. We believe that the Bible is the inspired word of God and is inerrant and infallible. We believe that the Bible is the final authority on all matters of faith and practice.'}
                    <br />
                    {f.para_16 ?? 'At the same time, we strive for excellence in all that we do, while giving all the glory to God. We believe that we are to work as unto the Lord and not unto men (Colossians 3:23). We believe that we are to do all things for the glory of God (1 Corinthians 10:31). We believe that man was created to work (Genesis 2:15) and that work is a gift from God (Ecclesiastes 3:13), and that the fruits of our labor are gifts meant to be enjoyed and shared with others (Ephesians 4:28; 2 Thessalonians 3:10).'}
                </p>
                <p>
                    {f.para_17 ?? 'The song'}{' '}
                    <a
                        href={f.link_href_2 ?? 'https://maskil.church/songs/347-My-Worth-Is-Not-In-What-I-Own-At-The-Cross'}
                        target="_blank"
                    >
                        {f.link_label_2 ?? 'My Worth is Not In What I Own'}
                    </a>{' '}
                    {f.para_18 ?? 'portrays our values well:'}
                </p>
                <p>
                    <blockquote
                        class="blockquote"
                        cite="https://maskil.church/songs/347-My-Worth-Is-Not-In-What-I-Own-At-The-Cross"
                    >
                        <p>
                            {f.para_19 ?? 'My worth is not in what I own;'}
                            <br />
                            {f.para_20 ?? 'Not in the strength of flesh and bone.'}
                            <br />
                            {f.para_21 ?? 'But in the costly wounds of love at the cross.'}{' '}
                            <br />
                        </p>
                        <p>
                            {f.para_22 ?? 'My worth is not in skill or name;'}
                            <br />
                            {f.para_23 ?? 'In win or lose, in pride or shame.'}
                            <br />
                            {f.para_24 ?? 'But in the blood of Christ that flowed at the cross.'}
                            <br />
                        </p>
                    </blockquote>
                </p>
            </div>

            <div className={css.card}>
                <p>
                    {f.para_25 ?? 'Interested in joining our software apprenticeship? We\'d love to hear from you! Send an email on why you\'ll be a good fit for this apprenticeship to'}{' '}
                    <b>
                        <Obfuscate
                            email="hello@aweandreverence.com"
                            headers={{
                                subject: 'Awe & Reverence Apprenticeship',
                            }}
                        />
                    </b>
                </p>
            </div>
        </Page>
    );
}

// Vunora: this page's words are read from Vunora before it renders, so the HTML the server sends holds them.
export async function getStaticProps() {
  return __vunoraStaticPageProps({ props: {} }, 'apprenticeship', { revalidate: false });
}
export default __vunoraPagesPage(Apprenticeship);
