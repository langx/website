<script lang="ts">
	import Button from '$lib/components/atoms/Button.svelte';
	import UiIcon from '$lib/components/atoms/UiIcon.svelte';
	import PageHeader from '$lib/components/organisms/PageHeader.svelte';
	import Tokens from '$lib/components/organisms/Tokens.svelte';
</script>

<div class="container">
	<PageHeader
		eyebrow="Tokens"
		title="A point you earn by helping somebody"
		lede="Tokens are in-app points, earned by practising and teaching and spent on a streak freeze, a missed day or something cosmetic. They are not sold on their own — paying for Pro adds 1,500 a month — and they cannot be sold, traded or withdrawn. There is no chain behind them. Here is how they are earned, capped and spent."
	/>

	<!--
		The write-up is offered before the rules, not after them: somebody who
		came here for the model should not have to read a page of ceilings first.
	-->
	<div class="promo">
		<p>
			The model itself — where it came from, what it is for, and the thinking behind it — is written
			up in full on its own site.
		</p>
		<Button href="https://token.langx.io" variant="secondary" size="lg">
			Open token.langx.io
			{#snippet icon()}
				<UiIcon name="external" size={18} />
			{/snippet}
		</Button>
	</div>

	<Tokens />
</div>

<style lang="scss">
	@use '$lib/scss/breakpoints' as *;

	// Stacked and left-aligned, not a full-width row: the rules below sit in a
	// 1.2fr column, so a button pushed to the container's right edge lands over
	// the phone and reads as belonging to neither.
	.promo {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--space-sm);
		padding: 0 0 var(--space-lg);

		p {
			margin: 0;
			max-width: 52ch;
			font-size: 1rem;
			line-height: 1.6;
			color: var(--color--text-shade);
		}
	}
</style>
