import Page from '@/components/base_page';

import css from '@/styles/common.module.scss';
import { fetchPage, useFields, readVunoraVisitorId, vunoraPagesPage as __vunoraPagesPage, vunoraStaticPageProps as __vunoraStaticPageProps } from '../../lib/vunora';

function PrivacyPolicy() {
  const { data: cmsPage } = fetchPage('policies/privacy', { visitorId: readVunoraVisitorId() });
  const f = useFields(cmsPage);
    return (
        <Page>
            <h1 className={css.title}>{f.heading_1 ?? 'Privacy Policy'}</h1>

            <br />

            <div className={css.legalContent}>
                <p>
                    <strong>{f.text_1 ?? 'Effective Date:'}</strong> {f.para_1 ?? 'April 3, 2026'}
                </p>
                <p>
                    <strong>{f.text_2 ?? 'Last Updated:'}</strong> {f.para_2 ?? 'April 3, 2026'}
                </p>

                <br />

                <p>
                    {f.para_3 ?? 'Awe & Reverence (“we,” “us,” or “our”) respects your privacy and is committed to protecting your personal information. This Privacy Policy describes how we collect, use, and share information when you use our websites, applications, and services (collectively, the “Services”).'}
                </p>

                <br />

                <h3>{f.heading_2 ?? '1. Information We Collect'}</h3>

                <h4>{f.heading_3 ?? 'Information You Provide'}</h4>
                <ul>
                    <li>
                        <strong>{f.text_3 ?? 'Account information:'}</strong> {f.item_1 ?? 'Name, email address, and other details you provide when creating an account.'}
                    </li>
                    <li>
                        <strong>{f.text_4 ?? 'User content:'}</strong> {f.item_2 ?? 'Prayer requests, notes, and other content you submit through the Services.'}
                    </li>
                    <li>
                        <strong>{f.text_5 ?? 'Communications:'}</strong> {f.item_3 ?? 'Information you provide when contacting us for support or feedback.'}
                    </li>
                </ul>

                <h4>{f.heading_4 ?? 'Information Collected Automatically'}</h4>
                <ul>
                    <li>
                        <strong>{f.text_6 ?? 'Usage data:'}</strong> {f.item_4 ?? 'Pages visited, features used, and interactions with the Services.'}
                    </li>
                    <li>
                        <strong>{f.text_7 ?? 'Device information:'}</strong> {f.item_5 ?? 'Browser type, operating system, and device identifiers.'}
                    </li>
                    <li>
                        <strong>{f.text_8 ?? 'Log data:'}</strong> {f.item_6 ?? 'IP address, access times, and referring URLs.'}
                    </li>
                </ul>

                <br />

                <h3>{f.heading_5 ?? '2. How We Use Your Information'}</h3>
                <p>{f.para_4 ?? 'We use the information we collect to:'}</p>
                <ul>
                    <li>{f.item_7 ?? 'Provide, maintain, and improve the Services.'}</li>
                    <li>{f.item_8 ?? 'Personalize your experience.'}</li>
                    <li>{f.item_9 ?? 'Respond to your requests and communications.'}</li>
                    <li>
                        {f.item_10 ?? 'Send you updates and notifications related to the Services (you can opt out at any time).'}
                    </li>
                    <li>{f.item_11 ?? 'Analyze usage patterns to improve our Services.'}</li>
                    <li>{f.item_12 ?? 'Protect against fraud and abuse.'}</li>
                </ul>

                <br />

                <h3>{f.heading_6 ?? '3. How We Share Your Information'}</h3>
                <p>
                    {f.para_5 ?? 'We do not sell your personal information. We may share your information in the following circumstances:'}
                </p>
                <ul>
                    <li>
                        <strong>{f.text_9 ?? 'Service providers:'}</strong> {f.item_13 ?? 'With trusted third-party vendors who assist us in operating the Services (e.g., hosting, analytics).'}
                    </li>
                    <li>
                        <strong>{f.text_10 ?? 'Legal requirements:'}</strong> {f.item_14 ?? 'When required by law, regulation, or legal process.'}
                    </li>
                    <li>
                        <strong>{f.text_11 ?? 'Protection:'}</strong> {f.item_15 ?? 'To protect the rights, safety, or property of Awe & Reverence, our users, or the public.'}
                    </li>
                    <li>
                        <strong>{f.text_12 ?? 'With your consent:'}</strong> {f.item_16 ?? 'When you have given us explicit permission.'}
                    </li>
                </ul>

                <br />

                <h3>{f.heading_7 ?? '4. Data Retention'}</h3>
                <p>
                    {f.para_6 ?? 'We retain your information for as long as your account is active or as needed to provide the Services. We may also retain information as required by law or for legitimate business purposes.'}
                </p>

                <br />

                <h3>{f.heading_8 ?? '5. Data Security'}</h3>
                <p>
                    {f.para_7 ?? 'We implement reasonable technical and organizational measures to protect your personal information. However, no method of transmission over the Internet or electronic storage is completely secure, and we cannot guarantee absolute security.'}
                </p>

                <br />

                <h3>{f.heading_9 ?? '6. Your Rights'}</h3>
                <p>{f.para_8 ?? 'Depending on your location, you may have the right to:'}</p>
                <ul>
                    <li>{f.item_17 ?? 'Access the personal information we hold about you.'}</li>
                    <li>
                        {f.item_18 ?? 'Request correction or deletion of your personal information.'}
                    </li>
                    <li>
                        {f.item_19 ?? 'Object to or restrict certain processing of your information.'}
                    </li>
                    <li>{f.item_20 ?? 'Request a copy of your data in a portable format.'}</li>
                </ul>
                <p>
                    {f.para_9 ?? 'To exercise any of these rights, please contact us at'}{' '}
                    <a href="mailto:hello@aweandreverence.com">
                        {f.link_label_1 ?? 'hello@aweandreverence.com'}
                    </a>
                    .
                </p>

                <br />

                <h3>{f.heading_10 ?? '7. Children’s Privacy'}</h3>
                <p>
                    {f.para_10 ?? 'Our Services are not directed to children under 13. We do not knowingly collect personal information from children under 13. If we learn that we have collected information from a child under 13, we will take steps to delete it promptly.'}
                </p>

                <br />

                <h3>{f.heading_11 ?? '8. Cookies and Tracking'}</h3>
                <p>
                    {f.para_11 ?? 'We may use cookies and similar tracking technologies to enhance your experience. You can control cookie preferences through your browser settings. Disabling cookies may limit certain features of the Services.'}
                </p>

                <br />

                <h3>{f.heading_12 ?? '9. Third-Party Links'}</h3>
                <p>
                    {f.para_12 ?? 'Our Services may contain links to third-party websites. We are not responsible for the privacy practices of those websites. We encourage you to review their privacy policies.'}
                </p>

                <br />

                <h3>{f.heading_13 ?? '10. Changes to This Policy'}</h3>
                <p>
                    {f.para_13 ?? 'We may update this Privacy Policy from time to time. We will notify you of material changes by posting the updated policy on this page with a new “Last Updated” date.'}
                </p>

                <br />

                <h3>{f.heading_14 ?? '11. Contact Us'}</h3>
                <p>
                    {f.para_14 ?? 'If you have questions about this Privacy Policy, please contact us at'}{' '}
                    <a href="mailto:hello@aweandreverence.com">
                        {f.link_label_2 ?? 'hello@aweandreverence.com'}
                    </a>
                    .
                </p>
            </div>
        </Page>
    );
}

// Vunora: this page's words are read from Vunora before it renders, so the HTML the server sends holds them.
export async function getStaticProps() {
  return __vunoraStaticPageProps({ props: {} }, 'policies/privacy', { revalidate: false, blocks: ['1862275f66ab4da9', '25c78168d6ba1cf3', 'd6cd281c7c8597ae'] });
}
export default __vunoraPagesPage(PrivacyPolicy);
