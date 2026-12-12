<script>
    import ChartCanvas from './ChartCanvas.svelte';
    import { getContext } from 'svelte';
    import { onMount } from 'svelte';

    import { ApportionmentMethods, dhondt, saintelague, hareniemeyer } from '$lib/apportionmentMethods';
    import { estimateDistrictVoteShares, formatDate, getMajority, getTwoThirdsMajority, getYear } from '$lib/helper';
    import { getTransColour, PartyColoursEU } from '$lib/partyColours';
    import { EUGroupNames, EUGroups } from '$lib/euGroups';
	import { createBarChartOptions, createMajorityChartOptions, createMandateChartOptions } from './chartOptions';

    let isMobile = $state(false);

    onMount(() => {
        const media = window.matchMedia('(max-width: 768px)');
        isMobile = media.matches;

        const listener = (e) => (isMobile = e.matches);
        media.addEventListener('change', listener);
        return () => media.removeEventListener('change', listener);
    });

    let electionState = getContext('electionState');
    let previousData = getContext('previousData');
    let previousMandateData = getContext('previousMandateData');

    let majority = $derived(getMajority(electionState.mandateCount));
    let twoThirdsMajority = $derived(getTwoThirdsMajority(electionState.mandateCount));
    let displayDate = $derived(formatDate(electionState.date));

    let mandates = $state([]);
    let others = $state();
    let calculationHistory = $state([]);
    let eligibleIndices = $state([]);
    let calculationDatasets = $state([]);
    let selectedDistrict = $state('');
    let districtCalculations = $derived.by(() => {
        const districts = electionState.data?.electoralDistricts;
        if (!districts) return [];

        const globalVoteShares = Object.fromEntries(
            electionState.data.partyOrder.map((party) => {
                const dataset = electionState.voteData.datasets.find((item) => item.label === party);
                return [party, dataset?.data[dataset.index] ?? 0];
            })
        );

        return Object.entries(districts).map(([name, district]) => {
            const historicalDistrictMultipliers = Object.fromEntries(
                Object.entries(district.partyResults).map(([party, result]) => {
                    const historicalGlobalShare = electionState.data.parties[party]?.votes ?? 0;
                    return [
                        party,
                        historicalGlobalShare > 0 ? result.votes / historicalGlobalShare : 1
                    ];
                })
            );
            const estimatedShares = estimateDistrictVoteShares(
                globalVoteShares,
                historicalDistrictMultipliers
            );
            const datasets = electionState.voteData.datasets
                .filter((party) => district.partyResults[party.label] !== undefined)
                .map((party) => {
                    return {
                        ...party,
                        index: 0,
                        data: [estimatedShares[party.label]],
                        reservedSeats: undefined
                    };
                });
            const result = calcMandates(datasets, district.mandateCount);

            return { name, datasets, ...result };
        });
    });
    let activeDistrictCalculation = $derived(
        districtCalculations.find((district) => district.name === selectedDistrict)
    );

    let calcResult = $derived.by(() => {
        if (districtCalculations.length === 0) {
            return {
                ...calcMandates(electionState.voteData.datasets),
                calculationDatasets: electionState.voteData.datasets
            };
        }

        const mandatesByParty = new Array(electionState.voteData.datasets.length).fill(0);
        districtCalculations.forEach((district) => {
            district.datasets.forEach((party, index) => {
                const partyIndex = electionState.voteData.datasets.findIndex(
                    (voteDataset) => voteDataset.label === party.label
                );
                mandatesByParty[partyIndex] += district.mandates[index] ?? 0;
            });
        });

        return {
            mandates: mandatesByParty,
            others: 100 - electionState.voteData.datasets.reduce(
                (sum, party) => sum + (party.data[party.index] ?? 0),
                0
            ),
            eligibleIndices: activeDistrictCalculation?.eligibleIndices ?? [],
            history: activeDistrictCalculation?.history ?? [],
            calculationDatasets: activeDistrictCalculation?.datasets ?? []
        };
    });

    $effect(() => {
        mandates = calcResult.mandates;
        others = calcResult.others;
        eligibleIndices = calcResult.eligibleIndices;
        calculationHistory = calcResult.history;
        calculationDatasets = calcResult.calculationDatasets;
    });

    $effect(() => {
        if (districtCalculations.length > 0 && !districtCalculations.some((district) => district.name === selectedDistrict)) {
            selectedDistrict = districtCalculations[0].name;
        }
    });

    let filteredData = $derived.by(() => {
        const activeIndices = electionState.voteData.labels
            .map((_, i) => i)
            .filter(i => electionState.voteData.datasets.some(ds => ds.index === i && ds.reservedSeats === undefined));

        const labels = activeIndices.map(i => electionState.voteData.labels[i]);
        const sourceDatasets = electionState.voteData.datasets.filter(ds => ds.reservedSeats === undefined);

        const datasets = sourceDatasets.map(ds => {
            const newData = activeIndices.map(idx => ds.data[idx] || 0);
            const { index, ...rest } = ds;
            return {
                ...rest,
                data: newData,
                order: 1,
                stack: 'current',
                categoryPercentage: 0.35,
                barPercentage: 3
            };
        });

        return { labels, datasets };
    });

    let previousDatasets = $state([]);
    let previousMandateDatasets = $state([]);
    let currentElectionName = $state("");

    $effect(() => {
        const isNewElection = electionState.name !== currentElectionName;
        if (!isNewElection) return;

        previousDatasets = previousData.datasets.map(ds => {
            const partyKey = ds.label;
            return {
                ...ds,
                label: `${ds.label} (${getYear(electionState.lastDate)})`,
                data: [...ds.data],
                order: 2,
                stack: 'previous',
                backgroundColor: getTransColour(ds.backgroundColor),
                categoryPercentage: 0.8,
                barPercentage: 0.9,
            };
        });

        previousMandateDatasets = previousMandateData.datasets.map(ds => {
            const resolvedBackground = ds.backgroundColor.map(colour => {
                return getTransColour(colour);
            });

            return {
                label: `${ds.label} (${getYear(electionState.lastDate)})`,
                data: [...ds.data],
                backgroundColor: resolvedBackground,
                weight: 0.4,
            };
        });

        currentElectionName = electionState.name;
    });

    let barChartData = $derived({
        labels: filteredData.labels,
        datasets: [...previousDatasets, ...filteredData.datasets]
    });

    let mandateChartData = $derived({
        labels: electionState.mandateData.labels,
        datasets: [...previousMandateDatasets, ...electionState.mandateData.datasets]
    });

    function validatePartyShare(index, partyIndex) {
        if (electionState.voteData.datasets[index].data[partyIndex] > 100) {
            electionState.voteData.datasets[index].data[partyIndex] = 100;
        }
    }

    let tableView = $state('rounds'); // 'rounds' or 'divisors'
    let divisorGrid = $state([]);
    let lowestWinningQuotient = $state(0);

    function calcMandates(dataset, mandateCount = electionState.mandateCount) {
        const filteredParties = dataset.filter(party => party.order !== 2);

        const totalVotesInDataset = filteredParties.reduce((sum, party) => {
            return sum + (party.data[party.index] || 0);
        }, 0);

        const others = 100 - totalVotesInDataset;

        const currentIndices = filteredParties
            .map((party, index) => (party.order != 2 && party.reservedSeats === undefined) ? index : -1)
            .filter(index => {
                if (index === -1) return false;
                const party = filteredParties[index];
                const value = party.data[party.index];

                return value >= electionState.threshold || party.isChecked || party.isExemptFromThreshold;
            });

        const reservedParties = dataset.filter(p => p.reservedSeats !== undefined && p.order != 2);
        const totalReservedSeats = reservedParties.reduce((sum, p) => sum + p.reservedSeats, 0);
        const nonReservedMandateCount = mandateCount - totalReservedSeats;

        let eligibleShares = currentIndices.map(idx => dataset[idx].data[dataset[idx].index]);
        let finalMandates = new Array(filteredParties.length).fill(0);
        let history = [];

        if (eligibleShares.length > 0 && nonReservedMandateCount > 0) {
            let result;
            if (electionState.apportionmentMethod == ApportionmentMethods.DHONDT) {
                result = dhondt(eligibleShares, nonReservedMandateCount);
            } else if (electionState.apportionmentMethod == ApportionmentMethods.SAINTE_LAGUE) {
                result = saintelague(eligibleShares, nonReservedMandateCount);
            } else {
                result = hareniemeyer(eligibleShares, nonReservedMandateCount);
            }
            history = result.history || [];
            currentIndices.forEach((origIdx, i) => {
                finalMandates[origIdx] = result.mandates[i];
            });
        }

        dataset.forEach((party, i) => {
            if (party.reservedSeats !== undefined) finalMandates[i] = party.reservedSeats;
        });

        return {
            mandates: finalMandates,
            others: others,
            eligibleIndices: currentIndices,
            history: history
        };
    }

    $effect(() => {
        if (calculationHistory.length === 0) return;

        lowestWinningQuotient = calculationHistory[calculationHistory.length - 1].quotients[
            calculationHistory[calculationHistory.length - 1].winnerIdx
        ];

        const districtMandates = districtCalculations.length > 0
            ? activeDistrictCalculation?.mandates ?? []
            : mandates;
        const maxSeats = Math.max(0, ...districtMandates) + 1;
        const currentShares = eligibleIndices.map(idx =>
            calculationDatasets[idx].data[calculationDatasets[idx].index]
        );

        divisorGrid = Array.from({ length: maxSeats }, (_, i) => {
            const d = electionState.apportionmentMethod === ApportionmentMethods.SAINTE_LAGUE ? (i + 0.5) : (i + 1);
            return {
                divisor: d,
                values: currentShares.map(share => share / d)
            };
        });
    });

    $effect(() => {
        const mandatesByParty = new Map(
            electionState.voteData.datasets.map((party, index) => [party.label, mandates[index] ?? 0])
        );

        electionState.mandateData.datasets[0].data = electionState.mandateData.labels.map(
            partyName => mandatesByParty.get(partyName) ?? 0
        );
        electionState.majorityData.datasets.forEach((dataset) => {
            dataset.data = [mandatesByParty.get(dataset.label) ?? 0];
        });
    });

    let selectedParties = $derived.by(() => {
        let total = 0;
        electionState.majorityData.datasets.forEach((dataset) => {
            if (!dataset.hidden) {
                total += dataset.data[0];
            }
        });
        return total;
    });

    async function copyShareLink() {
        const voteValues = electionState.voteData.datasets.map(ds => {
            const idx = ds.index;
            return ds.data[idx];
        }).join(',');

        const url = new URL(window.location.href);
        url.searchParams.set('v', voteValues);

        try {
            await navigator.clipboard.writeText(url.toString());
            alert("Link wurde in die Zwischenablage kopiert!");
        } catch (err) {
            console.error("Fehler beim Kopieren des Links:", err);
            alert("Kopieren fehlgeschlagen.");
        }
    }

    let plainBarChartData = $derived(structuredClone($state.snapshot(barChartData)));
    let plainMandateData = $derived(structuredClone($state.snapshot(mandateChartData)));
    let plainMajorityData = $derived(structuredClone($state.snapshot(electionState.majorityData)));

    const isDarkMode = $derived.by(() => {
        if (typeof window !== 'undefined') {
            return window.matchMedia('(prefers-color-scheme: dark)').matches;
        }
        return false;
    });

    const chartColors = $derived.by(() => {
        return isDarkMode
            ? {
                text: '#e0e0e0',
                textMuted: '#b0b0b0',
                grid: '#333',
                border: '#555',
                green: '#51cf66',
                red: '#ff6b6b'
            }
            : {
                text: '#212529',
                textMuted: '#666',
                grid: '#e0e0e0',
                border: '#ccc',
                green: 'green',
                red: 'red'
            };
    });

    let barChartOptions = $derived(
        createBarChartOptions({
            electionState,
            filteredData,
            threshold: electionState.threshold,
            chartColors
        })
    );

    let mandateChartOptions = $derived(
        createMandateChartOptions({
            dataIndex: 0,
            chartColors
        })
    );

    let majorityChartOptions = $derived(
        createMajorityChartOptions({
            electionState,
            mandateCount: electionState.mandateCount,
            majority,
            twoThirdsMajority,
            chartColors
        })
    );

    function formatDefault(node, value) {
        function setFormattedValue(val) {
            if (document.activeElement === node) return;

            if (val !== undefined && val !== null && !isNaN(val)) {
                node.value = Number(val).toFixed(2);
            }
        }

        setFormattedValue(value);

        return {
            update(newValue) {
                setFormattedValue(newValue);
            }
        };
    }
</script>

<h1 class="election_name">{electionState.name}</h1>

<h2>Stimmenanteile</h2>
<section class="vote_share_section">
    <div class="info_container element_card">
        <p>Allgemeine Informationen</p>
        <table>
            <tbody>
                <tr>
                    <th>Wahltermin</th>
                    <td>{displayDate}</td>
                </tr>
                <tr>
                    <th>Abgeordnete</th>
                    <td>{electionState.mandateCount}</td>
                </tr>
                <tr>
                    <th>Sperrklausel</th>
                    <td>{#if electionState.threshold > 0}
                        {electionState.threshold} %
                    {:else}
                        keine
                    {/if}</td>
                </tr>
                <tr>
                    <th>Sitzzuteilungsverfahren</th>
                    <td>{electionState.apportionmentMethod}</td>
                </tr>
            </tbody>
        </table>
    </div>

    <div class="bar_container element_card">
        <ChartCanvas type="bar" data={plainBarChartData} options={barChartOptions} name={electionState.name} />
    </div>

    <div class="input_fields_vote element_card">
        {#each [...electionState.voteData.datasets].map((p, i) => ({ ...p, originalIndex: i }))
            .sort((a, b) => {
                const indexDiff = a.index - b.index;
                return indexDiff !== 0 ? indexDiff : a.label.localeCompare(b.label);
            }) as party (party.originalIndex)}
            {#if electionState.voteData.datasets[party.originalIndex].order != 2 && !party.reservedSeats}
                <div class="input_field_vote_party">
                    <div class="display-group">
                        <span class="color-preview" style="background-color: {party.backgroundColor}"></span>
                        <div class="label-stack">
                            <label for="input_party_{party.originalIndex}">{party.label}</label>
                            <span
                                class="eu-group-tag"
                                style="
                                    background-color: {PartyColoursEU[EUGroups[electionState.countryCode]?.[party.label]]?.bg || '#999999'};
                                    color: {PartyColoursEU[EUGroups[electionState.countryCode]?.[party.label]]?.text || 'white'};
                                "
                                title={EUGroupNames[EUGroups[electionState.countryCode]?.[party.label] || 'NI']}
                            >
                                {EUGroups[electionState.countryCode]?.[party.label] || 'NI'}
                            </span>
                        </div>
                    </div>
                    <span class="valuePadding">
                        <input
                            id="input_party_{party.originalIndex}"
                            type="number"
                            step="any"
                            use:formatDefault={electionState.voteData.datasets[party.originalIndex].data[party.index]}
                            bind:value={electionState.voteData.datasets[party.originalIndex].data[party.index]}
                            min=0
                            max=100
                            oninput={() => validatePartyShare(party.originalIndex, party.index)}
                        >
                         %
                    </span>
                </div>
                {#if electionState.voteData.datasets[party.originalIndex].data[party.index] < electionState.threshold && electionState.baseMandateRule && !party.isExemptFromThreshold}
                    <div class="base_mandate_checkbox">
                        <label for="checkbox_party_{party.originalIndex}">{electionState.baseMandateRule} Grundmandat(e)?</label>
                        <input id="checkbox_party_{party.originalIndex}" type="checkbox" bind:checked={electionState.voteData.datasets[party.originalIndex].isChecked}>
                    </div>
                {/if}
            {/if}
        {/each}
        <div class="input_field_vote_party">
            <p>Sonstige:</p>
            <p>{others >= 0 ? others.toFixed(2) : 0}</p>
        </div>
        {#if others < -0.00001}
	        <p>Achtung: Gesamtstimmen dürfen 100% nicht überschreiten!</p>
        {/if}
    </div>
</section>

<h2>Mandatsverteilung</h2>
{#if electionState.note}
    <p>Achtung: {electionState.note}</p>
{/if}
<section class="mandate_section">
    <div class="pie_container">
        <div class="element_card">
            <ChartCanvas type="doughnut" id="mandatesChart" data={plainMandateData} options={mandateChartOptions} name={electionState.name} />
        </div>

        <div class="table_wrapper mandate_info">
            <table>
                {#if isMobile}
                    <thead>
                        <tr>
                            <th>Partei</th>
                            <th>Mandate</th>
                            <th>Veränderung</th>
                        </tr>
                    </thead>
                    <tbody>
                        {#each electionState.mandateData.labels as party, idx}
                            {@const count = electionState.mandateData.datasets[0].data[idx]}
                            {@const diff = count - previousMandateData.datasets[0]?.data[idx]}
                            {@const display = diff > 0 ? `+${diff}` : diff === 0 ? '±0' : diff}

                            <tr>
                                <td>
                                    <div class="party-header">
                                        <span class="color-bar" style="background-color: {electionState.mandateData.datasets[0].backgroundColor[idx]}"></span>
                                        <span class="party-label">{party}</span>
                                    </div>
                                </td>
                                <td>{count}</td>
                                <td class={diff > 0 ? 'text-green' : diff < 0 ? 'text-red' : ''}>{display}</td>
                            </tr>
                        {/each}
                    </tbody>
                {:else}
                    <thead>
                        <tr>
                            <th class="sticky-col">Partei</th>
                            {#each electionState.mandateData.labels as party, idx}
                                <th>
                                    <div class="party-header">
                                        <span class="color-bar" style="background-color: {electionState.mandateData.datasets[0].backgroundColor[idx]}"></span>
                                        <span class="party-label">{party}</span>
                                    </div>
                                </th>
                            {/each}
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <th class="sticky-col">Mandate</th>
                            {#each electionState.mandateData.datasets[0].data as count}
                                <td>{count}</td>
                            {/each}
                        </tr>
                        <tr>
                            <th class="sticky-col">Veränderung</th>
                            {#each electionState.mandateData.datasets[0].data as count, i}
                                {@const diff = count - previousMandateData.datasets[0]?.data[i]}
                                {@const display = diff > 0 ? `+${diff}` : diff === 0 ? '±0' : diff}

                                <td class={diff > 0 ? 'text-green' : diff < 0 ? 'text-red' : ''}>
                                    {display}
                                </td>
                            {/each}
                        </tr>
                    </tbody>
                {/if}
            </table>
        </div>
    </div>

    <div class="stack_container element_card">
        <ChartCanvas type="bar" data={plainMajorityData} options={majorityChartOptions} name={electionState.name} />
        <p class="majorityText {selectedParties < majority ? 'red' : 'green'}">
            Mehrheit: {selectedParties}/{majority}
        </p>
        <p class="majorityText {selectedParties < twoThirdsMajority ? 'red' : 'green'}">
            Zweidrittelmehrheit: {selectedParties}/{twoThirdsMajority}
        </p>
    </div>
</section>

<section class="config_actions">
    <div>
        <button class="action-btn export-btn" onclick={copyShareLink}>
            Link teilen
        </button>
    </div>
</section>

<h2>Berechnungsschritte</h2>
<section class="calculation_logic_section">
    <div class="calculation_controls">
        {#if districtCalculations.length > 0}
            <div>
                <label for="calculation_district">Wahlkreis:</label>
                <select id="calculation_district" bind:value={selectedDistrict} class="district_select">
                    {#each districtCalculations as district}
                        <option value={district.name}>{district.name}</option>
                    {/each}
                </select>
            </div>
        {/if}

        {#if electionState.apportionmentMethod !== ApportionmentMethods.HARE_NIEMEYER}
            <div class="toggle-group">
                <button class:active={tableView === 'rounds'} onclick={() => tableView = 'rounds'}>
                    Runden-Ansicht
                </button>
                <button class:active={tableView === 'divisors'} onclick={() => tableView = 'divisors'}>
                    Divisor-Tabelle
                </button>
            </div>
        {/if}
    </div>

    <div class="table_wrapper">
        <table>
            <thead>
                <tr>
                    <th class="sticky-col">
                        {#if electionState.apportionmentMethod === ApportionmentMethods.HARE_NIEMEYER}
                            Phase
                        {:else}
                            {tableView === 'rounds' ? 'Mandat' : 'Divisor'}
                        {/if}
                    </th>
                    {#each eligibleIndices.filter(idx => calculationDatasets[idx]) as idx}
                        <th>
                            <div class="party-header">
                                <span class="color-bar" style="background-color: {calculationDatasets[idx].backgroundColor}"></span>
                                <span class="party-label">{ calculationDatasets[idx].label }</span>
                            </div>
                        </th>
                    {/each}
                </tr>
            </thead>
            <tbody>
                {#if tableView === 'rounds' || electionState.apportionmentMethod === ApportionmentMethods.HARE_NIEMEYER}
                    {#each calculationHistory as step}
                        <tr>
                            <td class="sticky-col">
                                <strong>
                                    {#if electionState.apportionmentMethod === ApportionmentMethods.HARE_NIEMEYER}
                                        {step.seat === 0 ? 'Quote' : `Rest ${step.seat}. Mandat`}
                                    {:else}
                                        {step.seat}. Mandat
                                    {/if}
                                </strong>
                            </td>
                            {#each step.quotients as q, i}
                                <td class:winner={step.winnerIdx === i}
                                    class:initial-row={electionState.apportionmentMethod === ApportionmentMethods.HARE_NIEMEYER && step.seat === 0}>
                                    { (q ?? 0).toLocaleString('de-AT', {
                                        minimumFractionDigits: 3,
                                        maximumFractionDigits: electionState.apportionmentMethod === ApportionmentMethods.HARE_NIEMEYER ? 5 : 3
                                    }) }
                                </td>
                            {/each}
                        </tr>
                    {/each}
                {:else}
                    {#each divisorGrid as row}
                        <tr>
                            <td class="sticky-col"><strong>/{row.divisor}</strong></td>
                            {#each row.values as val}
                                <td class:winner={val >= lowestWinningQuotient}>
                                    { val.toLocaleString('de-AT', { minimumFractionDigits: 3 }) }
                                </td>
                            {/each}
                        </tr>
                    {/each}
                {/if}
            </tbody>
        </table>
    </div>
</section>