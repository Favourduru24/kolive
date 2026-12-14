export interface LegalSection {
    id: string;
    title: string;
    body: string[];
    list?: string[];
  }
  
  export interface LegalDoc {
    eyebrow: string;
    title: string;
    description: string;
    updated: string;
    sections: LegalSection[];
  }
  
  export const privacyPolicy: LegalDoc = {
    eyebrow: "Privacy Policy",
    title: "How we protect your family's information.",
    description:
      "We take the privacy of every child and family seriously. This policy explains what we collect, why we collect it and how we keep it safe.",
    updated: "[Date]",
    sections: [
      {
        id: "who-we-are",
        title: "Who we are",
        body: [
          "Ave Maria Academy ([School legal name], [address]) is responsible for the personal information described in this policy. We handle information in line with [applicable data protection law, e.g. the Nigeria Data Protection Act 2023 or the GDPR].",
          "You can reach us about anything in this policy at [privacy email].",
        ],
      },
      {
        id: "what-we-collect",
        title: "Information we collect",
        body: ["We only collect what we need to care for and educate your child. This may include:"],
        list: [
          "Your child's name, date of birth and program details",
          "Parent or guardian names, phone numbers, email and home address",
          "Emergency contacts and people authorised to collect your child",
          "Medical information, allergies and dietary needs you choose to share",
          "Attendance, learning progress and wellbeing notes",
          "Information you send us through forms on this website",
        ],
      },
      {
        id: "how-we-use",
        title: "How we use information",
        body: ["We use this information to:"],
        list: [
          "Process applications and manage enrolment",
          "Keep children safe and respond to medical needs",
          "Communicate with families about learning, events and updates",
          "Meet our legal and regulatory responsibilities",
          "Improve our programs and this website",
        ],
      },
      {
        id: "childrens-information",
        title: "Children's information",
        body: [
          "We take extra care with information about children. Only staff who need it to care for your child can access it, and we never use it for marketing.",
        ],
      },
      {
        id: "photos",
        title: "Photos & media",
        body: [
          "We take photos and videos to record learning and share special moments with families. We will only use your child's image on our website, social media or printed materials with your written consent, and you can withdraw consent at any time.",
        ],
      },
      {
        id: "sharing",
        title: "Sharing information",
        body: [
          "We never sell personal information. We only share it when necessary. For example, with health professionals in an emergency, with authorities when the law requires it, or with trusted service providers (such as our email or hosting provider) who must keep it secure and confidential.",
        ],
      },
      {
        id: "retention",
        title: "How long we keep it",
        body: [
          "We keep information only as long as needed for the purpose it was collected, or as required by law. Applications that don't lead to enrolment are deleted after [period].",
        ],
      },
      {
        id: "security",
        title: "Keeping it secure",
        body: [
          "We use secure systems, restricted staff access and staff training to protect personal information from loss, misuse or unauthorised access.",
        ],
      },
      {
        id: "your-rights",
        title: "Your rights",
        body: ["Depending on the law that applies, you have the right to:"],
        list: [
          "Ask for a copy of the information we hold about you or your child",
          "Ask us to correct anything that is wrong",
          "Ask us to delete information we no longer need",
          "Withdraw consent you have given, such as for photos",
          "Complain to the data protection authority",
        ],
      },
      {
        id: "cookies",
        title: "Cookies",
        body: [
          "This website uses only the cookies needed for it to work, plus [any analytics tool, e.g. none / Google Analytics] to understand how visitors use the site. You can block cookies in your browser settings.",
        ],
      },
      {
        id: "contact",
        title: "Contact us",
        body: [
          "Questions or requests about your information? Email [privacy email] or call [phone]. We aim to respond within [number] working days.",
        ],
      },
      {
        id: "changes",
        title: "Changes to this policy",
        body: ["We may update this policy from time to time. The date at the top of this page shows when it last changed."],
      },
    ],
  };
  
  export const safeguardingPolicy: LegalDoc = {
    eyebrow: "Safeguarding & Child Protection",
    title: "Every child's safety comes first.",
    description:
      "Safeguarding is everyone's responsibility at Ave Maria International Academy. This policy sets out how we protect children and what to do if you have a concern.",
    updated: "[Date]",
    sections: [
      {
        id: "commitment",
        title: "Our commitment",
        body: [
          "We are committed to providing a safe, caring environment where every child is protected from harm, abuse and neglect. Every member of our team understands their duty to keep children safe and to act on any concern, however small.",
        ],
      },
      {
        id: "dsl",
        title: "Designated Safeguarding Lead",
        body: [
          "Our Designated Safeguarding Lead (DSL) is [Name, role], who can be reached on [phone] or [email]. Our deputy is [Name]. They are trained to handle concerns and work with the relevant authorities.",
        ],
      },
      {
        id: "safer-recruitment",
        title: "Safer recruitment",
        body: ["Everyone who works with our children is carefully checked before they start, including:"],
        list: [
          "Identity, qualification and employment history checks",
          "Background and criminal record checks where available",
          "At least two references",
          "A probation period with close supervision",
        ],
      },
      {
        id: "training",
        title: "Staff training",
        body: [
          "All staff complete safeguarding training when they join and refresh it at least once a year, so they know how to recognise signs of harm and respond correctly.",
        ],
      },
      {
        id: "recognising",
        title: "Recognising concerns",
        body: ["Staff are trained to notice changes that may mean a child needs help, such as:"],
        list: [
          "Unexplained injuries or marks",
          "Sudden changes in behaviour, mood or sleep",
          "Signs of neglect, such as hunger or poor hygiene",
          "Things a child says that worry us",
        ],
      },
      {
        id: "reporting",
        title: "Reporting a concern",
        body: ["If you are worried about a child, please:"],
        list: [
          "Speak to our Designated Safeguarding Lead as soon as possible",
          "Share what you saw or heard. Don't try to investigate yourself",
          "If a child is in immediate danger, call [emergency number] straight away",
        ],
      },
      {
        id: "online-safety",
        title: "Photos & online safety",
        body: [
          "Staff may only take photos on school-owned devices, never personal phones. We never share children's images without written parental consent, and we ask families not to post photos of other children online.",
        ],
      },
      {
        id: "collection",
        title: "Visitors & collection",
        body: [
          "All visitors sign in, wear a badge and are accompanied. Children are only released to adults named on their collection list. If someone new is collecting, please tell us in advance and share your family password.",
        ],
      },
      {
        id: "intimate-care",
        title: "Intimate care",
        body: [
          "Nappy changing and toileting support are carried out with dignity, in designated areas, by trained staff and in line with each child's care plan.",
        ],
      },
      {
        id: "whistleblowing",
        title: "Whistleblowing",
        body: [
          "Anyone can raise concerns about a staff member's conduct directly with [Head of School] or, if the concern is about them, with [governing body / external authority]. Concerns raised in good faith are always protected.",
        ],
      },
      {
        id: "review",
        title: "Policy review",
        body: ["This policy is reviewed every year, or sooner if guidance or the law changes."],
      },
    ],
  };


  /* ───────── Parent resources ───────── */
export const resourceCategories = ["All", "Forms", "Policies", "Menus", "Guides"] as const;

export type ResourceCategory = (typeof resourceCategories)[number];

export interface ParentResource {
  title: string;
  description: string;
  category: Exclude<ResourceCategory, "All">;
  href: string;
  meta: string;
  download: boolean;
}

export const parentResources: ParentResource[] = [
  { title: "Enrolment form", description: "Complete and bring to your enrolment meeting.", category: "Forms", href: "/resources/enrolment-form.pdf", meta: "PDF", download: true },
  { title: "Medical & allergy form", description: "Tell us about health needs, allergies and medication.", category: "Forms", href: "/resources/medical-form.pdf", meta: "PDF", download: true },
  { title: "Photo consent form", description: "Choose how we may use photos of your child.", category: "Forms", href: "/resources/photo-consent.pdf", meta: "PDF", download: true },
  { title: "Authorised collection form", description: "List the adults allowed to collect your child.", category: "Forms", href: "/resources/collection-form.pdf", meta: "PDF", download: true },
  { title: "Safeguarding policy", description: "How we keep every child safe.", category: "Policies", href: "/safeguarding", meta: "Web page", download: false },
  { title: "Privacy policy", description: "How we protect your family's information.", category: "Policies", href: "/privacy-policy", meta: "Web page", download: false },
  { title: "Sickness & exclusion policy", description: "When children should stay home and for how long.", category: "Policies", href: "/resources/sickness-policy.pdf", meta: "PDF", download: true },
  { title: "Weekly menu", description: "This term's healthy breakfast, lunch and snacks.", category: "Menus", href: "/resources/weekly-menu.pdf", meta: "PDF", download: true },
  { title: "New parent welcome guide", description: "Everything you need for a happy first week.", category: "Guides", href: "/resources/welcome-guide.pdf", meta: "PDF", download: true },
  { title: "Uniform & what to pack", description: "Uniform items, spare clothes and daily essentials.", category: "Guides", href: "/resources/uniform-guide.pdf", meta: "PDF", download: true },
  { title: "Term dates & holidays", description: "Key dates for the school year.", category: "Guides", href: "/resources/term-dates.pdf", meta: "PDF", download: true },
];