import { LandingCTA, LandingFooter } from "@/components/landing/cta-footer";
import "@/components/landing/cta-footer.css";
import { LandingNavigation } from "@/components/landing/navigation";
import Link from "next/link";
import type { ReactNode } from "react";

const sections = [
  { id: "introduction", title: "1. Introduction" },
  { id: "roles", title: "2. Our Role and Responsibilities" },
  { id: "information", title: "3. Information We Collect" },
  { id: "use", title: "4. How We Use Your Information" },
  { id: "ai", title: "5. Artificial Intelligence and Automated Processing" },
  { id: "admins", title: "6. Organisation Administrators" },
  { id: "providers", title: "7. Technology and Infrastructure Providers" },
  { id: "cookies", title: "8. Cookies and Similar Technologies" },
  { id: "retention", title: "9. Data Storage and Retention" },
  { id: "security", title: "10. Information Security" },
  { id: "third-party", title: "11. Third-Party Websites and Services" },
  { id: "changes", title: "12. Changes to This Privacy Policy" },
  { id: "contact", title: "13. Contact Us" },
];

function PolicySection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-28 border-b border-[var(--usus-border-soft)] py-8 sm:py-10"
    >
      <h2 className="mb-4 text-xl font-semibold tracking-tight text-[var(--usus-text)] sm:text-2xl">
        {title}
      </h2>

      <div className="space-y-4 text-sm leading-7 text-[var(--usus-text-muted)] sm:text-base">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPolicyPage() {

  return (
    <main className="min-h-screen bg-[var(--usus-background)] text-[var(--usus-text)]">

      {/* Header */}
      <header className="border-b border-[var(--usus-border-soft)]">
        <LandingNavigation/>
      </header>

      {/* Hero */}
      <section className="border-b border-[var(--usus-border-soft)] bg-[var(--usus-surface)] mt-8">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--usus-primary)]">
            Legal
          </p>

          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Privacy Policy
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--usus-text-muted)] sm:text-lg">
            This Privacy Policy explains how USUS collects, uses, stores, processes
            and protects personal information when individuals and organisations
            access or use our website, applications and services.
          </p>

          <p className="mt-6 text-sm text-[var(--usus-text-muted)]">
            Last updated: November 29, 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-12 sm:px-8 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-20 lg:px-12 lg:py-16">

        {/* Table of Contents */}
        <aside className="h-fit lg:sticky lg:top-8">
          <h2 className="mb-5 text-sm font-semibold uppercase tracking-wider text-[var(--usus-text)]">
            On this page
          </h2>

          <nav aria-label="Privacy policy sections">
            <ul className="space-y-3">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-sm leading-6 text-[var(--usus-text-muted)] transition-colors hover:text-[var(--usus-primary)]"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Policy Body */}
        <article className="min-w-0 max-w-3xl">

          <PolicySection id="introduction" title="1. Introduction">
            <p>This Privacy Policy explains how USUS collects, uses, stores, processes and protects personal information when individuals and organisations access or use our website, applications and services.</p>
            <p>USUS is an AI-powered training and roleplay platform that helps organisations improve employee knowledge, communication, customer engagement and workplace performance through interactive AI-powered training experiences.</p>
            <p>Our Services include:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>AI-powered roleplay and training simulations.</li><li>AI-generated training scenarios.</li><li>Employee and trainee management.</li><li>Organisation knowledge-base management.</li><li>Training conversations and session recordings or transcripts, where enabled.</li><li>Performance assessments, feedback and AI-generated evaluations.</li><li>Organisation administration and reporting.</li><li>Account management and platform analytics.</li>
            </ul>
            <p>This Privacy Policy applies to organisation administrators, managers, employees, trainees, website visitors and other individuals whose personal information we process through our Services.</p>
            <p>By using our Services, you acknowledge that you have had the opportunity to read this Privacy Policy. If you do not agree with our privacy practices, you should discontinue using the Services.</p>
          </PolicySection>

          <PolicySection id="roles" title="2. Our Role and Responsibilities">
            <p>Depending on the circumstances, USUS may act as either a data controller or a data processor.</p>
            <p>When USUS acts as a data controller, we determine the purposes for which and the means by which personal information is collected and processed. In this capacity, we are responsible for ensuring that personal information is handled lawfully, fairly, transparently and securely. We also take appropriate measures to ensure that the information we collect is relevant, accurate and limited to what is necessary for the purposes for which it is processed.</p>
            <h3 className="font-semibold text-[var(--usus-text)]">USUS as a Data Controller</h3>
            <p>USUS acts as a data controller when we determine the purposes and means of processing personal information for our own business operations. This may include:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Creating and managing organisation administrator accounts.</li><li>Managing user registrations and authentication.</li><li>Processing enquiries and customer support requests.</li><li>Managing subscriptions, payments and billing.</li><li>Maintaining platform security.</li><li>Analysing general platform usage and performance.</li><li>Communicating service announcements and important updates.</li><li>Meeting applicable legal and regulatory obligations.</li>
            </ul>
            <h3 className="font-semibold text-[var(--usus-text)]">USUS as a Data Processor</h3>
            <p>USUS generally acts as a data processor when organisations use our platform to process information relating to their employees, trainees, customers or other individuals.</p>
            <p>For example, when an organisation uploads employee information, training materials, knowledge-base documents, roleplay conversations or performance records, we process that information to provide the Services according to the organisation&apos;s instructions.</p>
            <p>In these circumstances, the organisation using USUS is generally responsible for determining the purposes and lawful basis for processing that information. Organisations are responsible for ensuring that they have the appropriate authority and lawful basis to provide personal information to USUS. Where applicable, our processing activities will be governed by an agreement between USUS and the relevant organisation.</p>
          </PolicySection>

          <PolicySection id="information" title="3. Information We Collect">
            <p>The information we collect depends on how you interact with USUS and which features you use.</p>
            <h3 className="font-semibold text-[var(--usus-text)]">Account and Registration Information</h3>
            <p>When an organisation or individual creates an account, we may collect:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Full name.</li><li>Email address.</li><li>Company or organisation name.</li><li>Company type or industry.</li><li>Job title or role.</li><li>Password and authentication information.</li><li>Organisation account details.</li><li>Profile information.</li><li>Account preferences.</li>
            </ul>
            <p>Passwords are used for authentication and account security. They should not be stored in readable plain text.</p>
            <h3 className="font-semibold text-[var(--usus-text)]">Organisation Information</h3>
            <p>When an organisation uses USUS, we may process:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Organisation name, type and business information.</li><li>Administrator details.</li><li>Subscription and billing information.</li><li>Organisation settings.</li><li>Team and manager information.</li><li>Employee and trainee account information.</li><li>Training configurations and preferences.</li>
            </ul>
            <h3 className="font-semibold text-[var(--usus-text)]">Training and Roleplay Information</h3>
            <p>When individuals participate in training activities, we may process:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Training scenario selections.</li><li>Roleplay conversations.</li><li>Text responses.</li><li>Session details and timestamps.</li><li>Training progress.</li><li>Performance scores.</li><li>Feedback and evaluation results.</li><li>Skills and competency assessments.</li><li>AI-generated recommendations.</li>
            </ul>
            <h3 className="font-semibold text-[var(--usus-text)]">Knowledge-Base Information</h3>
            <p>Organisations may upload documents and other training materials to their USUS knowledge base. These materials may include:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>PDF documents and Word documents.</li><li>Company policies and training manuals.</li><li>Product information.</li><li>Customer service guidelines.</li><li>Internal procedures.</li><li>Other organisational reference materials.</li>
            </ul>
            <p>We process these materials to provide relevant training experiences and support AI-generated scenarios and responses. Organisations should ensure that uploaded documents do not contain personal or confidential information that they are not authorised to share.</p>
            <h3 className="font-semibold text-[var(--usus-text)]">Technical and Usage Information</h3>
            <p>When you access our Services, we may automatically collect technical information, including:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>IP address.</li><li>Browser type and version.</li><li>Device information and operating system.</li><li>Login timestamps.</li><li>Pages and features accessed.</li><li>Platform activity and error logs.</li><li>Session duration.</li><li>Usage and diagnostic information.</li>
            </ul>
            <p>This information helps us maintain security, troubleshoot problems and improve the performance of our Services.</p>
          </PolicySection>

          <PolicySection id="use" title="4. How We Use Your Information">
            <p>We process personal information for the following purposes:</p>
            <ul className="list-disc space-y-3 pl-6">
              <li><strong className="text-[var(--usus-text)]">Account creation and authentication:</strong> To register users, verify accounts, manage access and maintain secure sessions.</li>
              <li><strong className="text-[var(--usus-text)]">Service delivery:</strong> To provide AI-powered roleplay, training simulations, scenario generation and other platform functionality.</li>
              <li><strong className="text-[var(--usus-text)]">Training and assessment:</strong> To generate training feedback, evaluate responses, monitor progress and provide performance insights.</li>
              <li><strong className="text-[var(--usus-text)]">Knowledge-base processing:</strong> To process organisational documents and use relevant information to support training activities.</li>
              <li><strong className="text-[var(--usus-text)]">Organisation management:</strong> To help administrators manage employees, managers, trainees, subscriptions and organisation settings.</li>
              <li><strong className="text-[var(--usus-text)]">Customer support:</strong> To respond to enquiries, resolve technical issues and provide assistance.</li>
              <li><strong className="text-[var(--usus-text)]">Platform improvement:</strong> To understand how users interact with our Services and identify opportunities to improve functionality.</li>
              <li><strong className="text-[var(--usus-text)]">Security and fraud prevention:</strong> To identify suspicious activity, prevent unauthorised access and protect the platform.</li>
              <li><strong className="text-[var(--usus-text)]">Billing and administration:</strong> To manage subscriptions, payments, invoices and related account activities.</li>
            </ul>
          </PolicySection>

          <PolicySection id="ai" title="5. Artificial Intelligence and Automated Processing">
            <p>USUS provides features powered by artificial intelligence and machine-learning technologies. These features may include:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>AI-powered training bots.</li><li>Interactive roleplay simulations.</li><li>AI-generated training scenarios.</li><li>AI-generated conversations and responses.</li><li>Automated performance evaluations.</li><li>Training feedback and recommendations.</li><li>Analysis of user responses and communication patterns.</li>
            </ul>
            <h3 className="font-semibold text-[var(--usus-text)]">How AI Processes Information</h3>
            <p>When users interact with AI-powered features, information such as training instructions, scenario details, relevant knowledge-base content and user responses may be processed to generate outputs.</p>
            <p>Depending on the feature being used, this may involve processing text, uploaded documents, voice inputs or other information.</p>
            <h3 className="font-semibold text-[var(--usus-text)]">AI-Generated Evaluations</h3>
            <p>USUS may generate performance assessments, feedback and recommendations based on training interactions. These outputs are intended to support learning, development and training decisions. AI-generated evaluations may contain inaccuracies or limitations and should not automatically be treated as definitive assessments of an individual&apos;s abilities.</p>
          </PolicySection>

          <PolicySection id="admins" title="6. Organisation Administrators">
            <p>Where an organisation provides access to USUS for its employees or trainees, authorised administrators and managers may access relevant account, training, usage and performance information according to their permissions.</p>
          </PolicySection>

          <PolicySection id="providers" title="7. Technology and Infrastructure Providers">
            <p>We may share information with service providers that support:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Cloud hosting and infrastructure.</li><li>Database management.</li><li>File storage.</li><li>AI processing.</li><li>Email delivery.</li><li>Authentication.</li><li>Payment processing.</li><li>Security monitoring.</li><li>Analytics and diagnostics.</li>
            </ul>
            <p>These providers should only process personal information as necessary for their authorised services and subject to applicable safeguards.</p>
          </PolicySection>

          <PolicySection id="cookies" title="8. Cookies and Similar Technologies">
            <p>USUS may use cookies, local storage and similar technologies to support the operation of our Services.</p>
            <p>These technologies may be used to:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Maintain login sessions.</li><li>Remember user preferences.</li><li>Improve platform functionality.</li><li>Support security measures.</li><li>Understand platform usage.</li><li>Diagnose technical problems.</li>
            </ul>
            <p>You may be able to manage cookies through your browser settings. Disabling certain cookies or storage technologies may affect the availability or functionality of some features. Where required, we will obtain consent before using non-essential cookies or similar technologies.</p>
          </PolicySection>

          <PolicySection id="retention" title="9. Data Storage and Retention">
            <p>USUS retains personal information only for as long as reasonably necessary to fulfil the purposes for which it was collected or processed, subject to applicable legal, contractual and regulatory requirements.</p>
            <p>Retention periods may depend on:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>The type of information.</li><li>The purpose of processing.</li><li>The organisation&apos;s instructions.</li><li>The duration of the organisation&apos;s subscription.</li><li>Applicable contractual obligations.</li><li>Legal and regulatory requirements.</li><li>The need to resolve disputes or enforce agreements.</li>
            </ul>
            <p>When information is no longer required, we will take appropriate steps to delete, anonymise or securely dispose of it, subject to applicable retention obligations.</p>
            <p>Where USUS processes information on behalf of an organisation, the organisation&apos;s instructions and applicable contractual arrangements will guide retention and deletion.</p>
          </PolicySection>

          <PolicySection id="security" title="10. Information Security">
            <p>USUS takes reasonable technical and organisational measures to protect personal information against unauthorised access, disclosure, alteration, loss, misuse or destruction.</p>
            <p>Depending on the nature of the information and the Services involved, security measures may include:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Authentication and access controls.</li><li>Role-based permissions.</li><li>Secure communication protocols.</li><li>Password protection.</li><li>Database access restrictions.</li><li>Monitoring and security logging.</li><li>Backup and recovery procedures.</li><li>Internal access management.</li>
            </ul>
            <p>No electronic transmission or storage system can be guaranteed to be completely secure.</p>
            <p>Users and organisations are also responsible for maintaining the confidentiality of their account credentials and promptly notifying USUS of suspected unauthorised access.</p>
            <p>Where a personal data breach occurs, USUS will take appropriate steps to investigate, contain and address the incident and make notifications where required by applicable law.</p>
          </PolicySection>

          <PolicySection id="third-party" title="11. Third-Party Websites and Services">
            <p>Our Services may contain links to third-party websites, applications or services. These third parties operate under their own privacy policies and practices.</p>
            <p>USUS is not responsible for the privacy practices of external websites or services that we do not control. We encourage users to review the privacy policies of third-party services before providing personal information to them.</p>
          </PolicySection>

          <PolicySection id="changes" title="12. Changes to This Privacy Policy">
            <p>We may update this Privacy Policy from time to time to reflect changes in our Services, technology, business operations or applicable legal requirements.</p>
            <p>When we make material changes, we will update the revision date and may provide additional notification through our website, platform or other appropriate communication channels.</p>
            <p>We encourage users and organisations to review this Privacy Policy periodically.</p>
          </PolicySection>

          <PolicySection id="contact" title="13. Contact Us">
            <p>If you have questions, concerns or requests relating to this Privacy Policy or the processing of your personal information, please contact us:</p>
            <div className="rounded-xl border border-[var(--usus-border)] bg-[var(--usus-surface)] p-5 sm:p-6">
              <p className="font-semibold text-[var(--usus-text)]">Organisation: USUS</p>
              <p className="mt-2">Country: Nigeria</p>
              <p className="mt-2">Email: [Insert official privacy or support email]</p>
              <p className="mt-2">Website: [Insert official USUS website]</p>
              <p className="mt-2">Business address: [Insert registered business address]</p>
            </div>
            <p>For data protection enquiries, please use the subject line:</p>
            <p className="font-semibold text-[var(--usus-text)]">Data Protection and Privacy Request – USUS</p>
          </PolicySection>
        </article>
      </div>

      {/* Footer */}
      <footer className="border-t border-[var(--usus-border-soft)] bg-[var(--usus-surface)]">
        <LandingCTA/>
        <LandingFooter/>
      </footer>

    </main>
  );
}