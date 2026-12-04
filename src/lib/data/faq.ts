/**
 * The homepage FAQ. Kept apart from the component so the page can describe
 * the same questions to search engines as FAQPage structured data.
 */
export interface FaqObject {
	id: number;
	title: string;
	content: string;
	/** An anchor for the question on /faq, for links like /faq#calls. */
	slug?: string;
	/**
	 * The homepage's answer, where the full one carries numbers. The homepage
	 * names no prices, limits or token counts; /faq and /plans keep them.
	 */
	short?: string;
}

// Answers are static strings written here, not user input.
export const faqObjects: FaqObject[] = [
	{
		id: 1,
		title: 'Is LangX free?',
		short: `Yes. Replying to messages and correcting people are unlimited for everyone. <a href="/plans">Pro</a> removes the daily limits on new chats and translations, and the yearly plan starts with a free week.`,
		content: `Yes. Replying to messages and correcting people are unlimited for everyone. On the free plan you can start 5 new chats and use 20 translations a day. <a href="/plans">Pro</a> removes those limits and adds a few extras, and the yearly plan starts with a free week.`
	},
	{
		id: 11,
		title: 'Can I get Pro without paying?',
		content: `Yes, three ways. Invite friends: each one who joins with your link and starts talking gets a week of Pro, and so do you, up to 12 weeks a year. Keep a streak: 7 days gives you a week, 100 days a month, 365 days 3 months. Or type a gift code on the plans screen in the app. Free Pro never renews and never charges you. <a href="/plans">More on the plans page</a>.`
	},
	{
		id: 2,
		title: 'Where can I use it?',
		content: `On <a href="https://apps.apple.com/app/languagexchange/id6474187141" target="_blank" rel="noopener noreferrer">iPhone</a>, <a href="https://play.google.com/store/apps/details?id=tech.newchapter.languageXchange" target="_blank" rel="noopener noreferrer">Android</a> and in your <a href="https://app.langx.io" target="_blank" rel="noopener noreferrer">browser</a>. It's the same app everywhere.`
	},
	{
		id: 12,
		slug: 'calls',
		title: 'Can I call my partner?',
		content: `Yes, on iPhone and in the <a href="https://app.langx.io" target="_blank" rel="noopener noreferrer">web app</a>: use the call button at the top of a chat for a voice or video call. You can call someone once they have sent you 5 messages, calls are free on every plan, and nothing is recorded. Calls are coming to the Android app. Rather not be called? Turn off Allow calls in Settings → Privacy.`
	},
	{
		id: 3,
		title: 'How does matching work?',
		content: `You only see people who speak the language you're learning and are learning the language you speak. That way every conversation is useful for both of you, not a favour one person does for the other.`
	},
	{
		id: 15,
		title: 'Is this a dating app?',
		content: `No. Not a dating app. Just people who want to practise. You can block or report anyone from the chat.`
	},
	{
		id: 13,
		slug: 'echo',
		title: 'What is Echo?',
		content: `Echo is where you keep the sentences you want to remember. Hold any message in a chat and choose Add to Echo. It comes back tomorrow, then in three days, then in a week. Remember it and the next wait is longer; forget it and it comes back sooner. There are ready-made packs of words too, for the language you are learning.`
	},
	{
		id: 14,
		slug: 'streaks',
		title: 'How do streaks work?',
		content: `One message a day keeps your streak alive. Miss a day and a streak freeze, bought with the <a href="/tokens">tokens</a> you earn by talking and teaching, covers it. Keep going and the streak earns you Pro: a week at 7 days, a month at 100 and 3 months at 365.`
	},
	{
		id: 9,
		title: 'Is LangX a social alternative to Duolingo?',
		content: `Yes — think of it as Duolingo made of real people. Duolingo teaches with lessons and games, but there is no one on it to have a conversation with. On LangX the practice is a conversation with a native speaker who is learning your language, and they can correct you as you go. Plenty of people use both. See <a href="/social-alternative-to-duolingo">the social alternative to Duolingo</a> and the full <a href="/open-source-alternative-to-duolingo">LangX vs Duolingo</a> comparison.`
	},
	{
		id: 10,
		title: 'How does LangX compare with Tandem and HelloTalk?',
		content: `All three connect you with native speakers. LangX matches in both directions, keeps corrections unlimited on every plan, shows no ads and is open source; Tandem and HelloTalk have far bigger communities, and their calls work in the phone apps, where LangX's are on iPhone and the web for now. <a href="/compare">Every comparison, side by side</a>.`
	},
	{
		id: 4,
		title: 'What is LangX Token?',
		content: `Points you earn by chatting and by correcting other people. You spend them inside the app on a streak freeze or on frames and titles for your profile. They aren't money: you can't buy them on their own, sell or trade them, and they never unlock a paid plan. Paying for Pro adds 1,500 a month. <a href="/tokens">Every rule is on the tokens page</a>, and the longer write-up is at <a href="https://token.langx.io" target="_blank" rel="noopener noreferrer">token.langx.io</a>.`
	},
	{
		id: 5,
		title: 'What is LangX Copilot?',
		content: `An AI helper inside a chat with a real person, in the app now as a beta on Free and <a href="/plans">Pro</a>. It has four helps, and each waits for your tap: Check my sentence, Say it in Spanish (or whichever language you are learning), Explain and Reply ideas. The person you are talking to sees none of its answers, and nothing is sent unless you send it yourself. When you ask, the text goes to Anthropic, the company that runs the AI model; for Explain and Reply ideas that includes the other person's words, and a consent sheet tells you so before the first answer. You can turn Copilot off in Settings and report any answer. Every plan has a daily allowance, Pro's is larger, and the app shows how many answers you have left. The longer write-up is at <a href="https://copilot.langx.io" target="_blank" rel="noopener noreferrer">copilot.langx.io</a>.`
	},
	{
		id: 6,
		title: 'I used LangX before. What happens to my account?',
		content: `Sign up again with the same email. Your username is saved for you and your tokens carry over. Everything that changed is on the <a href="/welcome-back">welcome back</a> page.`
	},
	{
		id: 7,
		title: 'Is it safe?',
		content: `Yes. The whole app is open source on <a href="https://github.com/langx/langx" target="_blank" rel="noopener noreferrer">GitHub</a>, so anyone can see exactly how it works and what it stores. You can report or block anyone from inside the app, reports are reviewed by our moderation team — reachable at <a href="mailto:hi@langx.io">hi@langx.io</a> — and you need to be 16 or older to join.`
	},
	{
		id: 8,
		title: 'How can I help?',
		content: `Use the app and tell people about it. If you like code or writing, the <a href="https://github.com/langx/langx/contribute" target="_blank" rel="noopener noreferrer">good first issues</a> on GitHub are a nice place to start, and the <a href="https://discord.langx.io" target="_blank" rel="noopener noreferrer">Discord</a> is where everyone talks.`
	}
];
