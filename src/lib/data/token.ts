/**
 * Mirror of `TOKEN_RULES` and `COSMETICS` in
 * `langx/packages/shared/src/token.ts` and `cosmetics.ts`.
 *
 * langx marks these as "starting values only" — they are expected to move
 * once there is real activity data, which is why the page that renders them
 * says so out loud.
 */

export const tokenEarning = [
	{ action: 'Send a message', amount: '1' },
	{ action: "Correct someone else's sentence", amount: '10' },
	{ action: 'Answer a pronunciation request with a recording', amount: '10' },
	{ action: 'First conversation where both of you have spoken', amount: '15' },
	{ action: 'Finish a review in Echo (ten cards)', amount: '5' },
	{ action: 'Each month you pay for Pro', amount: '1,500' }
];

export const tokenCaps = [
	'Up to 200 tokens a day from messages.',
	'At most 60 of those from any one person, so it takes four partners to reach the ceiling and talking to one all day is not a strategy.',
	'Corrections have no overall daily cap, only a per-person one: up to 10 corrections a day of any one partner’s sentences pay, in chat and on posts together.',
	'Echo pays for five reviews a day — 25 tokens at most.',
	'A shared daily pool of 5,000 tokens is split between that day’s active users, in proportion to how active they were. No one can take more than 5% of it — 250 tokens.'
];

export const streakMilestones = [
	{ day: 7, bonus: 50 },
	{ day: 30, bonus: 250 },
	{ day: 100, bonus: 1000 },
	{ day: 180, bonus: 1500 },
	{ day: 365, bonus: 5000 },
	{ day: 730, bonus: 12000 },
	{ day: 1095, bonus: 25000 }
];

export const tokenSinks = [
	{
		name: 'Streak freeze',
		price: '200 tokens',
		description: 'Rescues one missed day. You can bank two at a time.'
	},
	{
		name: 'Fill in a missed day',
		price: '600 tokens',
		description:
			'Fills one empty square on your activity map, within the last 14 days. Two a month, and never today — today is earned.'
	},
	{
		name: 'Frames and titles',
		price: '1,000 – 100,000 tokens',
		description:
			'Cosmetic only: sixteen avatar frames from Papel Picado to Aurora Glass, and ten titles from Beginner to Legend.'
	},
	{
		name: 'Sticker packs',
		price: '1,000 – 1,500 tokens',
		description:
			'Ten packs of twelve stickers to send in a chat, every one drawn for LangX: Starter and Practice at 1,000, and Pixel, Paper Talk, Margin Notes, Polyglot, Study Desk, Night Owl, Qalam and Shared Table at 1,500. No pack is a rung above another, so any one can be bought first.'
	}
];

/**
 * The hourly gift in the wallet's store. Free and random; mirrors
 * `TOKEN_RULES.gift`. Gift tokens count like any other reward: in the
 * balance and on every table — weekly, monthly, yearly and all-time.
 */
export const tokenGift = {
	every: 'Once an hour',
	range: '0 – 250 tokens',
	description:
		'A small gift every hour, for free. Most hold a handful of tokens — about a third are empty and nine in ten hold 30 or fewer — and a few hold more. Gift tokens count like any others: they go to your balance and to every leaderboard — weekly, monthly, yearly and all-time.'
};

/** The full list, phrased so it can be read as a promise rather than a disclaimer. */
export const tokenIsNot = [
	'It is not sold on its own. The one way money brings tokens is a paid Pro plan, which adds 1,500 at the start of each month. Those count towards your balance, not the leaderboards.',
	'It cannot be sold, traded or staked. There is no exchange, no market, no marketplace, and none is planned.',
	'It cannot be sent to another user. A sticker pack you give someone is bought with your tokens and moves none: their balance does not change.',
	'It cannot be withdrawn. It does not leave the app.',
	'It is not on a blockchain. There is no chain, no contract, no wallet address.',
	'It cannot unlock a paid plan. Those are subscriptions; tokens buy none of them.'
];

/**
 * The referral programme; mirrors `TOKEN_RULES.referral` and `signupBonus`.
 * Nothing is paid for signing up — an invite pays once the invitee has had a
 * two-way conversation with someone other than the inviter — and the plan
 * bonus goes to the inviter, never to whoever paid. `maxActivationsPerMonth`
 * is the monthly limit per inviter.
 */
export const tokenInvites = [
	{ when: 'They have a real conversation with someone other than you', amount: '1,000' },
	{ when: 'They ever start a paid plan', amount: '4,000' }
];

export const tokenInviteNote =
	'At most 5,000 per person you invite. They earn 750 at the same moment, so with the 250 every new account starts with they begin on 1,000. Nothing is paid for signing up alone, and the person who pays for a plan gets no tokens for paying. Invites pay you for up to 10 people a month.';

/** v1 balances are credited to earned tokens divided by this. */
export const legacyTokenDivisor = 100;
export const welcomeBackBonus = 250;
