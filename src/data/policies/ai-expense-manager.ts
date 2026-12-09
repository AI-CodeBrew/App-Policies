import type { AppPolicy } from "../types";

export const aiExpenseManager: AppPolicy = {
  slug: "aiexpensemanager",
  name: "AI Expense Manager",
  shortDescription:
    "Personal finance app for tracking expenses, budgets, and savings goals, with an AI assistant on WhatsApp and shared group expenses.",
  platform: "Android",
  effectiveDate: "December 10, 2026",
  lastUpdated: "December 10, 2026",
  contactEmail: "fynktech@gmail.com",
  homepage: {
    developer: "FynkTech",
    fullDescription: [
      "AI Expense Manager is a personal finance app that helps you track income and expenses, set budget categories, and follow savings goals.",
      "You can log expenses and ask questions about your spending through our AI assistant on WhatsApp, add expenses from a voice note or a photo of a bill, and share expenses with family or friends in groups.",
    ],
    features: [
      "Record income and expense transactions with categories, dates, and notes",
      "Add expenses from a voice note or a photo of a bill",
      "Create and manage budget categories with allocated vs spent amounts",
      "Set and track savings goals with targets and deadlines",
      "Log expenses and ask about your spending through the AI assistant on WhatsApp",
      "Share expenses in groups, split them, and see who owes whom",
      "Optional feedback on AI responses to improve answer quality",
    ],
    dataRequested: [
      "Account details (name, email, password) when you register, or your Google account details if you sign in with Google",
      "Financial data you enter (transactions, budgets, savings goals)",
      "Your WhatsApp number and the messages, voice notes, and photos you send to our WhatsApp number",
      "Voice notes and bill photos you choose to send so we can read the expense",
      "Group details if you create or join a group (members' names and WhatsApp numbers, shared expenses, payments)",
      "AI assistant chat messages and responses",
      "Optional feedback ratings and comments on AI answers",
    ],
    dataUsePurpose: [
      "To create, maintain, and authenticate your account",
      "To power expense tracking, budgets, and savings goals you configure",
      "To log expenses and answer questions you send through the AI assistant and WhatsApp",
      "To run shared groups: split expenses and work out who owes whom",
      "To improve assistant quality using optional feedback you submit",
      "The camera, photo library, and microphone are used only when you choose to photograph a bill or record a voice note",
      "We do not collect location, contacts, or advertising IDs, and we do not sell your data",
    ],
  },
  accountDeletion: {
    lastUpdated: "December 10, 2026",
    howToRequest: [
      "If you use the App: send an email to fynktech@gmail.com from the email address linked to your AI Expense Manager account, with the subject line \"Delete My Account\". If you linked WhatsApp, include your WhatsApp number.",
      "If you only use our WhatsApp number as a group member (without the App): send an email to fynktech@gmail.com with the subject line \"Delete My Data\" and include the WhatsApp number you use with us.",
      "We will verify your request and confirm once your account and data have been deleted.",
    ],
    whatHappens: [
      "Your account, profile information, and login credentials will be permanently deleted, typically within 30 days of your request.",
      "All financial data you entered — transactions, budget categories, and savings goals — will be permanently deleted.",
      "Your AI assistant chat history and any feedback you gave on AI responses will be permanently deleted.",
      "Your linked WhatsApp number and WhatsApp settings will be permanently deleted.",
      "Groups you created will be permanently deleted, together with all their expenses and payments.",
      "You will be removed from groups other people created. Group expenses you were part of stay in those groups so the other members' balances remain correct, but your name is replaced with \"Former member\" and your phone number is removed.",
      "We do not retain any data that personally identifies you after deletion, beyond what is required to comply with legal or accounting obligations, if any.",
    ],
    questionsNote:
      "If you have any questions about this process, contact us at fynktech@gmail.com. To stop using the WhatsApp assistant without deleting your account, unlink your number on the WhatsApp Assistant screen in the App.",
  },
  intro: [
    'AI Expense Manager ("the App") helps you track income and expenses, set budget categories and savings goals, log expenses and ask questions through our AI assistant on WhatsApp, and share expenses with other people in groups. This policy explains what information the App collects, how it is used, where it is stored, and your choices.',
    "It applies to people who use the App and to people who only use our WhatsApp number as members of a group.",
  ],
  sections: [
    {
      id: "information-we-collect",
      title: "1. Information We Collect",
      content: [],
      bullets: [
        "Account information: name, email address, and password (stored as a salted bcrypt hash, never in plain text) when you register. If you sign in with Google, we receive your name, email address, and profile photo from Google.",
        "Financial data you enter: transactions (amount, category, date, notes), budget categories (name, allocated/spent amounts), and savings goals (title, target/current amount, deadline).",
        "WhatsApp information: if you link WhatsApp or message our WhatsApp number, your phone number, your WhatsApp profile name, and the messages, voice notes, photos, and documents you send us.",
        "Voice notes and bill photos: voice recordings, and photos or PDFs of bills, that you choose to send in the App or on WhatsApp so we can read the expense from them.",
        "Group information: if you create or join a group, the group's name, its members' names and WhatsApp numbers, the shared expenses (amount, category, note, date), who paid, how each expense is split, and payments between members.",
        "AI assistant data: the messages you send to the AI assistant and its responses, stored as chat history tied to your account.",
        "Feedback: an optional thumbs up/down rating, plus an optional written reason, that you give on an AI response.",
        "We do not collect location data, contacts, a device advertising ID, or any data for advertising purposes. The App does not use any advertising SDKs.",
      ],
    },
    {
      id: "how-we-use",
      title: "2. How We Use Information",
      content: [],
      bullets: [
        "To create, maintain, and authenticate your account.",
        "To let you record transactions, manage budget categories, and track savings goals.",
        "To log expenses and answer questions you send through the AI assistant and WhatsApp, including expenses read from voice notes and bill photos.",
        "To run shared groups: record group expenses, split them, and work out who owes whom.",
        "To verify your phone number when you link WhatsApp, and to reply to you there.",
        "To use your feedback on AI responses to understand and improve the quality of the assistant's answers.",
        "To keep the App secure and reliable.",
      ],
    },
    {
      id: "shared-groups",
      title: "3. Shared Groups",
      content: [],
      bullets: [
        "What members see: everyone in a group can see the group's name, its members' names, every group expense, who paid, how it was split, payments between members, and the balances. Any member can ask the WhatsApp assistant about the group's spending.",
        "What stays private: your personal transactions, budgets, goals, and chats are never shown to a group. Group expenses are kept separate from personal ones.",
        "People without the App: a group owner can invite people who do not use the App. A person is added only when they send the join message from their own WhatsApp. We then keep their number, name, and group messages only to run the group. We only reply on WhatsApp to people who have messaged us first.",
        "Leaving a group: the group owner can remove a member. Expenses that member was part of stay in the group so that everyone's balances remain correct.",
        "Group owners should invite only people who are happy to share expenses this way.",
      ],
    },
    {
      id: "device-permissions",
      title: "4. Device Permissions",
      content: [],
      bullets: [
        "Camera and photo library: used only when you choose to photograph or pick a bill.",
        "Microphone: used only while you record a voice note.",
        "Storage on your device: the App keeps a copy of your records on your phone so it works offline, and keeps your sign-in token in the device's secure storage.",
      ],
    },
    {
      id: "storage-third-parties",
      title: "5. Where Your Data Is Stored & Third Parties",
      content: [
        "All app data — account, transactions, budgets, goals, groups, chat history, and feedback — is stored in a MongoDB Atlas database, accessed only through our own backend API, hosted on Render.",
        "We use these service providers to run the App:",
      ],
      bullets: [
        "Meta (WhatsApp Business Platform): delivers WhatsApp messages between you and us.",
        "OpenAI: processes the text of your AI assistant and WhatsApp messages, your voice notes, and your bill photos, together with the relevant expense data, to read expenses and generate replies. See the OpenAI Privacy Policy (https://openai.com/policies/privacy-policy).",
        "Google: provides Google Sign-In. See the Google Privacy Policy (https://policies.google.com/privacy).",
      ],
    },
    {
      id: "sharing",
      title: "6. Data Sharing",
      content: [
        "We do not sell your personal or financial data, and we do not use it for advertising. We only share your data with the service providers named above, strictly to operate the App's core features, or where required by law. Group information is shared with the other members of that group, as described in Shared Groups.",
      ],
    },
    {
      id: "retention",
      title: "7. Data Retention & Deletion",
      content: [],
      bullets: [
        "Your account and financial data are retained for as long as your account is active.",
        "Voice notes and bill photos are not stored. Once the expense has been read from them, only the resulting entry is kept.",
        "Group records are kept while the group exists. When the group owner deletes a group, its records are deleted.",
        "You can request deletion of your account and associated data at any time by contacting us at the email address below. See our Delete Account page for details.",
      ],
    },
    {
      id: "your-choices",
      title: "8. Your Choices",
      content: [],
      bullets: [
        "Edit or delete your transactions, budgets, and goals in the App.",
        "Choose where your WhatsApp messages are saved (Personal or a group) on the Groups screen.",
        "Unlink WhatsApp at any time from the WhatsApp Assistant screen.",
        "Ask to leave a group, or ask for a copy of your data, by contacting us.",
      ],
    },
    {
      id: "security",
      title: "9. Data Security",
      content: [
        "We use reasonable administrative and technical safeguards to protect your information, including encrypted connections, password hashing (bcrypt), and token-based session authentication (JWT). However, no method of transmission over the internet or electronic storage is 100% secure.",
      ],
    },
    {
      id: "children",
      title: "10. Children's Privacy",
      content: [
        "The App is not directed at children under 13, and we do not knowingly collect information from them.",
      ],
    },
    {
      id: "changes",
      title: "11. Changes to This Policy",
      content: [
        "We may update this policy from time to time. Changes will be posted on this page with an updated revision date.",
      ],
    },
    {
      id: "contact",
      title: "12. Contact Us",
      content: [
        "Questions about this policy or your data? Contact us at:",
      ],
      bullets: ["App Name: AI Expense Manager", "Email: fynktech@gmail.com"],
    },
  ],
};
