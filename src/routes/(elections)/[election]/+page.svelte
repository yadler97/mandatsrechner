<svelte:head>
    <title>Mandatsrechner - {data.name}</title>
    <meta property="og:title" content="Mandatsrechner - {data.name}">
    <meta name="twitter:title" content="Mandatsrechner - {data.name}">
    <meta property="og:image" content={imageUrl}>
    <meta name="twitter:image" content={imageUrl}>
</svelte:head>

<script>
    import { page } from '$app/stores';
    import ElectionCharts from '../../../ElectionCharts.svelte';
    import { setContext } from 'svelte';
    import { generateElectionStructs } from '$lib/helper';

    /** @type {{data: any}} */
    let { data } = $props();
    let electionId = $derived($page.params.election);
    let imageUrl = $derived(`https://yadler97.github.io/mandatsrechner/previews/${electionId}.png`);

    // Generate initial independent copies
    // svelte-ignore state_referenced_locally
    const initialPrevious = generateElectionStructs(data.data, data.countryCode);
    // svelte-ignore state_referenced_locally
    const initialCurrent = generateElectionStructs(data.data, data.countryCode);

    let previousData = $state(initialPrevious.voteData);
    let previousMandateData = $state(initialPrevious.mandateData);

    // svelte-ignore state_referenced_locally
    let electionState = $state({
    	...data,
    	voteData: initialCurrent.voteData,
    	mandateData: initialCurrent.mandateData,
    	majorityData: initialCurrent.majorityData,
    	baseMandateRule: data.baseMandateRule || false,
    	note: data.note || ''
    });

    $effect(() => {
        // Re-run generator whenever the route's `data` prop changes
        const freshPrevious = generateElectionStructs(data.data, data.countryCode);
        previousData.labels = freshPrevious.voteData.labels;
        previousData.datasets = freshPrevious.voteData.datasets;
        previousMandateData.labels = freshPrevious.mandateData.labels;
        previousMandateData.datasets = freshPrevious.mandateData.datasets;

        const freshCurrent = generateElectionStructs(data.data, data.countryCode);
        const voteParam = $page.url.searchParams.get('v');
        if (voteParam !== null) {
            const voteArray = voteParam.split(',').map(Number);
            const isValidVoteArray = voteArray.length === freshCurrent.voteData.datasets.length
                && voteArray.every((votes) => Number.isFinite(votes) && votes >= 0 && votes <= 100);

            if (isValidVoteArray) {
                freshCurrent.voteData.datasets.forEach((dataset, index) => {
                    dataset.data[dataset.index] = voteArray[index];
                });
            } else {
                console.warn('Ignoring invalid share-link vote data.');
            }
        }

        electionState.data = data.data;
        electionState.name = data.name;
        electionState.voteData = freshCurrent.voteData;
        electionState.mandateData = freshCurrent.mandateData;
        electionState.majorityData = freshCurrent.majorityData;
        electionState.mandateCount = data.mandateCount;
        electionState.threshold = data.threshold;
        electionState.apportionmentMethod = data.apportionmentMethod;
        electionState.date = data.date;
        electionState.lastDate = data.lastDate;
        electionState.countryCode = data.countryCode;
        electionState.baseMandateRule = data.baseMandateRule || false;
        electionState.note = data.note || '';
    });

    setContext('electionState', electionState);
    setContext('previousData', previousData);
    setContext('previousMandateData', previousMandateData);
</script>

<ElectionCharts />