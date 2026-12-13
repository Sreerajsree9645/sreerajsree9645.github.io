import { LuArrowUpRight } from 'react-icons/lu';
import { Reveal } from '../../components/ui/Reveal/Reveal';
import { SectionHeader } from '../../components/ui/SectionHeader/SectionHeader';
import type { Profile } from '../../types/portfolio';
import { getContactIcon } from '../../utils/contactIcons';
import styles from './Contact.module.css';

interface ContactProps {
  profile: Profile;
}

export function Contact({ profile }: ContactProps) {
  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <Reveal>
          <SectionHeader kicker="Get in Touch" title="Contact" headingId="contact-heading" />
        </Reveal>

        <div className={styles.grid}>
          <Reveal>
            <div>
              <p className={styles.invitation}>{profile.contactInvitation}</p>
              <p className={styles.availability}>{profile.availabilityNote}</p>
            </div>
          </Reveal>

          <ul className={styles.channelList}>
            {profile.contacts.map((contact, index) => {
              const Icon = getContactIcon(contact.id);
              return (
                <li key={contact.id} className={styles.channelRow}>
                  <Reveal delayMs={index * 55}>
                    <a
                      href={contact.href}
                      className={styles.channelLink}
                      target={contact.isExternal ? '_blank' : undefined}
                      rel={contact.isExternal ? 'noopener noreferrer' : undefined}
                    >
                      <span className={styles.channelLeft}>
                        <Icon className={styles.channelIcon} aria-hidden={true} />
                        <span className={styles.channelMeta}>
                          <span className={styles.channelLabel}>{contact.label}</span>
                          <span className={styles.channelValue}>{contact.value}</span>
                        </span>
                      </span>
                      <LuArrowUpRight className={styles.arrow} aria-hidden={true} />
                    </a>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
