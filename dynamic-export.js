/* Dynamic exporter: candidate native serialization; runtime import must be verified. */
const DynamicExport = (() => {
const D=typeof module!=="undefined"?require("./dynamic-engine.js"):DynamicCastle;
const metadata={"mode":"Blocks","hardwareTarget":"brain","robotConfig":[],"slot":0,"platform":"PG","sdkVersion":"20240802.15.00.00","appVersion":"4.70.1","minVersion":"4.60.0","fileFormat":"2.0.0","targetBrainGen":"First","v5SoundsEnabled":false,"downloadLanguage":"python","aiVisionSettings":{"colors":[],"codes":[],"tags":true,"AIObjects":true,"AIObjectModel":[],"aiModelDropDownValue":null},"virtualSkillsYear":"2023","playground":"DynamicCastleCrasher","monitorList":{"complexVarList":[],"sensorList":[],"variableList":[]},"robotModel":"vr"};
function project(model){
 const m=D.validate(model),s=m.settings;let i=0;
 const id=()=>`dynamic_${++i}`;
 const esc=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
 const field=(n,v)=>`<field name="${n}">${esc(v)}</field>`;
 const value=(n,b)=>`<value name="${n}">${b}</value>`;
 const statement=(n,b)=>`<statement name="${n}">${b}</statement>`;
 const shadow=(n,t='math_number')=>`<shadow type="${t}" id="${id()}">${field('NUM',n)}</shadow>`;
 const block=(type,body='',next='',attrs='')=>`<block type="${type}" id="${id()}"${attrs}>${body}${next?`<next>${next}</next>`:''}</block>`;
 const stack=(specs,next='')=>specs.reduceRight((tail,[t,b])=>block(t,b,tail),next);
 const num=(name,n,type)=>value(name,shadow(n,type));
 const found=()=>block('pg_sensing_distance_found',field('DISTANCE','frontdistance'));
 const bumper=side=>block('pg_sensing_bumper',field('BUMPER',side+'bumper'));
 const logic=(op,a,b)=>block('pg_operator_and_or',field('CHECK',op)+value('OPERAND1',a)+value('OPERAND2',b));
 const distance=()=>block('pg_sensing_distance_distance',field('DISTANCE','frontdistance')+field('UNITS','mm'));
 function condition(c){switch(c){
 case 'red':return block('pg_sensing_optical_color',field('OPTICAL','downeye')+field('COLORS','red'));
 case 'bumper':return logic('or',bumper('left'),bumper('right'));
 case 'near':return logic('and',found(),block('pg_operator_comparison',field('COMPARISON','<=')+value('NUM1',shadow(0,'math_number_string')+distance())+num('NUM2',s.threshold,'math_number_string')));
 case 'found':return found();
 case 'none':return block('pg_operator_not',value('OPERAND',found()));
 default:throw Error('Unknown condition');}}
 const drive=(dir,n)=>['pg_drivetrain_drive_for',field('DIRECTION',dir)+field('UNITS','mm')+field('anddontwait_mutator','false')+num('AMOUNT',n)];
 const turn=n=>['pg_drivetrain_turn_for',field('TURNDIRECTION','right')+field('anddontwait_mutator','false')+num('AMOUNT',n)];
 const stop=['pg_control_stop_project',''];
 function action(a){switch(a){case 'advance':case 'push':return stack([drive('fwd',s.step)]);case 'retreat':return stack([drive('rev',s.reverse),turn(s.recover)]);case 'scan':return stack([turn(s.search)]);case 'stop':return stack([stop]);default:throw Error('Unknown action');}}
 const chain=m.rules.reduceRight((tail,r)=>block('pg_control_if_then_else',value('CONDITION',condition(r.condition))+statement('SUBSTACK',action(r.action))+statement('SUBSTACK2',tail)),action(m.fallback));
 const velocity=kind=>['pg_drivetrain_set_'+kind+'_velocity',field('UNITS','pct')+num('VELOCITY',s.speed)];
 const main=block('pg_events_when_started','',stack([velocity('drive'),velocity('turn'),['pg_control_repeat',num('TIMES',s.limit,'math_whole_number')+statement('SUBSTACK',chain)],['pg_drivetrain_stop_driving',''],stop]),' x="70" y="110"');
 return {...JSON.parse(JSON.stringify(metadata)),workspace:'<xml xmlns="https://developers.google.com/blockly/xml"><variables><variable id="dynamic_variable">myVariable</variable></variables>'+main+'</xml>'};
}
function python(model){const m=D.validate(model),s=m.settings,lines=['# Dynamic Castle Crasher — candidate program',' # Run in the VEXcode VR Python project environment; test in the simulator.'.trim(),'# Finite loop, not a castle-clearance detector.','','def main():',`    drivetrain.set_drive_velocity(${s.speed}, PERCENT)`,`    drivetrain.set_turn_velocity(${s.speed}, PERCENT)`,`    for iteration in range(${s.limit}):`];
 const conditions={red:'down_eye.detect(RED)',bumper:'left_bumper.pressed() or right_bumper.pressed()',near:`front_distance.found_object() and front_distance.get_distance(MM) <= ${s.threshold}`,found:'front_distance.found_object()',none:'not front_distance.found_object()'};
 const action=a=>({advance:[`drivetrain.drive_for(FORWARD, ${s.step}, MM)`],push:[`drivetrain.drive_for(FORWARD, ${s.step}, MM)`],retreat:[`drivetrain.drive_for(REVERSE, ${s.reverse}, MM)`,`drivetrain.turn_for(RIGHT, ${s.recover}, DEGREES)`],scan:[`drivetrain.turn_for(RIGHT, ${s.search}, DEGREES)`],stop:['stop_project()','return']}[a]);
 m.rules.forEach((r,i)=>{lines.push(`        ${i?'elif':'if'} ${conditions[r.condition]}:`);lines.push(...action(r.action).map(x=>'            '+x));});
 if(m.rules.length)lines.push('        else:');lines.push(...action(m.fallback).map(x=>(m.rules.length?'            ':'        ')+x));lines.push('    drivetrain.stop()','    stop_project()','','vr_thread(main)','');return lines.join('\n');}
return {project,python};})();
if(typeof module!=='undefined')module.exports=DynamicExport;
