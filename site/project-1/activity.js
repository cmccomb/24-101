import {
  defaultRelationships, interview, needs, passes, planTests,
  pullForce, relationshipScale, requirementComparisons, slideRequirement, specifications, targetLabel,
  technicalPriorities, testBudget, testOptions, workSurface,
} from './case.js?v=1.10.1';
import { checkNeed, checkRequirement } from './feedback.js?v=1.10.1';

const byId = id => document.getElementById(id);
const activity = byId('activity');
const reference = 'https://alistairmavin.com/ears/';

function requirementsList() {
  return `<dl class="specifications">${specifications.map(spec => `
    <div><dt>${spec.id} · ${spec.metric} <strong>${targetLabel(spec)}</strong></dt>
    <dd>${spec.condition}.</dd></div>`).join('')}</dl>`;
}

function showFeedback(id, checks) {
  byId(id).innerHTML = `<ul>${checks.map(([label, met, yes, revise]) =>
    `<li><strong>${label}</strong> <span class="${met ? 'met' : 'revise'}">${met ? yes : revise}</span></li>`
  ).join('')}</ul>`;
}

function interviewExercise() {
  const slide = specifications[0];
  activity.innerHTML = `
    <section class="interview">
      <h2>Interview excerpt</h2>
      <blockquote>${interview}</blockquote>
      <p class="muted">Synthetic interview and test targets for class practice.</p>
    </section>
    <form id="drafts" class="activity-section two-columns">
      <section>
        <h2><label for="need">Write one user need</label></h2>
        <p id="need-help">Describe what the classmate needs to do and what occupies their other hand.</p>
        <textarea id="need" rows="3" maxlength="350" spellcheck="true" required aria-describedby="need-help"></textarea>
        <div id="need-feedback" class="feedback" aria-live="polite"></div>
      </section>
      <section>
        <h2><label for="requirement">Write one testable requirement</label></h2>
        <p id="requirement-help">Set a maximum slide of <b>${slide.limit} ${slide.unit}</b> when the tape is pulled with a horizontal force of <b>${pullForce} N</b> on a <b>${workSurface}</b>.</p>
        <p class="pattern">When <var>trigger</var>, the <var>system</var> shall <var>response</var>.</p>
        <textarea id="requirement" rows="3" maxlength="500" spellcheck="true" required aria-describedby="requirement-help"></textarea>
        <div id="requirement-feedback" class="feedback" aria-live="polite"></div>
      </section>
      <div class="form-actions"><button class="primary" type="submit">Check both drafts</button></div>
    </form>
    <details class="example">
      <summary>Worked example and checker limits</summary>
      <p><b>User need</b> The user needs to tear tape with one hand while holding the workpiece steady.</p>
      <p><b>${slide.id} · ${slide.metric}</b> ${slideRequirement}</p>
      <p>The checker looks for common wording. If it misses a valid phrasing, use the example and ask a classmate whether they could run your test. <a href="${reference}">Alistair Mavin’s EARS patterns</a></p>
    </details>
    <section class="activity-section">
      <h2>Compare requirements</h2>
      <p>Compare each statement with <b>${slide.id}</b>. Would it create the same check, cover a wider operating condition, or measure a different outcome?</p>
      <p class="pattern">${slideRequirement}</p>
      <ol class="comparisons">${requirementComparisons.map(({ statement }, index) => `
        <li>
          <label for="compare-${index}">${statement}</label>
          <select id="compare-${index}" data-comparison="${index}">
            <option value="">Choose a relationship</option>
            <option value="duplicate">Duplicate</option>
            <option value="overlap">Overlapping conditions</option>
            <option value="distinct">Distinct requirement</option>
          </select>
          <p id="comparison-${index}" aria-live="polite"></p>
        </li>`).join('')}</ol>
      <p class="muted">The wider pull range is a comparison example. Weeks 2 and 3 continue with the original R1.</p>
    </section>`;

  byId('drafts').addEventListener('submit', event => {
    event.preventDefault();
    const need = checkNeed(byId('need').value);
    const requirement = checkRequirement(byId('requirement').value);
    showFeedback('need-feedback', [
      ['Task', need.task, 'Your draft names the tape task.', 'Name the tape task the user needs to perform.'],
      ['Context', need.constraint, 'Your draft mentions using one hand while holding the workpiece.', 'Describe the one-handed task and what the other hand is holding.'],
      ['Solution language', !need.feature, 'Check that the need leaves room for different designs.', 'Restate the user’s goal so several solutions could meet it.'],
    ]);
    showFeedback('requirement-feedback', [
      ['EARS syntax', requirement.syntax, 'Trigger, system, and response are in the expected order.', 'Use “When [trigger], the [system] shall [response].”'],
      ['Condition', requirement.condition, 'The trigger and surface match the practice case.', `Specify a horizontal ${pullForce} N tape pull and name the ${workSurface}.`],
      ['Metric', requirement.metric, 'Your response describes dispenser motion.', 'Name the dispenser’s slide distance or displacement.'],
      ['Threshold', requirement.threshold, `Your draft includes an inclusive maximum of ${slide.limit}.`, `Set the boundary to “no more than ${slide.limit}” or “≤ ${slide.limit}.”`],
      ['Units', requirement.units, 'The response uses millimeters.', 'Give slide distance in millimeters (mm).'],
    ]);
  });

  for (const select of activity.querySelectorAll('[data-comparison]')) {
    const index = select.dataset.comparison;
    const comparison = requirementComparisons[index];
    const feedback = byId(`comparison-${index}`);
    select.addEventListener('change', () => {
      feedback.textContent = select.value === '' ? '' : select.value === comparison.classification ?
        comparison.explanation : 'Compare the test conditions, the measured quantity, and the limit. Try again.';
    });
  }
}

function relationshipOptions(values, chosen) {
  return values.map(value => `<option${value === chosen ? ' selected' : ''}>${value}</option>`).join('');
}

function houseOfQuality() {
  activity.innerHTML = `
    <section>
      <h2>Need–metric matrix</h2>
      <p>The user wants to tear tape with one hand while holding a workpiece. Change one need weight and one relationship, then see whether the leading metric changes.</p>
      <p class="muted">Need weight ranges from 1 to 5. Relationships are 0 (none), 1 (weak), 3 (moderate), or 9 (strong). The starting judgments and targets are synthetic.</p>
      <div class="table-frame" role="region" aria-label="Editable House of Quality matrix" tabindex="0">
        <table id="matrix" class="matrix">
          <colgroup span="2"></colgroup><colgroup span="3"></colgroup>
          <thead>
            <tr><th colspan="2" scope="colgroup">User needs</th><th colspan="3" scope="colgroup">Engineering metrics</th></tr>
            <tr><th scope="col">Need</th><th scope="col">Weight</th>${specifications.map(spec =>
              `<th scope="col">${spec.id} · ${spec.metric}<br><small>${targetLabel(spec)}</small></th>`).join('')}</tr>
          </thead>
          <tbody>${needs.map((need, row) => `
            <tr>
              <th scope="row">${need.name}</th>
              <td><select name="weight" aria-label="Weight for ${need.name}">${relationshipOptions([1, 2, 3, 4, 5], need.weight)}</select></td>
              ${specifications.map((spec, column) => `
                <td><select name="relationship" data-row="${row}" data-column="${column}" aria-label="${need.name} to ${spec.metric}">${relationshipOptions(relationshipScale, defaultRelationships[row][column])}</select></td>`).join('')}
            </tr>`).join('')}</tbody>
          <tfoot><tr><th colspan="2" scope="row">Technical priority</th>${specifications.map(spec =>
            `<td id="score-${spec.id}"></td>`).join('')}</tr></tfoot>
        </table>
      </div>
      <p id="priority" class="callout" role="status"></p>
      <p class="muted">For each metric, add up weight × relationship across the three needs. The percentages show each metric’s share of the total.</p>
      <p><b>Technical tradeoff (roof)</b> Moving the cutter closer to the tape guide may make tearing faster and leave a shorter tape end to grasp. Check both R2 and R3 if you move it.</p>
      <details class="example"><summary>Specification conditions</summary>${requirementsList()}</details>
    </section>
    <form id="build-form" class="activity-section record-form">
      <h2>Build decision before DXF export</h2>
      <label for="build-metric">Metric your decision addresses</label>
      <select id="build-metric" required>
        <option value="">Choose a metric</option>
        ${specifications.map(spec => `<option value="${spec.id}">${spec.id} · ${spec.metric}</option>`).join('')}
      </select>
      <label for="build-decision">What will you change or keep, and why?</label>
      <textarea id="build-decision" rows="2" maxlength="350" required></textarea>
      <button class="primary" type="submit">Confirm build decision</button>
      <p id="build-summary" class="callout" role="status" hidden></p>
    </form>`;

  const matrix = byId('matrix');
  const summary = byId('build-summary');
  const form = byId('build-form');

  function updatePriorities() {
    const weights = Array.from(matrix.querySelectorAll('[name="weight"]'), select => Number(select.value));
    const relationships = weights.map(() => []);
    for (const select of matrix.querySelectorAll('[name="relationship"]')) {
      relationships[select.dataset.row][select.dataset.column] = Number(select.value);
    }
    const priorities = technicalPriorities(weights, relationships);
    for (const metric of priorities) {
      const cell = byId(`score-${metric.id}`);
      cell.classList.toggle('leader', metric.leads);
      cell.innerHTML = `<strong>${metric.score}</strong><br><small>${metric.share.toFixed(1)}%</small>`;
    }
    const leaders = priorities.filter(metric => metric.leads).map(metric => `${metric.id} · ${metric.metric}`);
    byId('priority').textContent = leaders.length === 0 ? 'Set a relationship above zero to rank the metrics.'
      : leaders.length === 1 ? `Highest priority — ${leaders[0]}` : `Tied for highest priority — ${leaders.join(' and ')}`;
    summary.hidden = true;
  }

  matrix.addEventListener('change', updatePriorities);
  form.addEventListener('input', () => { summary.hidden = true; });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const decision = byId('build-decision').value.trim();
    if (!decision) {
      byId('build-decision').focus();
      return;
    }
    const spec = specifications.find(item => item.id === byId('build-metric').value);
    summary.textContent = `Confirmed for ${spec.id} (${spec.metric}, ${targetLabel(spec)}). ${decision}`;
    summary.hidden = false;
  });
  updatePriorities();
}

function testCoverage() {
  activity.innerHTML = `
    <div class="two-columns">
      <fieldset class="test-choices">
        <legend>Choose tests for an ${testBudget}-minute session</legend>
        <p>Try a few combinations. Include the partner trial to observe whether the dispenser helps with the actual task.</p>
        ${testOptions.map(test => `
          <div class="test-choice">
            <input type="checkbox" id="test-${test.id}" value="${test.id}" aria-describedby="protocol-${test.id}">
            <div><label for="test-${test.id}"><strong>${test.name}</strong> · ${test.minutes} min</label>
            <p id="protocol-${test.id}">${test.protocol}</p></div>
          </div>`).join('')}
      </fieldset>
      <section>
        <h2>Planned coverage</h2>
        <p id="budget" class="callout" role="status"></p>
        <div id="coverage" aria-live="polite"></div>
        <p id="overlap" class="muted"></p>
        <details class="example"><summary>Specification conditions</summary>${requirementsList()}</details>
        <button class="primary" id="reveal" type="button">Reveal selected results</button>
      </section>
    </div>
    <section id="results" class="activity-section" aria-labelledby="results-title" hidden>
      <h2 id="results-title" tabindex="-1">Synthetic results for the selected tests</h2>
      <div id="test-results"></div>
      <form id="revision-form" class="record-form">
        <h3>Revision and retest</h3>
        <label for="revision-source">Result or observation supporting your change</label>
        <select id="revision-source" required></select>
        <label for="revision-change">One change you would make</label>
        <textarea id="revision-change" rows="2" maxlength="350" required></textarea>
        <label for="revision-test">How you would test whether it helped</label>
        <textarea id="revision-test" rows="2" maxlength="350" required></textarea>
        <button class="primary" type="submit">Record revision</button>
        <p id="revision-summary" class="callout" role="status" hidden></p>
      </form>
    </section>`;

  const choices = Array.from(activity.querySelectorAll('.test-choice input'));
  const revisionForm = byId('revision-form');
  const summary = byId('revision-summary');
  let plan;

  function updatePlan() {
    plan = planTests(choices.filter(input => input.checked).map(input => input.value));
    byId('results').hidden = true;
    summary.hidden = true;
    revisionForm.reset();
    const budget = byId('budget');
    budget.classList.toggle('revise', plan.remaining < 0);
    budget.textContent = `${plan.minutes} / ${testBudget} min selected · ${Math.abs(plan.remaining)} min ${plan.remaining < 0 ? 'over budget' : 'available'}`;
    const covered = plan.coverage.filter(spec => spec.tests.length > 0).length;
    byId('coverage').innerHTML = `<p>${covered} of ${specifications.length} specification targets covered</p>
      <ul class="coverage-list">${plan.coverage.map(spec => `
      <li><strong>${spec.id} · ${spec.metric} (${targetLabel(spec)})</strong>
      <span class="${spec.tests.length ? 'met' : 'revise'}">${spec.tests.length ?
        spec.tests.map(test => test.name).join(', ') : 'Uncovered'}</span></li>`).join('')}
      <li><strong>Partner task validation</strong><span class="${plan.validatesTask ? 'met' : 'revise'}">${plan.validatesTask ?
        'Partner task trial selected' : 'Uncovered'}</span></li></ul>`;
    const repeated = plan.coverage.filter(spec => spec.tests.length > 1).map(spec => spec.id);
    byId('overlap').textContent = repeated.length ?
      `${repeated.join(', ')} ${repeated.length === 1 ? 'has' : 'have'} more than one check. Each requirement counts once toward coverage.` : '';
    byId('reveal').disabled = plan.minutes === 0 || plan.remaining < 0;
  }

  byId('reveal').addEventListener('click', () => {
    const sources = [];
    byId('test-results').innerHTML = plan.selected.map(test => {
      const rows = specifications.filter(spec => Object.hasOwn(test.results, spec.id)).map(spec => {
        const result = test.results[spec.id];
        const pass = passes(spec, result);
        sources.push(`${test.name} · ${spec.id} · ${result} ${spec.unit}`);
        return `<li><strong>${spec.id} · ${spec.metric}</strong> ${result} ${spec.unit} against ${targetLabel(spec)}.
          <strong class="${pass ? 'met' : 'revise'}">${pass ? 'Pass' : 'Fail'}</strong></li>`;
      });
      if (test.observation) sources.push('Partner task trial · task observation');
      return `<section class="result"><h3>${test.name}</h3><ul>${rows.join('')}</ul>
        ${test.observation ? `<p><strong>Validation evidence</strong> ${test.observation}</p>` : ''}</section>`;
    }).join('');
    byId('revision-source').innerHTML = '<option value="">Choose evidence</option>' +
      sources.map(source => `<option>${source}</option>`).join('');
    byId('results').hidden = false;
    byId('reveal').disabled = true;
    byId('results-title').focus();
  });

  for (const choice of choices) choice.addEventListener('change', updatePlan);
  revisionForm.addEventListener('input', () => { summary.hidden = true; });
  revisionForm.addEventListener('submit', event => {
    event.preventDefault();
    const change = byId('revision-change').value.trim();
    const retest = byId('revision-test').value.trim();
    if (!change || !retest) {
      byId(change ? 'revision-test' : 'revision-change').focus();
      return;
    }
    summary.textContent = `Evidence — ${byId('revision-source').value}. Revision — ${change} Retest — ${retest}`;
    summary.hidden = false;
  });
  updatePlan();
}

const initialize = {
  'interview-requirement': interviewExercise,
  'house-of-quality': houseOfQuality,
  'test-coverage': testCoverage,
};

const methodSelect = byId('method-select');
const currentMethodPath = methodSelect.value;
methodSelect.addEventListener('change', () => {
  const nextMethodPath = methodSelect.value;
  methodSelect.value = currentMethodPath;
  location.assign(nextMethodPath);
});

initialize[activity.dataset.method]();
