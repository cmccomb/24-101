import {demoPath} from './demo-links.js?v=1.14.0';
import {methods} from './methods-data.js?v=1.14.0';
import {projectOneMethods} from './project-1/case.js?v=1.14.0';

export const courseMethods=[...projectOneMethods,...methods];

// The candidate order is stable; a term calendar resolves the Carnival swap.
export const candidateOrder=[null,'laser','scissors','airliner','printer','press','pump','refrigerator','espresso','washer','quadcopter','autoinjector','buggy','datacenter'];
export const projects=[
 {id:1,start:1,end:3,title:'Bounded design sprint',outcome:'A tested prototype, a measurable requirement and a short design rationale.'},
 {id:2,start:4,end:7,title:'Structured design project',outcome:'A justified concept, a prototype and evidence from a planned test.'},
 {id:3,start:8,end:14,title:'Integrated design project',outcome:'An integrated solution with stakeholder evidence, engineering analysis and documented iteration.'}
];
export const areas={manufacturing:'Manufacturing and materials',solids:'Statics and solids',mechanisms:'Mechanisms',thermo:'Thermodynamics',heat:'Heat transfer',fluids:'Fluids',dynamics:'Dynamics and vibration',sensing:'Sensing and actuation',controls:'Controls',modeling:'Numerical or experimental modeling',human:'Human-centered product design'};
export const calendar={term:'Spring 2027',carnival:'2027-04-15',source:'https://www.cmu.edu/hub/calendar/docs/2627-academic-calendar.pdf',carnivalSource:'https://www.cmu.edu/engage/events/spring-carnival',
 mondays:['2027-01-18','2027-01-25','2027-02-01','2027-02-08','2027-02-15','2027-02-22','2027-03-01','2027-03-15','2027-03-22','2027-03-29','2027-04-05','2027-04-12','2027-04-19','2027-04-26'],
 note:'Classes begin January 19. The January 18 MLK Day closure cancels the first systems session. Laser cutting is the Week 2 demo on January 25. The FDM 3D printer meets February 15 in Week 5, before the Project 2 fabrication lab. Spring break is March 8–12. Carnival is April 15–17.'};
export function resolveOrder(mondays,carnival){
 if(mondays.length!==14||new Set(mondays).size!==14||mondays.some((d,i)=>new Date(d+'T12:00:00Z').getUTCDay()!==1||(i>0&&d<=mondays[i-1])))throw Error('Provide 14 distinct systems session dates in order.');
 const day=new Date(carnival+'T12:00:00Z');if(!Number.isFinite(+day))throw Error('Invalid Carnival date.');
 const daysBack=(day.getUTCDay()+6)%7||7;day.setUTCDate(day.getUTCDate()-daysBack);
 const monday=day.toISOString().slice(0,10),slot=mondays.indexOf(monday),order=[...candidateOrder];
 if(slot<2)throw Error('The pre-Carnival session must be an instructional week after the Week 2 laser cutter.');
 const from=order.indexOf('buggy');[order[slot],order[from]]=[order[from],order[slot]];return order;
}
const sessions={
 laser:['Laser cutter',['manufacturing','heat','modeling','human'],'Cut a kerf-fit coupon; measure slot fit against the drawing.','Compare line energy and removal demand, then examine kerf, stock thickness, joints and material selection.','Treat fit as a measurable user requirement.'],
 printer:['FDM 3D printer',['manufacturing','heat','sensing','controls','modeling'],'Replay the same glider flight-recorder cradle printed flat and on end. Compare deposition heights, material use and nominal motion time.','Connect deposition rate to heater demand. Compare how orientation changes the layer direction at the recorder fit surfaces. Use the slicer to check supports and print time.','Choose an orientation for your glider’s recorder mount. Measure fit and installed mass, then verify balance before practice flights.'],
 scissors:['Scissors: leverage and fit',['solids','mechanisms','human','modeling'],'Cut the same material near the pivot and near the tip; compare hand effort, moment arms and handle fit.','Balance moments about the pivot, calculate mechanical advantage and compare working grip span with measurements from intended users.','Turn force and fit observations into an evidence-based prototype test.'],
 airliner:['Boeing 737 MAX family',['solids','fluids','dynamics','modeling','human'],'Move across the 737-7, -8, -9 and -10 at the same flight condition; compare lift demand and mean load per unit span.','Use the shared wingspan, engine family and operating platform to expose where physical loads require deliberate adaptation across a product family.','Treat the flight recorder as a common module and the gliders as variants whose interfaces must remain compatible under different loads.'],
 elevator:['Elevator',['solids','mechanisms','sensing','controls','human'],'Raise a model car and counterweight with different payloads.','Calculate rope tensions, axial stress and signed shaft power; consider braking, redundancy and accessible ride quality.','Separate stakeholder needs from technical specifications.'],
 press:['Hydraulic press',['manufacturing','solids','mechanisms','fluids','sensing'],'Push two connected syringe pistons of different diameters; compare force and travel.','Apply Pascal’s principle, pressure-area force, displaced volume and work conservation; consider frame stress, seals and relief valves.','Compare concepts using the same load case and constraints.'],
 pump:['Centrifugal pump and piping loop',['fluids','sensing','modeling'],'Measure flow and pressure in a transparent recirculating loop.','Intersect pump and system curves; compare static lift, pipe loss and input power with measurements.','Test the chosen concept against its measurable requirement.'],
 refrigerator:['Refrigerator / heat pump',['thermo','heat','controls','modeling','human'],'Measure cabinet and room temperatures and observe compressor cycling.','Calculate heat leak, COP, cooling capacity and duty; reverse the heat-pump viewpoint and consider insulation and service access.','Define stakeholders and system boundaries for the integrated project.'],
 espresso:['Espresso machine',['thermo','heat','fluids','sensing','human'],'Time a water-only boiler warm-up and compare a pressure reading with brew-face force.','Break down water and boiler heat capacity, heat-up time and hydraulic power; consider cleaning, ergonomics and thermal control.','Use an order-of-magnitude estimate to screen concepts.'],
 washer:['Washing machine suspension',['dynamics','solids','modeling','human'],'Sweep the speed of an eccentric-mass rig through resonance.','Calculate forced vibration, natural frequency and transmitted force; consider damping, isolation, balance and noise.','Allocate interfaces and performance budgets across subsystems.'],
 quadcopter:['Quadcopter',['dynamics','fluids','sensing','controls','modeling'],'Use the simulation or a restrained rig to compare roll feedback gains.','Calculate hover thrust and ideal induced power, then roll response; consider IMU feedback, mass placement and guards.','Plan repeatable tests and record a model-versus-test discrepancy.'],
 autoinjector:['Autoinjector',['mechanisms','fluids','solids','human','modeling'],'Use a spring-driven bench syringe with a generic liquid and a visible plunger.','Calculate spring force, pressure, viscous resistance and displacement; consider trigger force, indication and manufacturing tolerances.','Refine the design using cost, service and user evidence.'],
 buggy:['CMU Buggy',['dynamics','solids','fluids','modeling','human'],'Compare coast-down predictions with a small cart or recorded freeroll data.','Account for gravitational energy, rolling loss and aerodynamic drag; consider braking, visibility, driver fit and structure.','Evaluate materials, fabrication and sustainability before final build.'],
 datacenter:['Data-center cooling system',['thermo','heat','fluids','sensing','controls','modeling'],'Measure air temperatures across a heated box at several fan settings.','Calculate air heat balance and fan-power scaling; consider hot spots, recirculation, sensing and facility energy.','Explain an integrated tradeoff with measured evidence.']
};
export const weeks=resolveOrder(calendar.mondays,calendar.carnival).map((id,i)=>{
 const [title,coverage,demo,design,transfer]=id?sessions[id]:['No systems session',[]],method=courseMethods[i],monday=calendar.mondays[i],wed=new Date(monday+'T12:00:00Z');wed.setUTCDate(wed.getUTCDate()+2);
 return {week:i+1,id,title,coverage,demo,design,transfer,monday,meeting:id?monday:null,wednesday:wed.toISOString().slice(0,10),methodId:method.id,methodPath:demoPath('methods',method.id),method:method.title,methodChapter:method.chapter,deliverable:method.deliverable,project:projects.find(p=>i+1>=p.start&&i+1<=p.end).id};
});
export const weekFor=id=>weeks.find(w=>w.id===id);
export const dateLabel=date=>new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',timeZone:'UTC'}).format(new Date(date+'T12:00:00Z'));
