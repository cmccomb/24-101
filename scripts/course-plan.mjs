import {readFileSync,writeFileSync} from 'node:fs';
import {weeks,projects,areas,calendar,candidateOrder} from '../site/course.js';
import {methods,textbook} from '../site/methods-data.js';

const projectSequence=projects.map(project=>`- **Project ${project.id}, weeks ${project.start}–${project.end}: ${project.title}.** ${project.outcome}`).join('\n');
const schedule=weeks.map(week=>`| ${week.week} | ${week.project} | [${week.title}](https://cmccomb.com/24-101/#${week.id}) · ${week.meeting||'Make-up TBD'}${week.meeting&&week.meeting!==week.monday?' (combined meeting)':''} | ${week.wednesday}: [${week.method}](https://cmccomb.com/24-101/methods/#${week.methodId}) · ${week.methodChapter}. ${week.deliverable} |`).join('\n');
const methodCases=methods.map((method,index)=>`### ${index+1}. ${method.title}

- **System case:** ${method.system}.
- **Textbook support:** ${method.chapter}.
- **Decision:** ${method.claim}
- **Evidence available:** ${method.evidence}
- **Question:** ${method.question}
- **Model boundary:** ${method.limit}
- **Project evidence:** ${method.deliverable}
- **Working example:** [Open the live method](https://cmccomb.com/24-101/methods/#${method.id}).
`).join('\n');
const mondayCases=weeks.map(week=>`### ${week.week}. ${week.title}

- **Demonstrate:** ${week.demo}
- **Calculate and design:** ${week.design}
- **Project connection:** ${week.transfer}
- **MechE coverage:** ${week.coverage.map(key=>areas[key]).join('; ')}.
`).join('\n');
const coverage=Object.entries(areas).map(([key,label])=>`| ${label} | ${weeks.filter(week=>week.coverage.includes(key)).map(week=>`${week.week}. ${week.title}`).join('; ')} |`).join('\n');
const candidates=candidateOrder.map((id,index)=>`${index+1}. ${weeks.find(week=>week.id===id).title}`).join('\n');

const plan=`# 24-101 course plan

14 instructional weeks. Projects run sequentially for 3, 4 and 7 weeks. Engineering science meetings introduce mechanical systems through demonstrations, calculations and design considerations. Wednesdays teach product design and development methods that directly support the active project. The adopted seventh edition of *Product Design and Development* supplies a content spine rather than a chapter-by-chapter syllabus. Specific project topics remain open.

[Interactive systems](https://cmccomb.com/24-101/) · [Interactive methods](https://cmccomb.com/24-101/methods/) · [Course plan and coverage](https://cmccomb.com/24-101/course/)

## Project sequence

${projectSequence}

## Spring 2027 schedule

${calendar.note}

Buggy is **Monday, April 12, 2027**, immediately before Carnival, April 15–17. This swaps candidate week 13 (Buggy) with candidate week 12 (autoinjector). For a different term, resolve the Carnival Monday again; do not carry these dates forward. The first two system assignments stay fixed.

| Week | Project | Monday system / session | Wednesday method / deliverable |
| --- | --- | --- | --- |
${schedule}

## Wednesday methods and working examples

The method lab uses fourteen system-specific case files. Each case names the evidence available, the decision to make and the model boundary before students change an input. The examples are original course material; they are not copied textbook exhibits, real user research, supplier quotes or life-cycle inventory data.

${methodCases}
## Monday demonstrations, calculations and design

${mondayCases}
## Coverage map

| CMU MechE core area | Teaching examples |
| --- | --- |
${coverage}

Coverage describes introductory calculations, demonstrations and design discussions. It does not imply that the simplified interactive models implement every real subsystem.

## Candidate order and alternatives

${candidates}

Week 8 uses the refrigerator model with the heat-pump alternative retained. Other prior systems, including the bicycle drivetrain and wheel, remain available under Further systems and through direct links. The printer demo includes two orientations of a glider flight-recorder cradle. Both fabrication demos accept supported job files.

## Sources and maintenance

- [${textbook.title}, ${textbook.edition}](${textbook.url}) by ${textbook.authors}; ISBN ${textbook.isbn}.
- [CMU academic calendar](${calendar.source})
- [CMU Spring Carnival](${calendar.carnivalSource})
- [CMU MechE curriculum](https://coursecatalog.web.cmu.edu/schools-colleges/collegeofengineering/departmentofmechanicalengineering/mechanical-engineering-bs/)
- Course structure and system decisions: Chris McComb, companion textbook-planning discussion and systems-course update, November 13, 2026. Method-lab direction: Chris McComb, November 21–22, 2026.

The canonical schedule, project blocks, coverage tags and weekly teaching notes live in [site/course.js](site/course.js). Method metadata and working calculations live in [site/methods-data.js](site/methods-data.js). This file is generated with \`node scripts/course-plan.mjs\`; \`npm test\` checks it for drift. The course-plan page and lesson context read the same data.
`;

const file=new URL('../COURSE.md',import.meta.url);
if(process.argv.includes('--check')){
 if(readFileSync(file,'utf8')!==plan)throw Error('COURSE.md is out of date: node scripts/course-plan.mjs');
 console.log('Course plan matches canonical schedule and coverage.');
}else writeFileSync(file,plan);
