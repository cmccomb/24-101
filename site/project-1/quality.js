import { needs, specifications, targetLabel } from './case.js?v=1.13.0';
import {
  adjustedWeights, benchmarks, defaultGoals, defaultRelationships, ratingScale,
  relationshipScale, roofPairs, roofScale, startingPriorities, targetShortfall,
  technicalPriorities,
} from './quality-model.js?v=1.13.0';

const format = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
const number = value => format.format(value);
const option = (value, selected, label = value) =>
  `<option value="${value}"${value === selected ? ' selected' : ''}>${label}</option>`;
const numberOptions = (values, selected) => values.map(value => option(value, selected)).join('');

function gapLabel(spec, estimate) {
  const shortfall = targetShortfall(spec, estimate);
  return shortfall > 0 ? `${number(shortfall)} ${spec.unit} short` : 'Meets target';
}

function roof() {
  return `
    <section class="quality-roof" aria-labelledby="roof-title">
      <div class="roof-instructions">
        <h3 id="roof-title">Technical correlation roof</h3>
        <p>Where might progress toward one target help or hurt another?</p>
      </div>
      <div class="roof-grid">
        ${roofPairs.map(({ metrics, rating }, index) => `
          <label class="roof-cell">
            <span>${metrics.join(' ↔ ')}</span>
            <select name="roof" data-pair="${index}" aria-label="${metrics.join(' and ')} technical correlation">
              ${roofScale.map(item => option(item.value, rating, `${item.symbol} · ${item.label}`)).join('')}
            </select>
          </label>`).join('')}
      </div>
      <p class="roof-key"><span><b>+</b> Synergy</span><span><b>0</b> No known link</span>
        <span><b>−</b> Tradeoff</span><span><b>++ / −−</b> Strong relationship</span></p>
    </section>`;
}

function matrix() {
  return `
    <table id="matrix" class="matrix quality-matrix" aria-label="Need-to-metric relationships, user ratings, and benchmarks">
      <colgroup><col class="need-column"><col class="importance-column"></colgroup>
      <colgroup span="3" class="metric-column"></colgroup>
      <colgroup span="4" class="rating-column"></colgroup>
      <thead>
        <tr>
          <th colspan="2" scope="colgroup">User needs</th>
          <th colspan="3" scope="colgroup">Engineering metrics</th>
          <th colspan="4" scope="colgroup">User ratings and goals (1–5)</th>
        </tr>
        <tr>
          <th scope="col">Need</th><th scope="col">Weight</th>
          ${specifications.map(spec => `
            <th scope="col">${spec.id} · ${spec.metric}<br>
              <small>${spec.maximum ? 'Lower' : 'Higher'} is better<br>Target ${targetLabel(spec)}</small>
            </th>`).join('')}
          ${benchmarks.map(benchmark => `<th scope="col">${benchmark.short}</th>`).join('')}
          <th scope="col">Goal</th>
        </tr>
      </thead>
      <tbody>
        ${needs.map((need, row) => `
          <tr>
            <th scope="row">${need.name}</th>
            <td><select name="weight" aria-label="Weight for ${need.name}">${numberOptions(ratingScale, need.weight)}</select></td>
            ${specifications.map((spec, column) => `
              <td class="relationship-cell">
                <select name="relationship" data-row="${row}" data-column="${column}" aria-label="${need.name} to ${spec.metric}">
                  ${numberOptions(relationshipScale, defaultRelationships[row][column])}
                </select>
              </td>`).join('')}
            ${benchmarks.map(benchmark => `<td>${benchmark.ratings[row]}</td>`).join('')}
            <td><select name="goal" aria-label="User rating goal for ${need.name}">${numberOptions(ratingScale, defaultGoals[row])}</select></td>
          </tr>`).join('')}
      </tbody>
      <tfoot>
        <tr class="priority-row">
          <th colspan="2" scope="row">Technical priority</th>
          ${specifications.map(spec => `<td id="score-${spec.id}"></td>`).join('')}
          <td colspan="4" rowspan="${benchmarks.length + 1}" class="benchmark-guide">
            <b>Technical benchmarks</b>
            <p>Estimates under the stated test conditions. Each cell shows the estimate and its shortfall, if any.</p>
          </td>
        </tr>
        ${benchmarks.map(benchmark => `
          <tr>
            <th colspan="2" scope="row">${benchmark.name}</th>
            ${specifications.map(spec => {
              const estimate = benchmark.estimates[spec.id];
              return `<td>${number(estimate)} ${spec.unit}
                <small class="${targetShortfall(spec, estimate) > 0 ? 'revise' : 'met'}">${gapLabel(spec, estimate)}</small></td>`;
            }).join('')}
          </tr>`).join('')}
      </tfoot>
    </table>`;
}

export function houseOfQuality(activity, conditions) {
  activity.innerHTML = `
    <form id="quality-form" class="quality-form">
      <div class="method-section-heading">
        <h2>Need–metric matrix</h2>
        <button class="text-button" id="quality-reset" type="button">Reset matrix</button>
      </div>
      <p>Decide which feature to change so the user can tear tape while holding a workpiece. Compare the three designs, then change a weight or relationship to see which metric takes priority.</p>
      <p class="muted">Relationship strength runs from 0 (none) to 1 (weak), 3 (moderate), and 9 (strong). A user rating of 5 means the design fully meets the need. Ratings and benchmarks are synthetic.</p>
      <div class="quality-house">
        ${roof()}
        <p class="quality-scroll muted">Scroll across the matrix to see all metrics and ratings.</p>
        <div class="table-frame" role="region" aria-label="House of Quality matrix" tabindex="0">
          ${matrix()}
        </div>
      </div>
      <div class="quality-analysis">
        <label for="improvement-ratios">
          <input type="checkbox" id="improvement-ratios">
          Weight by user-rating improvement ratios
        </label>
        <p id="priority" class="callout" role="status"></p>
        <p id="coverage-gap" class="revise" role="status" hidden></p>
        <details class="example">
          <summary>Priority calculations and starting scores</summary>
          <p>For each metric, multiply each need weight by its relationship strength and add the results. A metric’s share is its score divided by the total of all three scores.</p>
          <p>When the ratio option is on, first multiply each need weight by its goal divided by the current design’s user rating.</p>
          <ul id="priority-calculations"></ul>
        </details>
        <details class="example">
          <summary>Starting roof assumptions and test conditions</summary>
          <ul>${roofPairs.map(pair => `<li><b>${pair.metrics.join(' ↔ ')}</b> ${pair.reason}</li>`).join('')}</ul>
          ${conditions}
          <p><a href="https://ocw.mit.edu/courses/22-033-nuclear-systems-design-project-fall-2011/resources/lecture-4-quality-function-deployment-qfd-and-house-of-quality/">MIT OpenCourseWare House of Quality lecture</a></p>
        </details>
      </div>
    </form>
    <form id="build-form" class="activity-section record-form">
      <h2>Build decision before DXF export</h2>
      <div class="two-columns quality-build-controls">
        <div>
          <label for="build-metric">Metric your decision addresses</label>
          <select id="build-metric" required>
            <option value="">Choose a metric</option>
            ${specifications.map(spec => option(spec.id, '', `${spec.id} · ${spec.metric}`)).join('')}
          </select>
        </div>
        <div>
          <label for="build-concept">Design you are considering</label>
          <select id="build-concept">
            ${benchmarks.map(benchmark => option(benchmark.id, '', benchmark.name)).join('')}
          </select>
        </div>
      </div>
      <div id="build-evidence" class="quality-build-evidence" aria-live="polite" hidden></div>
      <label for="build-decision">What will you change or keep, and why?</label>
      <textarea id="build-decision" rows="2" maxlength="350" required></textarea>
      <button class="primary" type="submit">Confirm build decision</button>
      <p id="build-summary" class="callout" role="status" hidden></p>
    </form>`;

  const byId = id => activity.querySelector(`#${id}`);
  const form = byId('quality-form');
  const build = byId('build-form');
  const evidence = byId('build-evidence');
  const summary = byId('build-summary');
  const relationships = [...form.querySelectorAll('[name="relationship"]')];
  const roofControls = [...form.querySelectorAll('[name="roof"]')];
  let priorities;

  function showBuildEvidence() {
    const spec = priorities.find(metric => metric.id === byId('build-metric').value);
    const benchmark = benchmarks.find(design => design.id === byId('build-concept').value);
    evidence.hidden = !spec;
    summary.hidden = true;
    if (!spec) return;

    const estimate = benchmark.estimates[spec.id];
    const risks = roofControls.filter(control => Number(control.value) < 0)
      .flatMap(control => {
        const ids = roofPairs[control.dataset.pair].metrics;
        return ids.includes(spec.id) ? ids.filter(id => id !== spec.id) : [];
      });

    evidence.innerHTML = `
      <p><b>${benchmark.name}</b> ${benchmark.feature}</p>
      <p><b>${spec.id} · ${spec.metric}</b> ${number(estimate)} ${spec.unit} estimated against ${targetLabel(spec)}.
      ${targetShortfall(spec, estimate) > 0 ? `<span class="revise">${gapLabel(spec, estimate)}.</span>` : '<span class="met">Meets target in estimate.</span>'}</p>
      ${risks.length ? `<p><b>Roof tradeoff</b> Check ${risks.join(' and ')} too if you change ${spec.id}.</p>` : ''}`;
  }

  function update() {
    const weights = [...form.querySelectorAll('[name="weight"]')].map(select => Number(select.value));
    const goals = [...form.querySelectorAll('[name="goal"]')].map(select => Number(select.value));
    const matrixValues = weights.map(() => []);
    for (const select of relationships) {
      matrixValues[select.dataset.row][select.dataset.column] = Number(select.value);
      select.parentElement.dataset.strength = select.value;
    }
    for (const select of roofControls) {
      select.parentElement.dataset.correlation = Math.sign(Number(select.value));
    }

    const useRatios = byId('improvement-ratios').checked;
    const effective = useRatios ? adjustedWeights(weights, goals) : weights;
    priorities = technicalPriorities(effective, matrixValues);
    for (const metric of priorities) {
      const cell = byId(`score-${metric.id}`);
      cell.classList.toggle('leader', metric.leads);
      cell.innerHTML = `<strong>${number(metric.score)}</strong><small>${number(metric.share)}% of total</small>`;
    }
    const leaders = priorities.filter(metric => metric.leads).map(metric => `${metric.id} · ${metric.metric}`);
    byId('priority').textContent = leaders.length === 0 ? 'Set a relationship above zero to rank the metrics.'
      : leaders.length === 1 ? `Highest priority — ${leaders[0]}` : `Tied for highest priority — ${leaders.join(' and ')}`;
    const uncovered = needs.filter((_, row) => matrixValues[row].every(value => value === 0));
    const coverage = byId('coverage-gap');
    coverage.hidden = uncovered.length === 0;
    coverage.textContent = uncovered.length
      ? `Needs with no linked metric — ${uncovered.map(need => need.name).join(' · ')}.` : '';

    byId('priority-calculations').innerHTML = priorities.map((metric, column) => {
      const terms = weights.map((weight, row) => {
        const factor = useRatios ? `(${weight} × ${goals[row]}/${benchmarks[0].ratings[row]})` : weight;
        return `${factor} × ${matrixValues[row][column]}`;
      });
      return `<li><b>${metric.id}</b> ${terms.join(' + ')} → ${number(metric.score)} (starting score ${startingPriorities[column].score})</li>`;
    }).join('');
    showBuildEvidence();
  }

  form.addEventListener('change', update);
  byId('quality-reset').addEventListener('click', () => {
    form.reset();
    update();
  });
  build.addEventListener('change', showBuildEvidence);
  byId('build-decision').addEventListener('input', () => { summary.hidden = true; });
  build.addEventListener('submit', event => {
    event.preventDefault();
    const decision = byId('build-decision').value.trim();
    if (!decision) {
      byId('build-decision').focus();
      return;
    }
    const spec = priorities.find(metric => metric.id === byId('build-metric').value);
    const benchmark = benchmarks.find(design => design.id === byId('build-concept').value);
    summary.textContent = `Confirmed for ${benchmark.name}. ${spec.id} · ${spec.metric} (${targetLabel(spec)}). ${decision}`;
    summary.hidden = false;
  });
  update();
}
