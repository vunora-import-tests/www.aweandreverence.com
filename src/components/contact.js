import css from '@/styles/contact.module.scss';
import { fetchSharedBlock, useSharedFields } from '../lib/vunora';

export function Contact({ children }) {
  const sb = fetchSharedBlock('d6cd281c7c8597ae');
  const f = useSharedFields(sb.data);
    return (
        <div className={css.contact}>
            <hr />
            <br />
            <h3>{f.heading_1 ?? 'Say Hello'}</h3>
            <p>{f.para_1 ?? 'We would love to hear from you!'}</p>
            <br />
            <a
                className="btn btn-outline-dark"
                href={f.link_href_1 ?? 'mailto:hello@aweandreverence.com'}
            >
                {f.link_label_1 ?? 'Contact Us'}
            </a>
        </div>
    );
}
