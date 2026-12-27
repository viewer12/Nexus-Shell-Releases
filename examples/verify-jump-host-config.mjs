// Offline only: evaluates this script's own config, never a user's SSH files.
import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
const dir=mkdtempSync(join(tmpdir(),'nexus-jump-config-'));
try {
 const config=join(dir,'config');
 const hosts=`Host lab-jump
  HostName 192.0.2.10
  User gateway
  Port 2222
  IdentityFile /nonexistent/nexus-example-jump-key
  IdentitiesOnly yes

Host lab-target
  HostName 198.51.100.20
  User developer
  Port 2200
  IdentityFile /nonexistent/nexus-example-target-key
  IdentitiesOnly yes
  ProxyJump lab-jump

Host *
  IdentityAgent none
  ForwardAgent no
  CanonicalizeHostname no
  StrictHostKeyChecking yes
`;
 const save=text=>writeFileSync(config,text,{mode:0o600});
 const evaluate=(alias,...options)=>{
  const lines=execFileSync('ssh',['-G','-F',config,...options,alias],{encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim().split('\n');
  const result={identityfile:[]};
  for(const line of lines){
   const i=line.indexOf(' '),field=line.slice(0,i),value=line.slice(i+1);
   if(field==='identityfile') result.identityfile.push(value);
   else result[field]=value;
  }
  return result;
 };
 save(hosts);
 const jump=evaluate('lab-jump'),target=evaluate('lab-target');
 const checks=[];
 const check=(name,actual,expected)=>{assert.deepEqual(actual,expected,name);checks.push(name);};
 check('jump endpoint/account/port',[jump.hostname,jump.user,jump.port],['192.0.2.10','gateway','2222']);
 check('target endpoint/account/port',[target.hostname,target.user,target.port],['198.51.100.20','developer','2200']);
 check('target selects jump alias',target.proxyjump,'lab-jump');
 check('jump key selection',jump.identityfile,['/nonexistent/nexus-example-jump-key']);
 check('target key selection',target.identityfile,['/nonexistent/nexus-example-target-key']);
 check('explicit key selection',[jump.identitiesonly,target.identitiesonly],['yes','yes']);
 check('no agent forwarding',[jump.forwardagent,target.forwardagent],['no','no']);
 check('no external agent',[jump.identityagent,target.identityagent],['none','none']);
 check('host verification retained',[jump.stricthostkeychecking,target.stricthostkeychecking],['true','true']);
 // Same config, same destination address. Only the SSH destination argument changes.
 // Keep the fallback local username and default identity paths out of the report.
 const route=({hostname,port,proxyjump,identityfile})=>({
  hostname,port,proxyjump:proxyjump??'none',
  selectsTargetKey:identityfile.includes('/nonexistent/nexus-example-target-key')
 });
 const routes={alias:route(target),address:route(evaluate(target.hostname))};
 check('same final hostname',routes.address.hostname,routes.alias.hostname);
 check('literal does not match target alias',routes.address.proxyjump,'none');
 check('literal falls back to default port',routes.address.port,'22');
 check('only alias selects target key',[routes.alias.selectsTargetKey,routes.address.selectsTargetKey],[true,false]);
 routes.addressWithPort=route(evaluate(target.hostname,'-p',target.port));
 check('matching port alone does not restore route or key',routes.addressWithPort,
   {...routes.address,port:target.port});
 // Change only block order. Scalar defaults and extra identities behave differently.
 const extraKey='/nonexistent/nexus-example-default-key';
 const defaults=`Host *
  User fallback
  Port 22
  IdentityFile ${extraKey}

`;
 const compare=text=>{
  save(text);
  return ['lab-jump','lab-target'].map(alias=>{
   const {user,port,identityfile}=evaluate(alias);
   return {alias,user,port,identityfile};
  });
 };
 const first=compare(defaults+hosts),last=compare(hosts+defaults);
 for(const [i,base] of [jump,target].entries()){
  const alias=first[i].alias;
  check(alias+' defaults first',[first[i].user,first[i].port],['fallback','22']);
  check(alias+' defaults last',[last[i].user,last[i].port],[base.user,base.port]);
  check(alias+' extra identity in both orders',
    [first[i].identityfile,last[i].identityfile],
    [[extraKey,...base.identityfile],[...base.identityfile,extraKey]]);
 }
 console.log(JSON.stringify({date:new Date().toISOString(),scope:'Isolated ssh -G configuration evaluation; no server, credentials, network session or app GUI test',checks,passed:checks.length,routes,first,last},null,2));
}finally{rmSync(dir,{recursive:true,force:true});}
