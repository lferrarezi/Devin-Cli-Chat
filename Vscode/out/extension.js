"use strict";var c=require("vscode"),m=require("fs"),d=require("path"),E=require("os"),F=require("child_process"),kt=require("crypto"),ce="devinCliChat",we=["auto","sonnet","opus","codex"],Ge=["low","medium","high"],Ct=new Set(["config.json","permission-mode","prompt-file","settings-file","api-key","base-url","model","models","use","eg","env","devin_model","default","help","version","print","verbose","debug","workspace","cache","team-settings","model-configs"]),Ke="devinCliChat.chatHistory.v1",St=50,ve=1024*1024,xe=50,Mt=new Set(["node_modules",".git","dist","build","out",".venv","__pycache__",".next",".nuxt",".cache","target",".idea"]),v,O,I,q,ee=new Map,U={at:0,values:void 0},M={at:0,values:void 0,flag:void 0},Z={at:0,values:void 0},J={at:0,values:void 0},Q={at:0,values:void 0};function h(t){let e=new Date().toISOString();q&&q.appendLine(`[${e}] ${t}`)}function Te(){return 1e4}function Ue(){let t=u().get("cacheModelosMs");return Math.max(0,Number(t??18e5))}function L(){U={at:0,values:void 0},M={at:0,values:void 0,flag:void 0},Z={at:0,values:void 0},J={at:0,values:void 0},Q={at:0,values:void 0}}function Ae(t){return/^[a-zA-Z0-9][a-zA-Z0-9._-]{1,80}$/.test(String(t||"").trim())}function Ie(t){return/^[a-zA-Z][a-zA-Z0-9._-]{1,40}$/.test(String(t||"").trim())}function u(){return c.workspace.getConfiguration(ce)}var Ze=new Set(["caminhoDevin","argumentosPadrao","usarBypass","argumentoBypass","valorBypass","gitBashPath"]);function ie(){return String(c.env&&c.env.language||"en").toLowerCase().startsWith("pt")?"pt":"en"}var z={pt:{defaultPromptPrefix:"Responda em portugu\xEAs brasileiro. Seja objetivo, cite arquivos concretos e priorize impacto produtivo, seguran\xE7a, testes e rollback.",htmlLang:"pt-BR",product:"Devin-Cli",history:"Historico",clear:"Limpar",newChat:"Nova conversa",refreshModels:"Atualizar modelos",verifyCli:"Verificar Devin CLI",diagnostics:"Diagnostico",welcomeTitle:"Como posso ajudar neste workspace?",welcomeText:"Selecione modelo, agente, skills, tools e Bypass antes de enviar. As ultimas conversas ficam disponiveis para continuar.",recent:"Conversas recentes",reviewDiff:"Revisar diff",reviewDiffDesc:"Analisa alteracoes locais.",planTask:"Planejar tarefa",planTaskDesc:"Plano objetivo antes de codar.",explainContext:"Explicar contexto",explainContextDesc:"Usa arquivo aberto ou selecao.",planPrompt:"Planeje a implementacao da proxima tarefa em etapas pequenas, com riscos, testes e estrategia de rollback.",selectModel:"Selecione um modelo",beforeChat:"antes de iniciar a conversa.",placeholder:"Escreva sua mensagem...",attach:"Anexar",attachTitle:"Anexar contexto",model:"Modelo",agent:"Agente",bypass:"Bypass",bypassTitle:"Modo Bypass (--permission-mode dangerous)",cancel:"Cancelar execucao",send:"Enviar"},en:{defaultPromptPrefix:"Answer in English. Be concise, cite concrete files, and prioritize productive impact, security, tests, and rollback.",htmlLang:"en",product:"Devin-Cli",history:"History",clear:"Clear",newChat:"New chat",refreshModels:"Refresh models",verifyCli:"Verify Devin CLI",diagnostics:"Diagnostics",welcomeTitle:"How can I help in this workspace?",welcomeText:"Select model, agent, skills, tools, and Bypass before sending. Recent chats remain available to continue.",recent:"Recent chats",reviewDiff:"Review diff",reviewDiffDesc:"Analyzes local changes.",planTask:"Plan task",planTaskDesc:"Objective plan before coding.",explainContext:"Explain context",explainContextDesc:"Uses the open file or selection.",planPrompt:"Plan the next task implementation in small steps, with risks, tests, and rollback strategy.",selectModel:"Select a model",beforeChat:"before starting the chat.",placeholder:"Write your message...",attach:"Attach",attachTitle:"Attach context",model:"Model",agent:"Agent",bypass:"Bypass",bypassTitle:"Bypass mode (--permission-mode dangerous)",cancel:"Cancel execution",send:"Send"}};function Je(t){let e=ie();return z[e]&&z[e][t]||z.en[t]||t}function x(){return c.workspace.workspaceFolders&&c.workspace.workspaceFolders[0]?c.workspace.workspaceFolders[0].uri.fsPath:void 0}function j(){return c.workspace.workspaceFolders&&c.workspace.workspaceFolders[0]?c.workspace.workspaceFolders[0].name:"sem pasta aberta"}function Qe(t){if(!t)return t;let e=String(t);return e==="~"?E.homedir():e.startsWith("~/")||e.startsWith("~\\")?d.join(E.homedir(),e.slice(2)):e}function k(t){let e=Qe(t);return e&&(d.isAbsolute(e)?e:d.join(x()||E.homedir(),e))}function Le(t){try{return!!t&&m.existsSync(t)}catch{return!1}}function f(t){return String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Ye(){return kt.randomBytes(18).toString("base64")}function N(t,e){if(typeof t!="string")return;let a=e||2e4;return t.length>a?t.slice(0,a):t}function be(t){return typeof t=="boolean"?t:void 0}function Et(t){return typeof t=="string"&&/^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,159}$/.test(t)}function Xe(t){if(!t||typeof t!="object"||Array.isArray(t))return null;let e=N(t.type,40);if(new Set(["ready","cancelRun","verifyCli","getDiagnostics","requestSelection","attachMenu","attachFiles","pickWorkspaceFiles","manualModel","refreshModels","review","selection","insertSelection","newChat","getHistory","clearHistory","importAgentFile","importSkillFile","importToolFile"]).has(e))return{type:e};if(e==="clientError")return{type:e,text:N(t.text,2e3)||""};if(e==="send"){let n=N(t.text,2e5);if(n===void 0)return null;let o={type:e,text:n},s=N(t.displayText,2e5),i=be(t.echo),r=be(t.hasExplicitContext);return s!==void 0&&(o.displayText=s),i!==void 0&&(o.echo=i),r!==void 0&&(o.hasExplicitContext=r),o}if(e==="searchWorkspaceFiles")return{type:e,query:N(t.query||"",200)||""};if(e==="setBypass"){let n=be(t.value);return n===void 0?null:{type:e,value:n}}if(e==="setModel"||e==="setEffort"||e==="setAgent"||e==="toggleSkill"||e==="toggleTool"){let n=N(t.value,200);return n===void 0?null:{type:e,value:n}}if(e==="listWorkspace"||e==="attachFolder"||e==="attachWorkspacePath"){let n=N(t.path||"",2e3);return n===void 0?null:{type:e,path:n}}return(e==="loadSession"||e==="deleteSession"||e==="exportSession")&&Et(t.id)?{type:e,id:t.id}:null}function et(t){let e=String(t||"").trim();if(!e.startsWith("/"))return null;let n=(e.slice(1).split(/\s+/).shift()||"").toLowerCase(),s=e.slice(n.length+2).trim()||"o contexto atual",r={review:"Revise o git diff atual com foco em bugs, seguranca, testes, impacto produtivo e rollback.",tests:`Proponha e implemente testes para ${s}. Priorize cobertura de comportamento, regressao e caminhos de erro.`,plan:`Crie um plano tecnico objetivo para ${s}. Agrupe por impacto, risco e ordem de execucao.`,explain:`Explique ${s} com foco em arquitetura, fluxo de dados e pontos de manutencao.`,security:`Revise ${s} com foco em riscos de seguranca, entrada nao confiavel, execucao de comandos e exposicao de dados.`,docs:`Gere documentacao pratica para ${s}, incluindo objetivo, uso, limites e exemplos.`,"commit-msg":"Gere uma mensagem de commit convencional para as mudancas atuais, com escopo claro e resumo curto."}[n];return r?{command:n,text:r,displayText:e}:null}function K(t){return String(t??"").replace(/\r?\n/g," ").trim()}function tt(t){let e=t||{},a=[];a.push("# "+(K(e.title)||"Sessao Devin")),a.push(""),a.push("- Workspace: "+(K(e.workspace)||j())),a.push("- Modelo: "+(K(e.model)||"auto")),a.push("- Agente: "+(K(e.agent)||"auto")),a.push("- Modo: "+(K(e.mode)||"resposta-integrada")),e.createdAt&&a.push("- Criada em: "+new Date(e.createdAt).toISOString()),e.updatedAt&&a.push("- Atualizada em: "+new Date(e.updatedAt).toISOString()),a.push("");let n=Array.isArray(e.messages)?e.messages:[];for(let o of n){let s=String(o&&o.role||"message").toLowerCase();a.push("## "+s.charAt(0).toUpperCase()+s.slice(1)),o&&o.ts&&a.push("_"+new Date(o.ts).toISOString()+"_"),a.push(""),a.push(String(o&&o.text||"").trim()),a.push("")}return a.join(`
`).trim()+`
`}function Tt(t,e,a){return new Promise(n=>{F.execFile(t,e||[],{cwd:A(),windowsHide:!0,timeout:a&&a.timeout||5e3,maxBuffer:256*1024},(o,s,i)=>{n({ok:!o,error:o&&o.message?o.message:"",text:String(s||i||"").trim()})})})}async function At(){let t=x(),e=C(),a=await Tt(e,["--version"],{timeout:5e3}),n=[],o=[],s=[],i=[],r=[],l=[];try{n=R()}catch{}try{o=ne()}catch{}try{s=ue()}catch{}try{i=fe()}catch{}try{r=me()}catch{}try{l=B()}catch{}return{generatedAt:Date.now(),extensionVersion:I&&I.extension&&I.extension.packageJSON&&I.extension.packageJSON.version||"",vscodeVersion:c.version||"",platform:process.platform+" "+process.arch,workspace:j(),workspaceRoot:t||"",workspaceTrusted:c.workspace&&c.workspace.isTrusted!==!1,devinPath:e,devinOk:a.ok,devinVersion:a.ok?a.text:"",devinError:a.ok?"":a.error,model:T(),effort:D(),effortFlag:ze()||"",agent:te(),modelsCount:n.length,effortsCount:o.length,agentsCount:s.length,skillsCount:i.length,selectedSkillsCount:$().length,toolsCount:r.length,selectedToolsCount:H().length,bypass:at(),historyCount:Array.isArray(l)?l.length:0,fullPromptHistory:gt()}}function W(t){return`'${String(t).replace(/'/g,"'\\''")}'`}function nt(t){return String(t??"").replace(/\u0000/g,"")}function P(t){let e=String(t||"").trim().toLowerCase();return!e||e==="default"||e==="padrao"||e==="padr\xE3o"?"auto":Ae(e)?e:"auto"}function V(t){let e=String(t||"").trim().toLowerCase();return!e||e==="default"||e==="padrao"||e==="padr\xE3o"?"auto":Ie(e)?e:"auto"}function ot(t){return P(t)}function It(){return[...we]}function Lt(t){try{return Le(t)?JSON.parse(m.readFileSync(t,"utf8")):void 0}catch{return}}function Pt(){if(process.platform==="win32"){let t=process.env.APPDATA||d.join(E.homedir(),"AppData","Roaming");return d.join(t,"devin","config.json")}return d.join(E.homedir(),".config","devin","config.json")}function Pe(){let t=Lt(Pt());return t&&t.agent?ot(t.agent.model):void 0}function T(){let t=u().get("modeloAtual");return ot(t??(Pe()||"auto"))}function Be(){let t=u().get("modeloAtual");return P(t??(Pe()||"auto"))}function D(){return V(u().get("effortAtual")||"auto")}function te(){return String(u().get("agenteAtual")||"auto")}function ke(){return"resposta-integrada"}function $(){let t=u().get("skillsSelecionadas")||[];return Array.isArray(t)?t.map(String).filter(Boolean):[]}function H(){let t=u().get("toolsSelecionadas")||[];return Array.isArray(t)?t.map(String).filter(Boolean):[]}function _(t,e){let a=u(),n=a.inspect?a.inspect(t):void 0,o=n&&(n.workspaceValue!==void 0||n.workspaceFolderValue!==void 0);if(Ze.has(t)&&o&&c.workspace&&c.workspace.isTrusted===!1){let i=n.globalValue!==void 0?n.globalValue:n.defaultValue;return h(`Config sensivel ignorada em workspace nao confiavel: ${ce}.${t}`),i!==void 0?i:e}let s=a.get(t);return s!==void 0?s:e}function at(){return!!_("usarBypass",!1)}function C(){return String(_("caminhoDevin","devin")||"devin")}function A(){return x()||E.homedir()}function We(t){try{if(m.existsSync(t))return m.realpathSync.native?m.realpathSync.native(t):m.realpathSync(t)}catch{}return d.resolve(t)}function Bt(t,e){let a=d.relative(t,e);return a===""||!!a&&!a.startsWith("..")&&!d.isAbsolute(a)}function se(t){let e=x();if(!e)return null;let a=We(e),n=String(t||"").replace(/\\/g,d.sep).trim(),o=d.isAbsolute(n)?d.resolve(n):d.resolve(a,n),s=We(o);return Bt(a,s)?s:null}function st(){return[Qe(u().get("gitBashPath")),process.env.GIT_BASH_PATH,"C:\\Program Files\\Git\\bin\\bash.exe","C:\\Program Files\\Git\\usr\\bin\\bash.exe","C:\\Program Files (x86)\\Git\\bin\\bash.exe",d.join(E.homedir(),"AppData","Local","Programs","Git","bin","bash.exe")].filter(Boolean).find(Le)}function Dt(){return process.platform==="win32"&&u().get("usarGitBashNoWindows",!0)?st():process.env.SHELL||void 0}function de(){let t=[...(_("argumentosPadrao",[])||[]).map(String).filter(Boolean)],e=String(u().get("argumentoModelo")||"").trim(),a=Be();e&&a&&a!=="auto"&&t.push(e,a);let n=D(),o=ze();if(o&&n&&n!=="auto"&&t.push(o,n),_("usarBypass",!1)){let s=String(_("argumentoBypass","--permission-mode")||"--permission-mode").trim(),i=String(_("valorBypass","dangerous")||"dangerous").trim();s&&i&&t.push(s,i)}return t}function G(t){let e=u().get("prefixoPromptPadrao"),a=e==null||String(e).trim()===""?Je("defaultPromptPrefix"):String(e),n=Be()||T()||"auto",o=D(),s=te(),i=$(),r=H(),l=[`Workspace VS Code: ${j()}`,x()?`Diretorio raiz: ${x()}`:"Diretorio raiz: nao ha pasta aberta",`Modelo selecionado: ${n}`,o!=="auto"?`Effort selecionado: ${o}`:"",`Agente selecionado: ${s}`,i.length?`Skills disponiveis: ${i.join(", ")}`:"",r.length?`Tools disponiveis: ${r.join(", ")}`:""].filter(Boolean).join(`
`),p=s!=="auto"?`Use o perfil/subagente Devin chamado "${s}" quando aplicavel. Se a CLI nao aceitar selecao direta de agente nesta chamada, trate este agente como persona operacional e siga as instrucoes do respectivo AGENT.md.`:"",g=i.length?`Invoque a skill via tool 'skill' quando aplicavel: ${i.map(b=>`"${b}"`).join(", ")}. Siga as instrucoes do respectivo SKILL.md.`:"",y=r.length?`Use as tools selecionadas quando aplicavel: ${r.map(b=>`"${b}"`).join(", ")}. Siga as instrucoes do respectivo TOOL.md.`:"";return nt([a,l,p,g,y,t].filter(Boolean).join(`

`))}function $t(t){let e=W(C()),a=de().map(W).join(" ");return t?[e,a,"-p","--",W(G(t))].filter(Boolean).join(" "):[e,a].filter(Boolean).join(" ")}function Ft(t){return t?String(t).split(/\r?\n/).filter(e=>!/were not migrated because they already exist/i.test(e)).filter(e=>!/migration.*already exist/i.test(e)).join(`
`).trim():""}function it(t,e,a){let n=Ft(e),o=[t||"",n||"",a&&a.message?a.message:""].join(`
`);if(/No active model set in cog manager/i.test(o))return["Modelo Devin nao configurado para esta execucao.","","A extensao tentou enviar o alias selecionado, mas o Devin CLI informou que nao ha modelo ativo no cog manager.","","Acoes recomendadas:",`1. Execute no terminal: devin model set ${T()||"auto"}`,"2. Se houver conflito de migracao de config, mantenha apenas o valor desejado em agent.model no config.json do Devin.","3. No chat, reabra o seletor de modelo e escolha um dos aliases validos: auto, sonnet, opus, swe, gpt."].join(`
`);let s=[];return t&&t.trim()&&s.push(t.trim()),n&&s.push(`STDERR:
${n}`),a&&s.push(`Falha ao executar Devin CLI: ${a.message}`),s.join(`

`)||"Sem saida do Devin CLI."}function Nt(t){let e=Dt(),a=c.window.createTerminal({name:u().get("nomeTerminal")||"Devin Cli Chat",cwd:A(),shellPath:e,shellArgs:process.platform==="win32"&&e?["--login","-i"]:void 0});a.show(!0),a.sendText($t(t))}function oe(t){return t||"__default__"}function De(t,e){let a=oe(t);return ee.set(a,Object.assign({sessionId:a,cancelRequested:!1,startedAt:Date.now()},e||{})),ee.get(a)}function Y(t){return ee.get(oe(t))}function $e(t){ee.delete(oe(t))}function rt(){return Array.from(ee.keys())}function pe(t){let e=Y(t);if(!e)return!1;e.cancelRequested=!0;let a=e.process;if(!a||a.killed)return!1;try{return a.kill(),!0}catch(n){return h(`cancelIntegratedRun erro: ${n&&n.message?n.message:String(n)}`),!1}}function Fe(t,e){return new Promise(a=>{let n=oe(e&&e.sessionId),o=[...de(),"-p","--",G(t)];h(`runIntegrated: session=${n} ${C()} ${o.slice(0,-1).join(" ")} -- [prompt ${G(t).length} chars]`),h(`  cwd: ${A()}`);let s=!1;function i(r){s||(s=!0,$e(n),a(r))}try{let r=F.execFile(C(),o,{cwd:A(),timeout:Number(u().get("timeoutChatMs")||3e5),maxBuffer:16777216,windowsHide:!0},(l,p,g)=>{let y=Y(n);if(y&&y.cancelRequested){i("Execucao cancelada pelo usuario.");return}if(l&&h(`runIntegrated erro: code=${l.code} signal=${l.signal} killed=${l.killed} msg=${l.message}`),g&&g.trim()&&h(`runIntegrated stderr: ${g.slice(0,500)}`),p&&p.trim()&&h(`runIntegrated stdout: ${p.slice(0,200)}...`),l&&process.platform==="win32"){ye(t,l,{sessionId:n}).then(i);return}i(it(p,g,l))});De(n,{process:r,mode:"integrated"}),r.on("error",l=>{h(`runIntegrated child error: ${l.message}`);let p=Y(n);if(p&&p.cancelRequested){i("Execucao cancelada pelo usuario.");return}process.platform==="win32"?ye(t,l,{sessionId:n}).then(i):i(`Falha ao iniciar Devin CLI: ${l.message}

Valide o caminho em devinCliChat.caminhoDevin e execute "Devin Cli Chat: Verificar Devin CLI".`)})}catch(r){h(`runIntegrated catch: ${r.message}`);let l=Y(n);if(l&&l.cancelRequested){i("Execucao cancelada pelo usuario.");return}process.platform==="win32"?ye(t,r,{sessionId:n}).then(i):i(`Falha ao iniciar Devin CLI: ${r.message}

Valide o caminho em devinCliChat.caminhoDevin e execute "Devin Cli Chat: Verificar Devin CLI".`)}})}function ye(t,e,a){return new Promise(n=>{let o=oe(a&&a.sessionId),s=st();if(!s){n(`Falha ao executar Devin CLI: ${e.message}

Git Bash nao foi encontrado. Configure devinCliChat.gitBashPath ou ajuste devinCliChat.caminhoDevin.`);return}let i=de().map(W).join(" "),r=`${W(C())} ${i} -p -- ${W(G(t))}`,l=F.exec(r,{cwd:A(),shell:s,timeout:Number(u().get("timeoutChatMs")||3e5),maxBuffer:1024*1024*16},(p,g,y)=>{let b=Y(o);if($e(o),b&&b.cancelRequested){n("Execucao cancelada pelo usuario.");return}let S=it(g,y,p);n(S.replace("Falha ao executar Devin CLI:","Falha ao executar Devin CLI via Git Bash:"))});De(o,{process:l,mode:"bash"})})}async function w(t,e){let a=Ze.has(t)?c.ConfigurationTarget.Global:c.ConfigurationTarget.Workspace;await u().update(t,e,a),L(),Me(),v&&v.refreshMeta()}function zt(){let t=u().get("modelosDisponiveis")||[];return Array.isArray(t)?t.map(String).map(e=>e.trim()).filter(re):[]}function _t(){let t=u().get("arquivosCacheModelos")||[],e=Array.isArray(t)?t.map(k).filter(Boolean):[];if(process.platform==="win32"){let a=process.env.LOCALAPPDATA||d.join(E.homedir(),"AppData","Local");e.push(d.join(a,"Devin","CLI","team_settings.bin")),e.push(d.join(a,"Devin","CLI","model_configs.bin"))}else e.push(d.join(E.homedir(),".local","share","Devin","CLI","team_settings.bin")),e.push(d.join(E.homedir(),".local","share","Devin","CLI","model_configs.bin"));return Array.from(new Set(e))}function re(t){let e=String(t||"").trim().toLowerCase();return!Ae(e)||Ct.has(e)?!1:/^(auto|sonnet|opus|codex|swe)$/.test(e)?!0:/^(claude|gpt|o[0-9]|codex[-_.]|sonnet[-_.]|opus[-_.]|openai[-_.]|anthropic[-_.])/.test(e)}function Ne(t){let e=[],a=String(t||""),n=a.match(/"([^"]{2,80})"/g)||[];for(let s of n){let i=s.slice(1,-1).trim();re(i)&&e.push(i)}let o=a.match(/[a-zA-Z0-9][a-zA-Z0-9._-]{1,80}/g)||[];for(let s of o)re(s)&&e.push(s);return Array.from(new Set(e.map(P))).filter(Boolean)}function jt(){let t=u().get("effortsDisponiveis")||[];return Array.isArray(t)?t.map(String).map(e=>e.trim()).filter(Boolean):[]}function Ht(t){let e=String(t||"").trim().toLowerCase();return!Ie(e)||["effort","reasoning","level","value","default"].includes(e)?!1:Ge.includes(e)||/^(minimal|none|low|medium|high|xhigh|max|auto)$/.test(e)}function lt(t){let e=String(t||""),a=e.match(/--(?:reasoning[-_]?)?effort\b|--effort\b/i);if(!a)return{flag:"",values:[]};let n=a[0].toLowerCase().replace("_","-"),o=[],s=e.slice(Math.max(0,a.index-250),Math.min(e.length,a.index+700)),i=s.match(/(?:possible values?|values?|op(?:ç|c)(?:ões|oes)?|choices?)\s*[:=]\s*([^\]\)\n.]+)/i);if(i){let l=i[1].match(/[a-zA-Z][a-zA-Z0-9._-]{1,40}/g)||[];o.push(...l)}let r=s.match(/"([^"]{2,40})"|'([^']{2,40})'|`([^`]{2,40})`/g)||[];for(let l of r)o.push(l.slice(1,-1));return o.length||o.push(...Ge),{flag:n,values:Array.from(new Set(o.map(V).filter(l=>l&&l!=="auto"&&Ht(l))))}}function ct(){return new Promise(t=>{try{F.execFile(C(),["--help"],{cwd:A(),timeout:Number(u().get("timeoutDescobertaModelosMs")||2500),windowsHide:!0},(e,a,n)=>{let o=[a||"",n||""].join(`
`);if(e&&!o.trim()){t({flag:"",values:[]});return}t(lt(o))})}catch{t({flag:"",values:[]})}})}function ze(){let t=String(u().get("argumentoEffort")||"").trim();return t||M.flag||""}function ne(){let t=Ue(),e=Date.now();if(t>0&&M.values&&e-M.at<t)return M.values;let a=D(),n=jt().map(V).filter(l=>l&&l!=="auto"),o=(M.values||[]).filter(l=>l!=="auto"),i=!!ze()||n.length?["auto",a,...n,...o]:[],r=Array.from(new Set(i.map(V).filter(Boolean)));return M={...M,at:e,values:r},r}function Rt(){let t=Number(u().get("limiteBytesCacheModelos")||5242880),e=[];for(let a of _t())try{if(!Le(a))continue;let n=m.statSync(a);if(!n.isFile()||n.size>t)continue;let s=m.readFileSync(a).toString("utf8");e.push(...Ne(s))}catch{}return Array.from(new Set(e))}function le(){return new Promise(t=>{let e=String(u().get("comandoDescobertaModelos")||"").trim(),a=e?e.split(/\s+/):["--help"];try{F.execFile(C(),a,{cwd:A(),timeout:Number(u().get("timeoutDescobertaModelosMs")||2500),windowsHide:!0},(n,o,s)=>{let i=[o||"",s||""].join(`
`);if(n&&!i.trim()){t([]);return}try{let r=JSON.parse(i),l=Array.isArray(r)?r:r&&r.models||[];t(l.map(p=>typeof p=="string"?p:p&&(p.name||p.id)).filter(re).map(P));return}catch{}t(Ne(i))})}catch{t([])}})}function R(){let t=Ue(),e=Date.now();if(t>0&&U.values&&e-U.at<t)return U.values;let a=T(),n=[Pe(),...zt(),...Rt()].map(P).filter(Boolean).filter(i=>i!=="auto"),o=n.length?["auto",a,...n]:["auto",a,...It()],s=Array.from(new Set(o.map(P).filter(Boolean)));return U={at:e,values:s},s}function ue(){let t=Date.now();if(Z.values&&t-Z.at<Te())return Z.values;let e=[k(u().get("diretorioAgentesWorkspace")||".devin/agents"),k(u().get("diretorioAgentesGlobal")||"~/.config/devin/agents")],a=["auto"];for(let o of e)try{if(!o||!m.existsSync(o))continue;for(let s of m.readdirSync(o)){let i=d.join(o,s,"AGENT.md");m.existsSync(i)&&a.push(s)}}catch{}let n=Array.from(new Set(a));return Z={at:t,values:n},n}function me(){let t=Date.now();if(Q.values&&t-Q.at<Te())return Q.values;let e=[k(u().get("diretorioToolsWorkspace")||".devin/tools"),k(u().get("diretorioToolsGlobal")||"~/.config/devin/tools")],a=[];for(let o of e)try{if(!o||!m.existsSync(o))continue;for(let s of m.readdirSync(o)){let i=d.join(o,s,"TOOL.md");m.existsSync(i)&&a.push(s)}}catch{}let n=Array.from(new Set(a)).sort();return Q={at:t,values:n},n}function fe(){let t=Date.now();if(J.values&&t-J.at<Te())return J.values;let e=[k(u().get("diretorioSkillsWorkspace")||".devin/skills"),k(u().get("diretorioSkillsGlobal")||"~/.config/devin/skills"),k(".claude/skills"),k("~/.claude/skills")],a=[];for(let o of e)try{if(!o||!m.existsSync(o))continue;for(let s of m.readdirSync(o)){let i=d.join(o,s,"SKILL.md");m.existsSync(i)&&a.push(s)}}catch{}let n=Array.from(new Set(a)).sort();return J={at:t,values:n},n}function dt(t){return d.basename(String(t||""),d.extname(String(t||""))).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9._-]+/g,"-").replace(/^[._-]+|[._-]+$/g,"").replace(/-{2,}/g,"-")||"skill"}function Ot(){return k(u().get("diretorioSkillsWorkspace")||".devin/skills")}function qt(){return k(u().get("diretorioAgentesWorkspace")||".devin/agents")}function Wt(){return k(u().get("diretorioToolsWorkspace")||".devin/tools")}function Vt(t,e){let a=d.join(t,e),n=2;for(;m.existsSync(a);)a=d.join(t,`${e}-${n}`),n++;return a}function pt(t){return je(t,Ot(),"SKILL.md")}function ut(t){return je(t,qt(),"AGENT.md")}function _e(t){return je(t,Wt(),"TOOL.md")}function je(t,e,a){let n=String(t||"");if(!n||d.extname(n).toLowerCase()!==".md")throw new Error("Selecione um arquivo .md para importar.");if(!m.existsSync(n)||!m.statSync(n).isFile())throw new Error("Arquivo markdown nao encontrado: "+n);if(!e)throw new Error("Diretorio padrao nao resolvido.");let o=dt(n),s=Vt(e,o),i=d.basename(s);m.mkdirSync(s,{recursive:!0});let r=d.join(s,a);return m.copyFileSync(n,r),L(),{name:i,file:r,dir:s}}function Ce(){let t=c.window.activeTextEditor;if(!t)return"Nenhum editor ativo.";let e=t.document,a=t.selection&&!t.selection.isEmpty?e.getText(t.selection):e.getText();return[`Arquivo: ${e.uri.fsPath}`,"Conteudo:","```",a.slice(0,6e4),"```"].join(`
`)}function Ve(t){return t?Math.max(1,Math.ceil(String(t).length/4)):0}function Gt(t){if(!t||!t.selection||t.selection.isEmpty)return null;let e=t.document,a=t.selection,n=e.getText(a);if(!n||!n.trim())return null;let o=e.uri.fsPath,s=d.basename(o),i=a.start.line+1,r=a.end.line+1;return{id:"sel-"+Date.now().toString(36),file:o,base:s,language:e.languageId,startLine:i,endLine:r,text:n,preview:n.split(`
`).slice(0,2).join(" ").slice(0,80),label:`${s}:${i}-${r}`}}function mt(){try{if(u().get("usarContextoEditorAutomatico")===!1)return null;let e=String(u().get("modoContextoEditorAutomatico")||"selecao-ou-arquivo");if(e==="desativado")return null;let a=c.window.activeTextEditor;if(!a)return null;let n=a.document;if(!n||!n.uri||n.uri.scheme!=="file")return null;let o=n.uri.fsPath,s=d.basename(o),i=n.languageId||d.extname(o).slice(1)||"",r="```",l=a.selection,p=!!(l&&!l.isEmpty);if(e!=="somente-arquivo"&&p){let ge=n.getText(l);if(!ge||!ge.trim())return null;let bt=l.start.line+1,yt=l.end.line+1,qe=`${s}:${bt}-${yt}`,wt=["","",`[Contexto automatico do editor: ${qe}]`,r+i,ge,r].join(`
`);return{label:qe,promptBlock:wt}}if(e==="somente-selecao")return null;let g=n.getText();if(!g||!g.trim())return null;let y=Number(u().get("limiteBytesContextoEditorAutomatico")),b=Number.isFinite(y)&&y>0?y:2e5,S=Buffer.from(g,"utf8"),ae=S.length>b,xt=ae?S.subarray(0,b).toString("utf8"):g,Re=ae?`${s} (truncado)`:s,Oe=["","",`[Contexto automatico do editor: ${Re}]`,r+i,xt,r];return ae&&Oe.push(`[NOTA: arquivo truncado em ${b} bytes para limitar o tamanho do contexto automatico.]`),{label:Re,promptBlock:Oe.join(`
`)}}catch{return null}}function Se(){try{return F.execFileSync("git",["diff","--no-ext-diff"],{cwd:A(),encoding:"utf8",maxBuffer:1024*1024*8,windowsHide:!0})}catch(t){return`Nao foi possivel obter git diff: ${t.message}`}}function Me(){O||(O=c.window.createStatusBarItem(c.StatusBarAlignment.Right,90),O.command="devinCliChat.abrirPainel",O.show());let t=D();O.text=`Devin: ${T()}${t!=="auto"?" / "+t:""} / ${te()}`,O.tooltip=`Workspace: ${j()} | Modo: ${ke()} | Effort: ${t} | Skills: ${$().length}`}async function He(){let t=await c.window.showInputBox({title:"Modelo Devin",prompt:"Informe um modelo aceito pelo seu Devin CLI, por exemplo claude-sonnet-4, claude-opus-4.6, opus ou codex.",value:T()==="auto"?"":T()});if(!t||!t.trim())return;let e=P(t);e!==String(t).trim().toLowerCase()&&c.window.showInformationMessage(`Modelo "${t.trim()}" foi normalizado para "${e}".`),await w("modeloAtual",e)}async function Kt(){L();let t=await le();if(t.length){let a=Array.from(new Set([...u().get("modelosDisponiveis")||[],...t]));await u().update("modelosDisponiveis",a,c.ConfigurationTarget.Workspace),L()}let e=await c.window.showQuickPick([...R(),"+ Informar modelo manual"],{placeHolder:"Selecione o modelo Devin"});if(e){if(e.startsWith("+"))return He();await w("modeloAtual",e)}}async function Ut(){L();let t=await ct();if(t&&t.flag&&(M={at:Date.now(),values:["auto",...t.values],flag:t.flag},t.values&&t.values.length)){let n=Array.from(new Set([...u().get("effortsDisponiveis")||[],...t.values]));await u().update("effortsDisponiveis",n,c.ConfigurationTarget.Workspace)}let e=ne();if(!e.length){c.window.showInformationMessage("Este Devin CLI nao exp\xF5e selecao de Effort na ajuda local.");return}let a=await c.window.showQuickPick(e,{placeHolder:"Selecione o Effort do Devin"});a&&await w("effortAtual",a)}async function Zt(){let t=fe(),e="+ Importar arquivo .md como skill",a=new Set($()),n=[{label:e,description:"Copia para o diretorio padrao de skills"},...t.map(i=>({label:i,picked:a.has(i)}))],o=await c.window.showQuickPick(n,{canPickMany:!0,placeHolder:t.length?"Selecione skills disponiveis para o Devin":"Importe um .md ou selecione skills disponiveis"});if(!o)return;let s=o.filter(i=>i.label!==e).map(i=>i.label);if(o.some(i=>i.label===e)){let i=await ft({selectImported:!1});i&&s.push(i.name)}await w("skillsSelecionadas",Array.from(new Set(s)))}async function Jt(){let t=me(),e="+ Importar arquivo .md como tool",a=new Set(H()),n=[{label:e,description:"Copia para o diretorio padrao de tools"},...t.map(i=>({label:i,picked:a.has(i)}))],o=await c.window.showQuickPick(n,{canPickMany:!0,placeHolder:t.length?"Selecione tools disponiveis para o Devin":"Importe um .md ou selecione tools disponiveis"});if(!o)return;let s=o.filter(i=>i.label!==e).map(i=>i.label);if(o.some(i=>i.label===e)){let i=await he({kind:"tool",importer:_e,configKey:"toolsSelecionadas",selectImported:!1});i&&s.push(i.name)}await w("toolsSelecionadas",Array.from(new Set(s)))}async function ft(t){return he({kind:"skill",importer:pt,configKey:"skillsSelecionadas",selectImported:!t||t.selectImported!==!1})}async function ht(t){return await he({kind:"agente",importer:ut,configKey:"agenteAtual",singleValue:!0,selectImported:!t||t.selectImported!==!1})}async function Qt(t){return he({kind:"tool",importer:_e,configKey:"toolsSelecionadas",selectImported:!t||t.selectImported!==!1})}async function he(t){let e=await c.window.showOpenDialog({canSelectFiles:!0,canSelectFolders:!1,canSelectMany:!1,filters:{Markdown:["md"]},title:"Importar arquivo Markdown como "+t.kind+" Devin"});if(!e||!e.length)return null;try{let a=t.importer(e[0].fsPath);if(t.selectImported!==!1)if(t.singleValue)await w(t.configKey,a.name);else{let n=new Set(t.configKey==="toolsSelecionadas"?H():$());n.add(a.name),await w(t.configKey,Array.from(n))}return v&&v.refreshMeta(),c.window.showInformationMessage(`${t.kind} "${a.name}" importado para ${a.file}.`),a}catch(a){return c.window.showErrorMessage("Falha ao importar "+t.kind+": "+(a&&a.message?a.message:String(a))),null}}function B(){try{return I&&I.globalState.get(Ke)||[]}catch{return[]}}async function X(t){try{I&&await I.globalState.update(Ke,vt(t).slice(0,St))}catch{}}function gt(){return!!u().get("armazenarPromptCompletoHistorico",!1)}function vt(t){return gt()?Array.isArray(t)?t:[]:(Array.isArray(t)?t:[]).map(e=>({...e,messages:(Array.isArray(e&&e.messages)?e.messages:[]).map(a=>{let n={...a};return n.fullText&&n.fullText!==n.text&&(n.fullText="[redigido: prompt completo nao persistido]"),n})}))}var Ee=class{constructor(e){this.context=e,this.view=void 0,this.busy=!1,this.session=this.newSession()}newSession(){return{id:"sess-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,6),title:"Nova conversa",createdAt:Date.now(),updatedAt:Date.now(),workspace:j(),model:T(),effort:D(),agent:te(),mode:ke(),skills:$(),tools:H(),messages:[]}}async persistSession(){if(!this.session||!this.session.messages.length)return;let e=B(),a=e.findIndex(n=>n.id===this.session.id);if(this.session.updatedAt=Date.now(),!this.session.title||this.session.title==="Nova conversa"){let n=this.session.messages.find(o=>o.role==="user");n&&(this.session.title=String(n.text).slice(0,60).replace(/\s+/g," ").trim())}a>=0?e[a]=this.session:e.unshift(this.session),e.sort((n,o)=>(o.updatedAt||0)-(n.updatedAt||0)),await X(e)}resolveWebviewView(e){this.view=e,e.webview.options={enableScripts:!0,localResourceRoots:[this.context.extensionUri]},e.webview.html=this.html(e.webview),h("WebView resolvida e HTML injetado."),e.webview.onDidReceiveMessage(async a=>{try{let n=Xe(a);if(!n){h("Mensagem webview rejeitada por validacao.");return}let o=n.type;if(h(`Mensagem recebida do webview: type=${o}`),o==="ready"){this.refreshMeta(),this.replaySession(),this.pushCurrentSelection();return}if(o==="clientError"){h(`ERRO no cliente webview: ${n.text||"sem detalhes"}`),this.post({type:"message",role:"assistant",text:"Falha no painel: "+(n.text||"erro sem detalhes")});return}if(o==="cancelRun"){let s=pe(this.session&&this.session.id);this.post({type:"action",ok:s,text:s?"Cancelamento solicitado.":"Nenhuma execucao integrada ativa para cancelar."});return}if(o==="getDiagnostics"){await this.showDiagnostics();return}if(o==="verifyCli"){this.verifyCli();return}if(o==="requestSelection"){this.pushCurrentSelection(!0);return}if(o==="attachMenu"){await this.chooseAttachSource();return}if(o==="attachFiles"){await this.attachFiles();return}if(o==="pickWorkspaceFiles"){await this.pickWorkspaceFiles();return}if(o==="listWorkspace"){this.listWorkspaceDir(n.path||"");return}if(o==="attachFolder"){await this.attachFolder(n.path||"");return}if(o==="attachWorkspacePath"){await this.attachWorkspacePath(n.path||"");return}if(o==="searchWorkspaceFiles"){await this.searchWorkspaceFiles(n.query||"");return}if(o==="send"){await this.send(n.text||"",{echoUser:n.echo!==!1,displayText:n.displayText||n.text||"",hasExplicitContext:!!n.hasExplicitContext});return}if(o==="setModel"){await w("modeloAtual",P(n.value||"auto"));return}if(o==="setEffort"){await w("effortAtual",V(n.value||"auto"));return}if(o==="setBypass"){await w("usarBypass",!!n.value);return}if(o==="setAgent"){await w("agenteAtual",n.value||"auto");return}if(o==="importAgentFile"){let s=await ht();s&&this.post({type:"action",ok:!0,text:"Agente importado: "+s.name});return}if(o==="importSkillFile"){let s=await ft();s&&this.post({type:"action",ok:!0,text:"Skill importada: "+s.name});return}if(o==="importToolFile"){let s=await Qt();s&&this.post({type:"action",ok:!0,text:"Tool importada: "+s.name});return}if(o==="toggleSkill"){let s=new Set($());n.value&&s.has(n.value)?s.delete(n.value):n.value&&s.add(n.value),await w("skillsSelecionadas",Array.from(s));return}if(o==="toggleTool"){let s=new Set(H());n.value&&s.has(n.value)?s.delete(n.value):n.value&&s.add(n.value),await w("toolsSelecionadas",Array.from(s));return}if(o==="manualModel"){await He();return}if(o==="refreshModels"){this.refreshMeta();let s=await le();if(s.length){let i=Array.from(new Set([...u().get("modelosDisponiveis")||[],...s]));await u().update("modelosDisponiveis",i,c.ConfigurationTarget.Workspace)}this.refreshMeta(),this.post({type:"action",ok:!0,text:"Modelos atualizados ("+R().length+" disponiveis)."});return}if(o==="review"){await this.send("Revise o git diff atual com foco em bugs, seguranca, testes, impacto produtivo e rollback.\n\n```diff\n"+Se()+"\n```",{echoUser:!0});return}if(o==="selection"){await this.send(`Analise o contexto do editor atual.

`+Ce(),{echoUser:!0});return}if(o==="insertSelection"){this.post({type:"insertPrompt",text:`Analise o contexto do editor atual.

`+Ce()});return}if(o==="newChat"){await this.persistSession(),this.session=this.newSession(),this.post({type:"clearThread"}),this.refreshMeta();return}if(o==="getHistory"){await this.openHistory();return}if(o==="exportSession"){await this.exportSession(n.id);return}if(o==="loadSession"){await this.persistSession();let i=B().find(r=>r.id===n.id);i&&(this.session=JSON.parse(JSON.stringify(i)),this.post({type:"clearThread"}),this.replaySession(),this.refreshMeta(),this.post({type:"action",ok:!0,text:"Sessao carregada: "+(i.title||i.id)}));return}if(o==="deleteSession"){let s=B().filter(i=>i.id!==n.id);await X(s),this.session&&this.session.id===n.id&&(this.session=this.newSession(),this.post({type:"clearThread"})),this.post({type:"history",sessions:s}),this.refreshMeta();return}if(o==="clearHistory"){await X([]),this.session=this.newSession(),this.post({type:"clearThread"}),this.post({type:"history",sessions:[]}),this.refreshMeta();return}this.post({type:"action",ok:!1,text:`Acao desconhecida: ${o}`})}catch(n){this.busy=!1,this.post({type:"busy",value:!1}),h(`ERRO no handler do webview: ${n&&n.message?n.message:String(n)}`),n&&n.stack&&h(n.stack),this.post({type:"message",role:"assistant",text:"Falha ao executar acao do painel: "+(n&&n.message?n.message:String(n))})}}),setTimeout(()=>this.refreshMeta(),50)}post(e){try{this.view&&this.view.webview.postMessage(e)}catch{}}async openHistory(){await this.persistSession();let e=B().filter(a=>a&&a.messages&&a.messages.length);this.post({type:"openHistory",sessions:e}),this.refreshMeta()}async exportSession(e){await this.persistSession();let a=B(),o=(e?a.find(i=>i.id===e):null)||this.session;if(!o||!o.messages||!o.messages.length){let i="Nao ha conversa com mensagens para exportar.";this.post({type:"action",ok:!1,text:i}),c.window.showInformationMessage(i);return}await c.env.clipboard.writeText(tt(o));let s="Conversa exportada em Markdown para a area de transferencia.";this.post({type:"action",ok:!0,text:s}),c.window.showInformationMessage(s)}async showDiagnostics(){let e=await At();this.post({type:"diagnostics",diagnostics:e}),this.post({type:"action",ok:!0,text:"Diagnostico atualizado."})}verifyCli(){q.show(!0),h(`Verificando Devin CLI pelo painel: ${C()}`),F.execFile(C(),["--version"],{cwd:A(),windowsHide:!0},(e,a,n)=>{if(e){let i=`Falha ao verificar Devin CLI: ${e.message}`;h(i),this.post({type:"message",role:"assistant",text:i}),this.post({type:"action",ok:!1,text:i});return}let s=`Devin CLI encontrado: ${(a||n||"ok").trim()}`;h(s),this.post({type:"message",role:"assistant",text:s}),this.post({type:"action",ok:!0,text:s})})}pushCurrentSelection(e){let a=c.window.activeTextEditor,n=Gt(a);n&&this.post({type:"selectionAvailable",selection:n})}attachmentId(e){return e+"-"+Date.now().toString(36)+Math.random().toString(36).slice(2,7)}readFileItem(e,a){let n=m.statSync(e);if(n.size>ve)return{skipped:!0,reason:`Arquivo muito grande: ${d.basename(e)} (${n.size} bytes).`};let o=m.readFileSync(e,"utf8"),s=d.extname(e).slice(1);return{id:this.attachmentId("file"),file:e,base:d.basename(e),label:a||d.basename(e),type:"file",text:o,language:s,lines:o.split(`
`).length}}readFolderItem(e,a){let n=x(),o=a||d.basename(e)||"workspace",s=[],i=[e];for(;i.length&&s.length<xe;){let r=i.pop(),l;try{l=m.readdirSync(r,{withFileTypes:!0})}catch{continue}for(let p of l){let g=d.join(r,p.name);if(p.isDirectory())!Mt.has(p.name)&&!p.name.startsWith(".")&&i.push(g);else if(p.isFile())try{if(m.statSync(g).size>ve)continue;let b=m.readFileSync(g,"utf8"),S=n&&g.startsWith(n)?d.relative(n,g):d.join(o,d.relative(e,g));if(s.push({file:g,rel:S.replace(/\\/g,"/"),base:d.basename(g),text:b,language:d.extname(g).slice(1),lines:b.split(`
`).length}),s.length>=xe)break}catch{}}}return{id:this.attachmentId("folder"),file:e,base:o,label:`${o} (${s.length})`,type:"folder",files:s,count:s.length,truncated:s.length>=xe}}async chooseAttachSource(){let e=await c.window.showQuickPick([{label:"$(folder) Pastas",description:"Anexar pasta recursivamente como chip unico",value:"folders"},{label:"$(file) Arquivos abertos",description:"Anexar arquivos atualmente abertos no editor",value:"openFiles"}],{placeHolder:"Anexar contexto ao Devin"});if(!e)return;if(e.value==="folders"){let r=await c.window.showOpenDialog({canSelectMany:!0,canSelectFiles:!1,canSelectFolders:!0,defaultUri:x()?c.Uri.file(x()):void 0,openLabel:"Anexar pasta"});if(!r||!r.length)return;let l=[];for(let p of r)try{let g=this.readFolderItem(p.fsPath,d.basename(p.fsPath));g.files&&g.files.length&&l.push(g)}catch(g){this.post({type:"action",ok:!1,text:`Falha ao anexar pasta ${p.fsPath}: ${g.message}`})}l.length&&this.post({type:"attachItems",items:l}),this.post({type:"action",ok:!0,text:`Anexadas ${l.length} pasta(s).`});return}let a=c.workspace.textDocuments.filter(r=>r.uri&&r.uri.scheme==="file"&&!r.isUntitled);if(!a.length){this.post({type:"action",ok:!1,text:"Nenhum arquivo aberto para anexar."});return}let n=x()||"",o=a.map(r=>({label:"$(file) "+d.basename(r.uri.fsPath),description:n?d.dirname(d.relative(n,r.uri.fsPath)):d.dirname(r.uri.fsPath),detail:r.uri.fsPath,doc:r})),s=await c.window.showQuickPick(o,{canPickMany:!0,placeHolder:"Selecione arquivos abertos para anexar"});if(!s||!s.length)return;let i=[];for(let r of s){let l=r.doc,p=l.getText();if(Buffer.byteLength(p,"utf8")>ve){this.post({type:"action",ok:!1,text:`Arquivo muito grande: ${d.basename(l.uri.fsPath)}.`});continue}i.push({id:this.attachmentId("file"),file:l.uri.fsPath,base:d.basename(l.uri.fsPath),label:d.basename(l.uri.fsPath),type:"file",text:p,language:l.languageId||d.extname(l.uri.fsPath).slice(1),lines:p.split(`
`).length})}i.length&&this.post({type:"attachItems",items:i})}async attachFiles(){try{let e=await c.window.showOpenDialog({canSelectMany:!0,canSelectFiles:!0,canSelectFolders:!1,defaultUri:x()?c.Uri.file(x()):void 0,openLabel:"Anexar ao chat"});if(!e||!e.length)return;let a=[];for(let n of e)try{let o=m.statSync(n.fsPath);if(o.size>1024*1024){a.push({id:"file-"+Date.now().toString(36)+Math.random().toString(36).slice(2,5),file:n.fsPath,base:d.basename(n.fsPath),label:d.basename(n.fsPath),type:"file",text:`Arquivo ${n.fsPath} muito grande (${o.size} bytes) - nao anexado.`,language:"",tooBig:!0});continue}let s=m.readFileSync(n.fsPath,"utf8"),i=d.extname(n.fsPath).slice(1);a.push({id:"file-"+Date.now().toString(36)+Math.random().toString(36).slice(2,5),file:n.fsPath,base:d.basename(n.fsPath),label:d.basename(n.fsPath),type:"file",text:s,language:i,lines:s.split(`
`).length})}catch(o){this.post({type:"action",ok:!1,text:`Falha ao ler ${n.fsPath}: ${o.message}`})}a.length&&this.post({type:"attachItems",items:a})}catch(e){this.post({type:"action",ok:!1,text:"Falha ao anexar: "+(e&&e.message?e.message:String(e))})}}async pickWorkspaceFiles(){try{let e=await c.workspace.findFiles("**/*","**/{node_modules,.git,dist,build,out,.venv,__pycache__}/**",5e3);if(!e.length){this.post({type:"action",ok:!1,text:"Nenhum arquivo encontrado."});return}let a=x()||"",n=e.map(i=>({label:d.relative(a,i.fsPath)||d.basename(i.fsPath),description:"",uri:i})),o=await c.window.showQuickPick(n,{placeHolder:"Selecione arquivos do workspace para anexar",canPickMany:!0,matchOnDescription:!0});if(!o||!o.length)return;let s=[];for(let i of o)try{if(m.statSync(i.uri.fsPath).size>1024*1024)continue;let l=m.readFileSync(i.uri.fsPath,"utf8"),p=d.extname(i.uri.fsPath).slice(1);s.push({id:"file-"+Date.now().toString(36)+Math.random().toString(36).slice(2,5),file:i.uri.fsPath,base:d.basename(i.uri.fsPath),label:d.basename(i.uri.fsPath),type:"file",text:l,language:p})}catch{}s.length&&this.post({type:"attachItems",items:s})}catch(e){this.post({type:"action",ok:!1,text:"Falha: "+(e&&e.message?e.message:String(e))})}}listWorkspaceDir(e){try{let a=x();if(!a){this.post({type:"workspaceList",path:e||"",entries:[],error:"Sem workspace aberto."});return}let n=se(e||"");if(!n){this.post({type:"workspaceList",path:"",entries:[],error:"Diretorio fora do workspace."});return}if(!m.existsSync(n)||!m.statSync(n).isDirectory()){this.post({type:"workspaceList",path:"",entries:[],error:"Diretorio invalido."});return}let o=d.relative(a,n).replace(/\\/g,"/"),s=new Set(["node_modules",".git","dist","build","out",".venv","__pycache__",".next",".nuxt",".cache","target",".idea"]),i=m.readdirSync(n,{withFileTypes:!0}).filter(r=>!r.name.startsWith(".")||[".cognition",".devin",".claude",".cursor",".vscode"].includes(r.name)).filter(r=>!(r.isDirectory()&&s.has(r.name))).map(r=>{let l=0;try{r.isFile()&&(l=m.statSync(d.join(n,r.name)).size)}catch{}return{name:r.name,isDir:r.isDirectory(),size:l}}).sort((r,l)=>l.isDir-r.isDir||r.name.localeCompare(l.name));this.post({type:"workspaceList",path:o,entries:i})}catch(a){this.post({type:"workspaceList",path:"",entries:[],error:a.message})}}async attachWorkspacePath(e){if(!x())return;let n=se(e||"");if(!n){this.post({type:"action",ok:!1,text:"Caminho fora do workspace."});return}if(!m.existsSync(n)){this.post({type:"action",ok:!1,text:"Caminho invalido."});return}if(m.statSync(n).isDirectory()){await this.attachFolder(e);return}try{let o=m.statSync(n);if(o.size>1024*1024){this.post({type:"action",ok:!1,text:`Arquivo muito grande: ${d.basename(n)} (${o.size} bytes).`});return}let s=m.readFileSync(n,"utf8"),i=d.extname(n).slice(1);this.post({type:"attachItems",items:[{id:"file-"+Date.now().toString(36)+Math.random().toString(36).slice(2,5),file:n,base:d.basename(n),label:d.basename(n),type:"file",text:s,language:i}]})}catch(o){this.post({type:"action",ok:!1,text:"Falha: "+o.message})}}async searchWorkspaceFiles(e){try{let a=x();if(!a){this.post({type:"workspaceFileSuggestions",query:e,files:[]});return}let n=String(e||"").toLowerCase(),s=(await c.workspace.findFiles("**/*","**/{node_modules,.git,dist,build,out,.venv,__pycache__,.next,.nuxt,.cache,target,.idea}/**",1e3)).map(i=>{let r=d.relative(a,i.fsPath).replace(/\\/g,"/");return{label:r,path:r,base:d.basename(i.fsPath)}}).filter(i=>!n||i.label.toLowerCase().includes(n)||i.base.toLowerCase().includes(n)).slice(0,20);this.post({type:"workspaceFileSuggestions",query:e,files:s})}catch(a){this.post({type:"workspaceFileSuggestions",query:e,files:[],error:a&&a.message?a.message:String(a)})}}async attachFolder(e){let a=x();if(!a)return;let n=se(e||"");if(!n){this.post({type:"action",ok:!1,text:"Pasta fora do workspace."});return}let o=d.relative(a,n).replace(/\\/g,"/");if(!m.existsSync(n)||!m.statSync(n).isDirectory()){this.post({type:"action",ok:!1,text:"Pasta invalida."});return}let s=this.readFolderItem(n,o?d.basename(n):j());s.files&&s.files.length&&this.post({type:"attachItems",items:[s]}),this.post({type:"action",ok:!0,text:`Pasta anexada como chip unico: ${s.label}.`})}replaySession(){if(!(!this.session||!this.session.messages.length))for(let e of this.session.messages)this.post({type:"message",role:e.role,text:e.text,replay:!0})}refreshMeta(){let e={type:"meta",models:we,model:T(),efforts:[],effort:D(),agents:["auto"],agent:te(),skills:[],selectedSkills:$(),selectedTools:H(),bypass:at(),labels:z[ie()]||z.en,mode:ke(),workspace:j(),sessionId:this.session&&this.session.id,sessionTitle:this.session&&this.session.title,modelLocked:!1,hasMessages:!!(this.session&&this.session.messages&&this.session.messages.length),tokensTotal:this.session&&this.session.tokens||0,tokensIn:this.session&&this.session.tokensIn||0,tokensOut:this.session&&this.session.tokensOut||0,modelStatus:"modelo: auto"};try{e.models=R()}catch{e.models=we}try{e.efforts=ne()}catch{e.efforts=[]}try{e.agents=ue()}catch{e.agents=["auto"]}try{e.skills=fe()}catch{e.skills=[]}try{e.tools=me()}catch{e.tools=[]}try{e.recentSessions=B().slice(0,3).map(a=>({id:a.id,title:a.title||"Sem titulo",updatedAt:a.updatedAt,messages:(a.messages||[]).length,model:a.model||"auto"}))}catch{e.recentSessions=[]}try{e.modelStatus=`${e.models.length} modelos | ${e.efforts.length?e.efforts.length+" efforts | ":""}${e.skills.length} skills | ${e.tools.length} tools`}catch{}this.post(e),this.refreshModelsFromCliInBackground(),this.refreshEffortsFromCliInBackground()}refreshModelsFromCliInBackground(){u().get("descobrirModelosAutomaticamente",!0)&&(this.refreshingModels||(this.refreshingModels=!0,le().then(async e=>{if(e&&e.length){let a=Array.from(new Set([...u().get("modelosDisponiveis")||[],...e]));await u().update("modelosDisponiveis",a,c.ConfigurationTarget.Workspace),L();let n=R();this.post({type:"meta",models:n,model:T(),modelStatus:`${n.length} modelos do Devin CLI`})}}).catch(e=>{h("Falha ao descobrir modelos em background: "+(e&&e.message?e.message:String(e)))}).finally(()=>{this.refreshingModels=!1})))}refreshEffortsFromCliInBackground(){u().get("descobrirModelosAutomaticamente",!0)&&(this.refreshingEfforts||(this.refreshingEfforts=!0,ct().then(async e=>{if(e&&e.flag){if(M={at:Date.now(),values:["auto",...e.values],flag:e.flag},e.values&&e.values.length){let a=Array.from(new Set([...u().get("effortsDisponiveis")||[],...e.values]));await u().update("effortsDisponiveis",a,c.ConfigurationTarget.Workspace)}this.post({type:"meta",efforts:ne(),effort:D()})}}).catch(e=>{h("Falha ao descobrir efforts em background: "+(e&&e.message?e.message:String(e)))}).finally(()=>{this.refreshingEfforts=!1})))}async send(e,a){let n=String(e||"").trim();if(!n)return;let o=String(a&&a.displayText?a.displayText:n).trim(),s=et(n);s&&(n=s.text,s.command==="review"&&(n=n+"\n\n```diff\n"+Se()+"\n```"),o=s.displayText||o);let i=null;if(!a||!a.hasExplicitContext){let l=mt();l&&l.promptBlock&&(n=n+l.promptBlock,o=o+`

[Contexto automatico: `+l.label+"]",i=l.label)}if(this.busy){this.post({type:"message",role:"assistant",text:"Ja existe uma execucao em andamento. A concorrencia permanece controlada no backend."});return}this.busy=!0;let r=Ve(G(n));this.session.tokensIn=(this.session.tokensIn||0)+r,this.session.tokens=(this.session.tokens||0)+r,(!a||a.echoUser!==!1)&&this.post({type:"message",role:"user",text:o}),this.session.messages.push({role:"user",text:o,fullText:n,ts:Date.now(),tokens:r}),this.post({type:"busy",value:!0}),i&&this.post({type:"ctxHint",text:"\u{1F4C4} Contexto automatico: "+i}),this.post({type:"action",ok:!0,text:"Enviando para o Devin CLI..."}),this.refreshMeta();try{h(`send: modo=resposta-integrada prompt=${n.length} chars`);let l=await Fe(n,{sessionId:this.session.id});h(`send: resposta recebida (${l?l.length:0} chars)`);let p=Ve(l);this.session.tokensOut=(this.session.tokensOut||0)+p,this.session.tokens=(this.session.tokens||0)+p,this.post({type:"message",role:"assistant",text:l}),this.session.messages.push({role:"assistant",text:l,ts:Date.now(),tokens:p})}catch(l){h(`send ERRO: ${l&&l.message?l.message:String(l)}`);let p="Falha ao enviar para o Devin CLI: "+(l&&l.message?l.message:String(l));this.post({type:"message",role:"assistant",text:p}),this.session.messages.push({role:"assistant",text:p,ts:Date.now()})}finally{this.busy=!1,this.post({type:"busy",value:!1}),await this.persistSession(),this.refreshMeta()}}html(e){let a=Ye(),n={history:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="6"/><path d="M8 4.5V8l2.4 1.6"/></svg>',plus:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M8 3v10M3 8h10"/></svg>',refresh:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M13 8a5 5 0 1 1-1.5-3.55"/><path d="M13 3v3h-3"/></svg>',terminal:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="12" height="10" rx="1.5"/><path d="M5 7l2 1.5L5 10M8.5 10.5h3"/></svg>',lock:'<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="7" width="9" height="6.5" rx="1"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>',paperclip:'<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 6.5L6.8 11.2a2 2 0 0 1-2.8-2.8l5.4-5.4a3 3 0 0 1 4.2 4.2l-5.4 5.4a4 4 0 0 1-5.7-5.7L7.5 2.5"/></svg>',attach:'<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 6.5L6.8 11.2a2 2 0 0 1-2.8-2.8l5.4-5.4a3 3 0 0 1 4.2 4.2l-5.4 5.4a4 4 0 0 1-5.7-5.7L7.5 2.5"/></svg>',file:'<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 1.5h6.5L13 5v9.5H3z"/><path d="M9.5 1.5V5H13"/></svg>',folder:'<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4.5a1 1 0 0 1 1-1h3l1.5 1.5h5.5a1 1 0 0 1 1 1V12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z"/></svg>',close:'<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg>',send:'<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M2 13.5L14 8 2 2.5 2 7l8 1-8 1z"/></svg>',brain:'<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 3a2 2 0 0 0-2 2 2 2 0 0 0-1 3.5 2 2 0 0 0 1.5 3 2 2 0 0 0 3.5 0V3.5A1.5 1.5 0 0 0 5.5 3z"/><path d="M10.5 3a2 2 0 0 1 2 2 2 2 0 0 1 1 3.5 2 2 0 0 1-1.5 3 2 2 0 0 1-3.5 0V3.5A1.5 1.5 0 0 1 10.5 3z"/></svg>',gauge:'<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11a5.5 5.5 0 1 1 10 0"/><path d="M8 8l3-3"/><path d="M5 12h6"/></svg>',bot:'<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5.5" width="10" height="7" rx="1.5"/><path d="M8 3v2.5M5.5 8.5h.01M10.5 8.5h.01M2 9.5v1.5M14 9.5v1.5"/></svg>',mode:'<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5.5h12M2 8h8M2 10.5h10"/></svg>',sparkle:'<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M8 2l1.2 3.4L12.5 6.5 9.2 7.6 8 11l-1.2-3.4L3.5 6.5 6.8 5.4z"/></svg>',wrench:'<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="M10.8 2.2a3.2 3.2 0 0 0-3.7 4.1L2.6 10.8a1.7 1.7 0 0 0 2.4 2.4l4.5-4.5a3.2 3.2 0 0 0 4.1-3.7l-2.2 2.2-2.1-.5-.5-2.1z"/></svg>',info:'<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="6"/><path d="M8 7.2v3.6M8 4.7h.01"/></svg>',caret:'<svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor"><path d="M5 3l6 5-6 5z"/></svg>'},o=z[ie()]||z.en;return`<!doctype html><html lang="${f(o.htmlLang)}"><head><meta charset="UTF-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src ${e.cspSource} data:; style-src 'unsafe-inline' ${e.cspSource}; script-src 'nonce-${a}';"><meta name="viewport" content="width=device-width, initial-scale=1.0"><style>
:root{--bg:var(--vscode-sideBar-background);--fg:var(--vscode-foreground);--muted:var(--vscode-descriptionForeground);--border:var(--vscode-panel-border);--input:var(--vscode-input-background);--input-fg:var(--vscode-input-foreground);--focus:var(--vscode-focusBorder);--accent:var(--vscode-button-background);--accent-fg:var(--vscode-button-foreground);--editor:var(--vscode-editor-background);--hover:var(--vscode-list-hoverBackground);--active:var(--vscode-list-activeSelectionBackground);--active-fg:var(--vscode-list-activeSelectionForeground);--code:var(--vscode-textCodeBlock-background)}
*{box-sizing:border-box}html,body{width:100%;height:100%;padding:0;margin:0;overflow:hidden;background:var(--bg);color:var(--fg);font-family:var(--vscode-font-family);font-size:var(--vscode-font-size)}
button,select,textarea{font:inherit;color:inherit}
.app{height:100vh;display:flex;flex-direction:column;background:var(--bg);position:relative}
.header{height:38px;min-height:38px;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:8px;padding:0 10px}
.product{display:flex;align-items:center;gap:8px;font-weight:600;font-size:12px;color:var(--muted)}
.logo{width:20px;height:20px;display:grid;place-items:center}
.logo svg{display:block;width:20px;height:20px}
.headerSpacer{flex:1}
.iconBtn{border:0;background:transparent;color:var(--muted);width:26px;height:26px;border-radius:6px;display:grid;place-items:center;cursor:pointer}
.iconBtn:hover{background:var(--hover);color:var(--fg)}
.iconBtn.active{background:var(--active);color:var(--active-fg)}
.iconBtn svg{display:block}
.thread{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:16px;background:var(--editor)}
.welcome{margin:auto 0;display:grid;gap:14px}
.welcomeTitle{font-size:18px;font-weight:600}
.welcomeText{color:var(--muted);max-width:560px;font-size:12px;line-height:1.5}
.starterGrid{display:grid;gap:8px}
.starter{border:1px solid var(--border);background:var(--bg);color:var(--fg);border-radius:10px;text-align:left;padding:10px;cursor:pointer}
.starter:hover{background:var(--hover);border-color:var(--focus)}
.starter b{display:block;margin-bottom:3px;font-size:13px}
.starter span{display:block;color:var(--muted);font-size:11px;line-height:1.4}
.recentBlock{border:1px solid var(--border);border-radius:10px;background:var(--bg);overflow:hidden}
.recentHead{padding:8px 10px;font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:.04em;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:6px}
.recentItem{padding:8px 10px;border-bottom:1px solid var(--border);cursor:pointer;display:flex;flex-direction:column;gap:2px}
.recentItem:last-child{border-bottom:0}
.recentItem:hover{background:var(--hover)}
.recentItem .t{font-size:13px;color:var(--fg);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.recentItem .m{font-size:11px;color:var(--muted)}
.recentEmpty{padding:10px;font-size:11px;color:var(--muted)}
.msgRow{display:flex;gap:10px;align-items:flex-start}
.msgRow.user{justify-content:flex-end}
.avatar{width:24px;height:24px;border-radius:999px;background:var(--accent);color:var(--accent-fg);display:grid;place-items:center;font-size:11px;font-weight:700;flex:0 0 auto;margin-top:2px}
.msg{max-width:92%;line-height:1.48;white-space:pre-wrap;overflow-wrap:anywhere}
.msg.assistant{width:100%}
.msg.user{background:var(--input);border:1px solid var(--border);border-radius:16px;padding:9px 12px;max-width:82%}
.msgMeta{font-size:11px;color:var(--muted);margin-bottom:4px}.autoCtxHint{font-size:11px;color:var(--muted);margin-top:4px;opacity:.85}
.msg pre{background:var(--code);border:1px solid var(--border);border-radius:8px;padding:10px;overflow:auto;white-space:pre-wrap}
.composerWrap{border-top:1px solid var(--border);background:var(--bg);padding:10px;position:relative}
.composer{border:1px solid var(--border);background:var(--input);border-radius:12px;display:flex;flex-direction:column;overflow:hidden}
.composer:focus-within{border-color:var(--focus)}
.inputLine{display:flex;align-items:flex-start;gap:8px;padding:8px 8px 0 8px}
.mention{height:24px;border-radius:6px;background:var(--active);color:var(--active-fg);padding:3px 6px;font-size:12px}
textarea{width:100%;min-height:62px;max-height:200px;resize:none;background:transparent;color:var(--input-fg);border:0;outline:0;padding:3px 0 8px 0;line-height:1.4}
.composerBar{display:flex;align-items:center;gap:6px;padding:6px 8px 8px 8px;border-top:1px solid var(--border);overflow-x:auto;scrollbar-width:none}
.composerBar::-webkit-scrollbar{display:none}
.chipBtn{height:26px;border:0;background:transparent;color:var(--muted);border-radius:6px;padding:0 8px;display:inline-flex;align-items:center;gap:5px;font-size:11px;white-space:nowrap;cursor:pointer;flex:0 0 auto;min-width:max-content}
.chipBtn:hover{background:var(--hover);color:var(--fg)}
.chipBtn:disabled{opacity:.6;cursor:not-allowed}
.chipBtn.has{color:var(--fg)}
.chipBtn.has svg{color:var(--accent)}
.chipBtn .chipText{overflow:hidden;text-overflow:ellipsis;max-width:120px}
.chipBtn .caret{opacity:.6}
.chipBtn svg{flex:0 0 auto}
.chipBtn input{margin:0;accent-color:var(--accent)}
.chipBtn input:checked + .chipText{color:var(--fg)}
.modelLockBadge{display:none;align-items:center;gap:3px;font-size:10px;color:var(--muted);flex:0 0 auto}
.modelLockBadge.show{display:inline-flex}
.barSpacer{flex:1;min-width:6px}
.tokenInfo{font-size:10px;color:var(--muted);white-space:nowrap;flex:0 0 auto}
.tokenPie{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;flex:0 0 auto;cursor:help}
.tokenPie svg{width:18px;height:18px;display:block}
.menu .check{display:inline-flex;align-items:center;gap:8px;padding:5px 12px;cursor:pointer}
.menu .check:hover{background:var(--hover)}
.menu .check input{margin:0;accent-color:var(--accent)}
.menu .head{padding:6px 10px;font-size:10px;text-transform:uppercase;color:var(--muted);letter-spacing:.04em;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:6px}
.menu .head .barSpacer{flex:1}
.menu .head button{border:0;background:transparent;color:var(--muted);cursor:pointer;font-size:10px;text-transform:none;letter-spacing:0;padding:2px 6px;border-radius:4px}
.menu .head button:hover{color:var(--fg);background:var(--hover)}
.menu.browser{min-width:320px;max-width:420px}
.menu.browser .item{padding:5px 10px}
.menu.browser .browserItem{justify-content:space-between}
.menu.browser .rowBtn{border:0;background:transparent;color:var(--muted);cursor:pointer;font-size:14px;width:18px;height:18px;border-radius:4px;display:grid;place-items:center}
.menu.browser .rowBtn:hover{background:var(--hover);color:var(--fg)}
.busyDot{display:none;width:7px;height:7px;border-radius:999px;background:var(--accent);animation:pulse 1s infinite;flex:0 0 auto}
.is-busy .busyDot{display:block}.is-busy .sendBtn{opacity:.55}
.stopBtn{display:none;width:28px;height:28px;border-radius:8px;border:1px solid var(--border);background:transparent;color:var(--fg);cursor:pointer;place-items:center;flex:0 0 auto;font-size:16px;line-height:1}
.is-busy .stopBtn{display:grid}
@keyframes pulse{0%,100%{opacity:.35}50%{opacity:1}}
.sendBtn{width:28px;height:28px;border-radius:8px;border:0;background:var(--accent);color:var(--accent-fg);cursor:pointer;display:grid;place-items:center;flex:0 0 auto}
.sendBtn:disabled{opacity:.5}
.sendBtn svg{display:block}
.modelGate{display:none;background:var(--input);border:1px solid var(--focus);border-radius:8px;padding:8px 10px;font-size:11px;color:var(--fg);margin:0 0 8px 0;align-items:center;gap:8px}
.modelGate.show{display:flex}
.contextChips{display:flex;flex-wrap:wrap;gap:5px;padding:6px 8px 0 8px}
.contextChips:empty{padding:0}
.attachChip{display:inline-flex;align-items:center;gap:5px;background:var(--bg);border:1px dashed var(--border);border-radius:8px;padding:3px 7px;font-size:11px;color:var(--fg);max-width:240px;cursor:pointer}
.attachChip:hover{border-style:solid;border-color:var(--focus);background:var(--hover)}
.attachChip.attached{border-style:solid;background:var(--active);color:var(--active-fg)}
.attachChip .text{display:inline-flex;align-items:baseline;gap:5px;min-width:0}
.attachChip .lbl{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:150px}
.attachChip .meta{font-size:10px;opacity:.78;white-space:nowrap}
.attachChip .rm{border:0;background:transparent;color:inherit;cursor:pointer;display:grid;place-items:center;padding:0;width:14px;height:14px;border-radius:3px}
.attachChip .rm:hover{background:rgba(127,127,127,.25)}
.attachChip svg{flex:0 0 auto;opacity:.85}
.panel{position:absolute;top:38px;right:8px;width:300px;max-height:60vh;overflow:auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,.3);z-index:30;display:none}
.panel.open{display:block}
.panel header{padding:8px 10px;border-bottom:1px solid var(--border);font-weight:600;font-size:12px;display:flex;align-items:center;gap:6px}
.panel header .barSpacer{flex:1}
.panel header button{border:0;background:transparent;color:var(--muted);cursor:pointer;font-size:11px}
.panel header button:hover{color:var(--fg)}
.skillItem{padding:6px 10px;display:flex;align-items:center;gap:8px;cursor:pointer;border-bottom:1px solid var(--border)}
.skillItem:hover{background:var(--hover)}
.skillItem input{margin:0}
.skillItem.empty{color:var(--muted);cursor:default;font-size:11px;padding:12px 10px}
.histItem{padding:8px 10px;border-bottom:1px solid var(--border);cursor:pointer;display:flex;flex-direction:column;gap:2px}
.histItem:hover{background:var(--hover)}
.histItem .t{font-size:12px;color:var(--fg);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.histItem .m{font-size:10px;color:var(--muted);display:flex;justify-content:space-between;gap:6px}
.histItem .actions{display:flex;gap:4px;justify-content:flex-end;margin-top:4px}
.histItem .actions button{border:1px solid var(--border);background:transparent;color:var(--muted);cursor:pointer;font-size:10px;border-radius:4px;padding:2px 6px}
.histItem .actions button:hover{color:var(--fg);background:var(--hover)}
.diagGrid{display:grid;grid-template-columns:1fr;gap:0;padding:4px 0}
.diagRow{display:grid;grid-template-columns:minmax(92px,42%) 1fr;gap:8px;padding:6px 10px;border-bottom:1px solid var(--border);font-size:11px}
.diagRow:last-child{border-bottom:0}
.diagKey{color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.diagVal{color:var(--fg);overflow-wrap:anywhere}
.diagVal.ok{color:var(--vscode-testing-iconPassed, #3fb950)}
.diagVal.bad{color:var(--vscode-testing-iconFailed, #f85149)}
.diagActions{display:flex;gap:6px;padding:8px 10px;border-top:1px solid var(--border)}
.diagActions button{border:1px solid var(--border);background:transparent;color:var(--fg);cursor:pointer;font-size:11px;border-radius:5px;padding:4px 8px}
.diagActions button:hover{background:var(--hover)}
.menu{position:absolute;background:var(--bg);border:1px solid var(--border);border-radius:8px;box-shadow:0 6px 22px rgba(0,0,0,.4);z-index:40;min-width:200px;max-height:55vh;overflow:auto;padding:4px 0;font-size:12px}
.menu .item{display:flex;align-items:center;gap:6px;padding:5px 12px;cursor:pointer;justify-content:space-between;white-space:nowrap}
.menu .item:hover,.menu .item.activeHover{background:var(--hover)}
.menu .item.selected{color:var(--accent);font-weight:600}
.menu .item .arrow{opacity:.5;font-size:10px;flex:0 0 auto}
.menu .empty{padding:8px 12px;color:var(--muted);font-size:11px}
.menu .menuAction{width:100%;border:0;border-bottom:1px solid var(--border);background:transparent;color:var(--fg);cursor:pointer;text-align:left;padding:7px 12px;font-size:12px}
.menu .menuAction:hover{background:var(--hover)}
.suggestMenu{position:absolute;left:10px;right:10px;bottom:74px;max-height:220px;overflow:auto;background:var(--bg);border:1px solid var(--border);border-radius:8px;box-shadow:0 6px 22px rgba(0,0,0,.35);z-index:45;padding:4px 0;font-size:12px}
.suggestItem{display:flex;flex-direction:column;gap:2px;padding:7px 10px;cursor:pointer}
.suggestItem:hover,.suggestItem.active{background:var(--hover)}
.suggestItem .title{color:var(--fg);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.suggestItem .desc{color:var(--muted);font-size:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
body.narrow .chipBtn .chipText{display:inline}
body.narrow .chipBtn{padding:0 7px;width:auto;justify-content:center}
body.narrow .chipBtn.alwaysText .chipText{display:inline}
body.narrow .chipBtn.alwaysText{width:auto;padding:0 9px}
body.narrow .tokenInfo{display:none}
body.narrow .tokenPie{display:none}
body.narrow .modelLockBadge.show span{display:none}
</style></head><body><div class="app">
<header class="header">
  <div class="product">
    <div class="logo"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="hg" cx="50%" cy="40%" r="60%"><stop offset="0%" stop-color="#5eead4"/><stop offset="55%" stop-color="#22d3ee"/><stop offset="100%" stop-color="#0e7490"/></radialGradient></defs><g transform="translate(12 12)" fill="url(#hg)"><circle cx="0" cy="-5.5" r="3.2"/><circle cx="4.8" cy="-2.75" r="3.2"/><circle cx="4.8" cy="2.75" r="3.2"/><circle cx="0" cy="5.5" r="3.2"/><circle cx="-4.8" cy="2.75" r="3.2"/><circle cx="-4.8" cy="-2.75" r="3.2"/></g></svg></div>
    <span>${f(o.product)}</span>
  </div>
  <div class="headerSpacer"></div>
  <button type="button" class="iconBtn" data-action="toggleHistory" title="${f(o.history)}">${n.history}</button>
  <button type="button" class="iconBtn" data-action="newChat" title="${f(o.newChat)}">${n.plus}</button>
  <button type="button" class="iconBtn" data-action="refreshModels" title="${f(o.refreshModels)}">${n.refresh}</button>
  <button type="button" class="iconBtn" data-action="toggleDiagnostics" title="${f(o.diagnostics)}">${n.info}</button>
</header>
<div id="historyPanel" class="panel"><header>${f(o.history)} <div class="barSpacer"></div><button data-action="clearHistory">${f(o.clear)}</button></header><div id="historyList"></div></div>
<div id="diagnosticsPanel" class="panel"><header>${f(o.diagnostics)} <div class="barSpacer"></div><button data-action="verifyCli">${f(o.verifyCli)}</button></header><div id="diagnosticsBody"></div><div class="diagActions"><button type="button" data-action="getDiagnostics">Atualizar</button></div></div>

<main class="thread" id="thread">
  <section class="welcome" id="welcome">
    <div class="welcomeTitle">${f(o.welcomeTitle)}</div>
    <div class="welcomeText">${f(o.welcomeText)}</div>
    <div id="recentBlock" class="recentBlock" style="display:none">
      <div class="recentHead">${n.history} ${f(o.recent)}</div>
      <div id="recentList"></div>
    </div>
    <div class="starterGrid">
      <button type="button" class="starter" data-action="review"><b>${f(o.reviewDiff)}</b><span>${f(o.reviewDiffDesc)}</span></button>
      <button type="button" class="starter" data-action="starter" data-prompt="${f(o.planPrompt)}"><b>${f(o.planTask)}</b><span>${f(o.planTaskDesc)}</span></button>
      <button type="button" class="starter" data-action="selection"><b>${f(o.explainContext)}</b><span>${f(o.explainContextDesc)}</span></button>
    </div>
  </section>
</main>
<footer class="composerWrap">
  <div id="modelGate" class="modelGate"><b>${f(o.selectModel)}</b><span>${f(o.beforeChat)}</span></div>
  <div class="composer">
    <div id="contextChips" class="contextChips"></div>
    <div class="inputLine"><textarea id="prompt" placeholder="${f(o.placeholder)}"></textarea></div>
    <div class="composerBar">
      <button type="button" class="chipBtn" data-action="attachMenu" id="attachBtn" title="${f(o.attachTitle)}">${n.attach}<span class="chipText">${f(o.attach)}</span></button>
      <button type="button" class="chipBtn" data-action="openModelMenu" id="modelChip" title="${f(o.model)}">${n.brain}<span class="chipText" id="modelChipText">${f(o.model)}</span><span class="caret">${n.caret}</span></button>
      <button type="button" class="chipBtn" data-action="openEffortMenu" id="effortChip" title="Effort" style="display:none">${n.gauge}<span class="chipText" id="effortChipText">Effort</span><span class="caret">${n.caret}</span></button>
      <button type="button" class="chipBtn" data-action="openAgentMenu" id="agentChip" title="${f(o.agent)}">${n.bot}<span class="chipText" id="agentChipText">${f(o.agent)}</span><span class="caret">${n.caret}</span></button>
      <button type="button" class="chipBtn" data-action="openSkillsMenu" id="skillsBtn" title="Skills">${n.sparkle}<span class="chipText">Skills <span id="skillsCount">0</span></span></button>
      <button type="button" class="chipBtn" data-action="openToolsMenu" id="toolsBtn" title="Tools">${n.wrench}<span class="chipText">Tools <span id="toolsCount">0</span></span></button>
      <label class="chipBtn" id="bypassChip" title="${f(o.bypassTitle)}"><input type="checkbox" id="bypassToggle"><span class="chipText">${f(o.bypass)}</span></label>
      <span class="barSpacer"></span>
      <span class="busyDot"></span>
      <span class="tokenPie" id="tokenPie" title="Tokens"></span>
      <button class="stopBtn" id="cancel" type="button" data-action="cancelRun" title="${f(o.cancel)}">\xD7</button>
      <button class="sendBtn" id="send" type="button" data-action="send" title="${f(o.send)}">${n.send}</button>
    </div>
  </div>
</footer>
</div>
<script nonce="${a}">
(function(){
'use strict';
var vscode = acquireVsCodeApi();
var ICONS = ${JSON.stringify(n)};
var META = { models: ['auto'], efforts: [], skills: [], selectedSkills: [], tools: [], selectedTools: [], modelLocked: false, hasMessages: false, model: 'auto', effort: 'auto', agent: 'auto', bypass: false, mode: 'resposta-integrada', agents: ['auto'], tokensTotal: 0, tokensIn: 0, tokensOut: 0, recentSessions: [], labels: { model: '${f(o.model)}', agent: '${f(o.agent)}' } };
var busy = false;
var pendingSelection = null;
var attachedItems = [];
var openMenu = null;

function byId(id){ return document.getElementById(id); }
function txt(v){ return String(v == null ? '' : v); }
function post(m){ vscode.postMessage(m); }
function setStatus(v){ /* status removido da barra */ }
function estTokens(t){ if(!t) return 0; return Math.max(1, Math.ceil(String(t).length/4)); }
function stripNulls(t){ return String(t == null ? '' : t).replace(/\\u0000/g, ''); }

function setBusy(v){ busy = !!v; document.body.classList.toggle('is-busy', busy); var s = byId('send'); if(s) s.disabled = false; updateGate(); }
function setPrompt(v){ var el = byId('prompt'); if(el){ el.value = txt(v); el.focus && el.focus(); updateTokens(); } }
function getPrompt(){ var el = byId('prompt'); return el ? el.value : ''; }
function appendPrompt(v){ var i = txt(v).trim(); if(!i) return; var c = getPrompt().trim(); setPrompt(c ? c + '\\n\\n' + i : i); }
function hideWelcome(){ var w = byId('welcome'); if(w) w.style.display = 'none'; }
function showWelcome(){ var w = byId('welcome'); if(w) w.style.display = 'grid'; renderRecent(); }

function updateGate(){
  var gate = byId('modelGate'); if(!gate) return;
  var needs = !META.hasMessages && !META.model;
  gate.classList.toggle('show', needs);
  var s = byId('send'); if(s) s.disabled = needs;
}

var MODEL_LIMITS = {
  'auto': 200000,
  'sonnet': 200000,
  'opus': 200000,
  'swe': 200000,
  'gpt': 400000
};
function modelLimit(){ return MODEL_LIMITS[META.model] || 200000; }
function pieSlice(cx, cy, r, a0, a1){
  var x0 = cx + r * Math.sin(a0), y0 = cy - r * Math.cos(a0);
  var x1 = cx + r * Math.sin(a1), y1 = cy - r * Math.cos(a1);
  var large = (a1 - a0) > Math.PI ? 1 : 0;
  return 'M' + cx + ' ' + cy + ' L' + x0.toFixed(2) + ' ' + y0.toFixed(2) + ' A' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x1.toFixed(2) + ' ' + y1.toFixed(2) + ' Z';
}
function fmtTok(n){
  if(n >= 1000000) return (n/1000000).toFixed(1).replace(/\\.0$/,'') + 'M';
  if(n >= 1000) return (n/1000).toFixed(1).replace(/\\.0$/,'') + 'k';
  return String(n);
}
function attachmentTextForTokens(item){
  if(!item) return '';
  if(item.type === 'folder' && item.files){ return item.files.map(function(f){ return stripNulls(f.text || ''); }).join('\\n'); }
  return stripNulls(item.text || '');
}
function updateTokens(){
  var el = byId('tokenPie'); if(!el) return;
  var promptT = estTokens(getPrompt());
  for(var i=0;i<attachedItems.length;i++) promptT += estTokens(attachmentTextForTokens(attachedItems[i]));
  var session = META.tokensTotal || 0;
  var limit = modelLimit();
  var used = Math.min(limit, session);
  var draft = Math.min(limit - used, promptT);
  var TWO_PI = Math.PI * 2;
  var a1 = TWO_PI * (used / limit);
  var a2 = a1 + TWO_PI * (draft / limit);
  if(a1 >= TWO_PI) a1 = TWO_PI - 0.001;
  if(a2 >= TWO_PI) a2 = TWO_PI - 0.001;
  var svg = '<svg viewBox="0 0 20 20">';
  svg += '<circle cx="10" cy="10" r="9" fill="#bdbdbd" stroke="#fff" stroke-width="1"/>';
  if(a1 > 0.001) svg += '<path d="' + pieSlice(10, 10, 9, 0, a1) + '" fill="#111" stroke="#fff" stroke-width="0.5"/>';
  if(a2 > a1 + 0.001) svg += '<path d="' + pieSlice(10, 10, 9, a1, a2) + '" fill="#777" stroke="#fff" stroke-width="0.5"/>';
  svg += '</svg>';
  el.innerHTML = svg;
  var pct = ((used + draft) / limit * 100).toFixed(1);
  el.title = 'Modelo: ' + META.model + '\\nLimite: ' + fmtTok(limit) + ' tokens\\nUsado na sessao: ' + fmtTok(session) + '\\nPrompt atual: ~' + fmtTok(promptT) + '\\nTotal: ~' + pct + '%';
}

function clearMessages(){
  var t = byId('thread');
  if(t){ Array.prototype.slice.call(t.querySelectorAll('.msgRow')).forEach(function(r){ r.parentNode.removeChild(r); }); }
  showWelcome();
  attachedItems = []; renderContextChips();
  setBusy(false); setPrompt(''); updateTokens();
}

function renderRecent(){
  var blk = byId('recentBlock'); var list = byId('recentList');
  if(!blk || !list) return;
  list.innerHTML = '';
  var items = META.recentSessions || [];
  if(!items.length){ blk.style.display = 'none'; return; }
  blk.style.display = 'block';
  items.slice(0, 3).forEach(function(s){
    var div = document.createElement('div'); div.className = 'recentItem';
    var t = document.createElement('div'); t.className = 't'; t.textContent = s.title || 'Sem titulo';
    var m = document.createElement('div'); m.className = 'm';
    var when = s.updatedAt ? new Date(s.updatedAt).toLocaleString() : '';
    m.textContent = (s.messages || 0) + ' msgs - ' + (s.model || 'auto') + ' - ' + when;
    div.appendChild(t); div.appendChild(m);
    div.addEventListener('click', function(){ post({ type: 'loadSession', id: s.id }); });
    list.appendChild(div);
  });
}

function attachmentReference(item){
  if(!item) return '';
  if(item.type === 'folder') return '\u{1F4CE} ' + (item.label || item.base || 'pasta');
  if(item.type === 'file') return '\u{1F4CE} ' + (item.label || item.base || 'arquivo');
  return '\u{1F4CE} Contexto: ' + (item.label || 'selecao');
}
function attachmentMeta(item){
  if(!item) return '';
  if(item.type === 'folder') return (item.count || (item.files || []).length || 0) + ' arquivos' + (item.truncated ? ' +' : '');
  if(item.type === 'file'){
    if(item.tooBig) return 'grande';
    var lines = item.lines ? item.lines + ' linhas' : '';
    var bytes = item.text ? fmtSize(new Blob([item.text]).size) : '';
    return [lines, bytes].filter(Boolean).join(' \xB7 ');
  }
  if(item.content) return item.content.split('\\n').length + ' linhas';
  return 'selecao';
}
function attachmentFullBlock(item){
  if(!item) return '';
  var fence = String.fromCharCode(96,96,96);
  if(item.type === 'folder'){
    var files = item.files || [];
    var truncNote = item.truncated ? '\\n\\n[NOTA: pasta truncada \u2014 exibindo ' + files.length + ' arquivo(s); demais arquivos ignorados por limite ou por serem muito grandes (>1 MB).]' : '';
    return files.map(function(f){
      var lang = f.language || '';
      return '\\n\\nArquivo anexado ' + (f.rel || f.file || f.base || 'arquivo') + ' (' + lang + '):\\n' + fence + lang + '\\n' + stripNulls(f.text || '') + '\\n' + fence;
    }).join('') + truncNote;
  }
  var heading = item.type === 'file' ? ('Arquivo anexado ' + (item.file || item.label)) : ('Contexto anexado de ' + item.label);
  var fileTruncNote = item.truncated ? '\\n[NOTA: arquivo truncado \u2014 exibindo apenas os primeiros bytes por limite de tamanho.]' : '';
  return '\\n\\n' + heading + ' (' + (item.language||'') + '):\\n' + fence + (item.language||'') + '\\n' + stripNulls(item.text || '') + '\\n' + fence + fileTruncNote;
}

function renderContextChips(){
  var bar = byId('contextChips'); if(!bar) return;
  bar.innerHTML = '';
  attachedItems.forEach(function(sel, idx){
    var chip = document.createElement('span'); chip.className = 'attachChip attached';
    var icn = sel.type === 'folder' ? ICONS.folder : (sel.type === 'file' ? ICONS.file : ICONS.paperclip);
    var icoChip = document.createElement('span'); icoChip.innerHTML = icn;
    var txtChip = document.createElement('span'); txtChip.className = 'text';
    var lblChip = document.createElement('span'); lblChip.className = 'lbl'; lblChip.title = sel.file||''; lblChip.textContent = sel.label||'';
    var metaChip = document.createElement('span'); metaChip.className = 'meta'; metaChip.textContent = attachmentMeta(sel);
    txtChip.appendChild(lblChip); if(metaChip.textContent) txtChip.appendChild(metaChip);
    chip.title = (sel.file || sel.label || '') + (metaChip.textContent ? '\\n' + metaChip.textContent : '');
    chip.appendChild(icoChip); chip.appendChild(txtChip);
    var rm = document.createElement('button'); rm.className = 'rm'; rm.type = 'button'; rm.title = 'Remover'; rm.innerHTML = ICONS.close;
    rm.addEventListener('click', function(e){ e.stopPropagation(); attachedItems.splice(idx, 1); renderContextChips(); updateTokens(); });
    chip.appendChild(rm);
    bar.appendChild(chip);
  });
  if(pendingSelection && !attachedItems.some(function(a){ return a.label === pendingSelection.label && a.type !== 'file'; })){
    var sug = document.createElement('span'); sug.className = 'attachChip pending'; sug.title = 'Clique para anexar selecao do editor';
    var icoSug = document.createElement('span'); icoSug.innerHTML = ICONS.paperclip;
    var lblSug = document.createElement('span'); lblSug.className = 'lbl'; lblSug.textContent = pendingSelection.label;
    sug.appendChild(icoSug); sug.appendChild(lblSug);
    sug.addEventListener('click', function(){ attachedItems.push(pendingSelection); pendingSelection = null; renderContextChips(); updateTokens(); });
    var x = document.createElement('button'); x.className = 'rm'; x.type = 'button'; x.title = 'Descartar selecao'; x.innerHTML = ICONS.close;
    x.addEventListener('click', function(e){ e.stopPropagation(); pendingSelection = null; renderContextChips(); updateTokens(); });
    sug.appendChild(x);
    bar.appendChild(sug);
  }
}


function addMessage(role, value){
  hideWelcome();
  var thread = byId('thread'); if(!thread) return;
  var row = document.createElement('div');
  row.className = 'msgRow ' + (role === 'user' ? 'user' : 'assistant');
  if(role !== 'user'){ var av = document.createElement('div'); av.className = 'avatar'; av.textContent = 'D'; row.appendChild(av); }
  var msg = document.createElement('div'); msg.className = 'msg ' + (role === 'user' ? 'user' : 'assistant');
  if(role !== 'user'){ var meta = document.createElement('div'); meta.className = 'msgMeta'; meta.textContent = 'Devin'; msg.appendChild(meta); }
  renderContent(msg, txt(value));
  row.appendChild(msg);
  thread.appendChild(row);
  thread.scrollTop = thread.scrollHeight;
}
function renderContent(el, value){
  var fence = String.fromCharCode(96,96,96);
  var parts = value.split(fence);
  if(parts.length === 1){ el.appendChild(document.createTextNode(value)); return; }
  for(var i=0;i<parts.length;i++){
    if(i % 2 === 0) el.appendChild(document.createTextNode(parts[i]));
    else { var pre = document.createElement('pre'); var code = document.createElement('code'); code.textContent = parts[i].replace(/^\\w+\\n/, ''); pre.appendChild(code); el.appendChild(pre); }
  }
}

function sendPrompt(value){
  var basePrompt = txt(value).trim();
  if(!basePrompt){ return; }
  if(!META.hasMessages && !META.model){ var mg = byId('modelGate'); if(mg) mg.classList.add('show'); return; }
  var hasExplicitContext = attachedItems.length > 0;
  var refs = attachedItems.map(attachmentReference).filter(Boolean);
  var displayText = basePrompt + (refs.length ? '\\n\\n' + refs.join(', ') : '');
  var fullText = basePrompt + attachedItems.map(attachmentFullBlock).join('');
  addMessage('user', displayText);
  setPrompt('');
  attachedItems = [];
  renderContextChips();
  setBusy(true);
  post({ type: 'send', text: fullText, displayText: displayText, echo: false, hasExplicitContext: hasExplicitContext });
}


function togglePanel(id, other){
  var p = byId(id); if(!p) return false;
  var open = !p.classList.contains('open');
  if(other){ var o = byId(other); if(o) o.classList.remove('open'); }
  p.classList.toggle('open', open);
  return open;
}

function renderHistory(sessions){
  var list = byId('historyList'); if(!list) return;
  list.innerHTML = '';
  if(!sessions || !sessions.length){ var d = document.createElement('div'); d.className = 'skillItem empty'; d.textContent = 'Sem conversas anteriores.'; list.appendChild(d); return; }
  sessions.forEach(function(s){
    var div = document.createElement('div'); div.className = 'histItem';
    var t = document.createElement('div'); t.className = 't'; t.textContent = s.title || s.id;
    var m = document.createElement('div'); m.className = 'm';
    var when = new Date(s.updatedAt || s.createdAt || Date.now());
    var info = document.createElement('span'); info.textContent = (s.messages||[]).length + ' msgs - ' + (s.model || 'auto') + ' - ' + when.toLocaleString();
    m.appendChild(info);
    var actions = document.createElement('div'); actions.className = 'actions';
    var load = document.createElement('button'); load.type = 'button'; load.textContent = 'Carregar';
    var exp = document.createElement('button'); exp.type = 'button'; exp.textContent = 'Exportar';
    var del = document.createElement('button'); del.type = 'button'; del.textContent = 'Excluir';
    load.addEventListener('click', function(e){ e.stopPropagation(); post({ type: 'loadSession', id: s.id }); byId('historyPanel').classList.remove('open'); });
    exp.addEventListener('click', function(e){ e.stopPropagation(); post({ type: 'exportSession', id: s.id }); });
    del.addEventListener('click', function(e){
      e.stopPropagation();
      post({ type: 'deleteSession', id: s.id });
    });
    actions.appendChild(load); actions.appendChild(exp); actions.appendChild(del);
    div.appendChild(t); div.appendChild(m); div.appendChild(actions);
    div.addEventListener('dblclick', function(){ post({ type: 'loadSession', id: s.id }); byId('historyPanel').classList.remove('open'); });
    list.appendChild(div);
  });
}

function renderDiagnostics(diag){
  var body = byId('diagnosticsBody'); if(!body) return;
  body.innerHTML = '';
  if(!diag){ var empty = document.createElement('div'); empty.className = 'skillItem empty'; empty.textContent = 'Diagnostico indisponivel.'; body.appendChild(empty); return; }
  var grid = document.createElement('div'); grid.className = 'diagGrid';
  function row(key, value, cls){
    var r = document.createElement('div'); r.className = 'diagRow';
    var k = document.createElement('div'); k.className = 'diagKey'; k.textContent = key;
    var v = document.createElement('div'); v.className = 'diagVal' + (cls ? ' ' + cls : ''); v.textContent = value == null || value === '' ? '-' : String(value);
    r.appendChild(k); r.appendChild(v); grid.appendChild(r);
  }
  row('Devin CLI', diag.devinOk ? 'OK' : 'Falha', diag.devinOk ? 'ok' : 'bad');
  row('Versao CLI', diag.devinOk ? diag.devinVersion : diag.devinError, diag.devinOk ? '' : 'bad');
  row('Caminho Devin', diag.devinPath);
  row('VS Code', diag.vscodeVersion);
  row('Extensao', diag.extensionVersion);
  row('Plataforma', diag.platform);
  row('Workspace', diag.workspace);
  row('Confiavel', diag.workspaceTrusted ? 'sim' : 'nao', diag.workspaceTrusted ? 'ok' : 'bad');
  row('Modelo', diag.model);
  row('Effort', diag.effort + (diag.effortFlag ? ' (' + diag.effortFlag + ')' : ''));
  row('Agente', diag.agent);
  row('Catalogos', diag.modelsCount + ' modelos | ' + diag.agentsCount + ' agentes | ' + diag.skillsCount + ' skills | ' + diag.toolsCount + ' tools');
  row('Selecionados', diag.selectedSkillsCount + ' skills | ' + diag.selectedToolsCount + ' tools');
  row('Bypass', diag.bypass ? 'habilitado' : 'desabilitado');
  row('Historico', diag.historyCount + ' sessoes');
  row('Prompt completo', diag.fullPromptHistory ? 'persistido' : 'redigido');
  body.appendChild(grid);
}

function renderSkills(){
  var list = byId('skillsList'); if(!list) return;
  list.innerHTML = '';
  var skills = META.skills || []; var sel = new Set(META.selectedSkills || []);
  if(!skills.length){ var d = document.createElement('div'); d.className = 'skillItem empty'; d.textContent = 'Nenhuma skill em .devin/skills'; list.appendChild(d); return; }
  skills.forEach(function(name){
    var item = document.createElement('label'); item.className = 'skillItem';
    var cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = sel.has(name);
    cb.addEventListener('change', function(){ post({ type: 'toggleSkill', value: name }); });
    var span = document.createElement('span'); span.textContent = name;
    item.appendChild(cb); item.appendChild(span);
    list.appendChild(item);
  });
  var btn = byId('skillsBtn'); if(btn) btn.classList.toggle('has', sel.size > 0);
  var c = byId('skillsCount'); if(c) c.textContent = sel.size;
}

function closeAllMenus(){
  document.querySelectorAll('.menu').forEach(function(m){ m.parentNode && m.parentNode.removeChild(m); });
  openMenu = null;
}

function buildMenu(items, anchor, onPick, level, selectedValue){
  var menu = document.createElement('div'); menu.className = 'menu';
  menu.dataset.level = level;
  if(!items || !items.length){ var e = document.createElement('div'); e.className = 'empty'; e.textContent = 'Nenhuma opcao'; menu.appendChild(e); }
  items.forEach(function(it){
    var row = document.createElement('div'); row.className = 'item';
    var lbl = document.createElement('span'); lbl.textContent = it.label;
    row.appendChild(lbl);
    if(it.children && it.children.length){
      var arr = document.createElement('span'); arr.className = 'arrow'; arr.innerHTML = ICONS.caret;
      row.appendChild(arr);
      row.addEventListener('mouseenter', function(){
        document.querySelectorAll('.menu').forEach(function(m){ if(Number(m.dataset.level) > level) m.parentNode && m.parentNode.removeChild(m); });
        Array.prototype.slice.call(menu.querySelectorAll('.item.activeHover')).forEach(function(x){ x.classList.remove('activeHover'); });
        row.classList.add('activeHover');
        var sub = buildMenu(it.children, row, onPick, level + 1, selectedValue);
        positionMenuBeside(sub, row);
      });
      row.addEventListener('click', function(ev){ ev.stopPropagation(); });
    } else {
      if(it.value === selectedValue) row.classList.add('selected');
      row.addEventListener('mouseenter', function(){
        document.querySelectorAll('.menu').forEach(function(m){ if(Number(m.dataset.level) > level) m.parentNode && m.parentNode.removeChild(m); });
      });
      row.addEventListener('click', function(ev){ ev.stopPropagation(); onPick(it.value); closeAllMenus(); });
    }
    menu.appendChild(row);
  });
  document.body.appendChild(menu);
  return menu;
}

function positionMenuAnchor(menu, anchor){
  var r = anchor.getBoundingClientRect();
  var mw = menu.offsetWidth || 220;
  var mh = menu.offsetHeight || 200;
  var top = r.top - mh - 4;
  if(top < 8) top = r.bottom + 4;
  var left = r.left;
  if(left + mw > window.innerWidth - 8) left = Math.max(8, window.innerWidth - mw - 8);
  menu.style.left = left + 'px'; menu.style.top = top + 'px';
}
function positionMenuBeside(menu, anchorRow){
  var r = anchorRow.getBoundingClientRect();
  var mw = menu.offsetWidth || 220;
  var mh = menu.offsetHeight || 200;
  var left = r.right + 2;
  if(left + mw > window.innerWidth - 8) left = Math.max(8, r.left - mw - 2);
  var top = r.top;
  if(top + mh > window.innerHeight - 8) top = Math.max(8, window.innerHeight - mh - 8);
  menu.style.left = left + 'px'; menu.style.top = top + 'px';
}

function openModelMenu(){
  closeAllMenus();
  var anchor = byId('modelChip');
  var models = META.models && META.models.length ? META.models : ['auto'];
  var items = models.map(function(model){ return { label: model, value: model }; });
  var menu = buildMenu(items, anchor, function(value){ post({ type: 'setModel', value: value || 'auto' }); }, 1, META.model || 'auto');
  positionMenuAnchor(menu, anchor);
  openMenu = 'model';
}

function openEffortMenu(){
  closeAllMenus();
  var anchor = byId('effortChip');
  var efforts = META.efforts && META.efforts.length ? META.efforts : [];
  if(!anchor || !efforts.length) return;
  var items = efforts.map(function(effort){ return { label: effort, value: effort }; });
  var menu = buildMenu(items, anchor, function(value){ post({ type: 'setEffort', value: value || 'auto' }); }, 1, META.effort || 'auto');
  positionMenuAnchor(menu, anchor);
  openMenu = 'effort';
}

function openAgentMenu(){
  closeAllMenus();
  var anchor = byId('agentChip');
  var menu = document.createElement('div'); menu.className = 'menu'; menu.dataset.level = 1;
  var importBtn = document.createElement('button');
  importBtn.type = 'button';
  importBtn.className = 'menuAction';
  importBtn.textContent = '+ Importar .md como agente';
  importBtn.addEventListener('click', function(ev){ ev.stopPropagation(); post({ type: 'importAgentFile' }); closeAllMenus(); });
  menu.appendChild(importBtn);
  (META.agents || ['auto']).forEach(function(a){
    var row = document.createElement('div'); row.className = 'item';
    if(a === META.agent) row.classList.add('selected');
    var span = document.createElement('span'); span.textContent = a;
    row.appendChild(span);
    row.addEventListener('click', function(ev){ ev.stopPropagation(); post({ type: 'setAgent', value: a }); closeAllMenus(); });
    menu.appendChild(row);
  });
  document.body.appendChild(menu);
  positionMenuAnchor(menu, anchor);
  openMenu = 'agent';
}

function openSkillsMenu(){
  closeAllMenus();
  var anchor = byId('skillsBtn');
  var menu = document.createElement('div'); menu.className = 'menu'; menu.dataset.level = 1;
  var head = document.createElement('div'); head.className = 'head';
  var title = document.createElement('span'); title.textContent = 'Skills disponiveis';
  var sp = document.createElement('span'); sp.className = 'barSpacer';
  head.appendChild(title); head.appendChild(sp);
  menu.appendChild(head);
  var skills = META.skills || []; var sel = new Set(META.selectedSkills || []);
  if(!skills.length){ var e = document.createElement('div'); e.className = 'empty'; e.textContent = 'Nenhuma skill em .devin/skills'; menu.appendChild(e); }
  var importBtn = document.createElement('button');
  importBtn.type = 'button';
  importBtn.className = 'menuAction';
  importBtn.textContent = '+ Importar .md como skill';
  importBtn.addEventListener('click', function(ev){ ev.stopPropagation(); post({ type: 'importSkillFile' }); });
  menu.appendChild(importBtn);
  skills.forEach(function(name){
    var lab = document.createElement('label'); lab.className = 'check';
    var cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = sel.has(name);
    cb.addEventListener('change', function(ev){ ev.stopPropagation(); post({ type: 'toggleSkill', value: name }); if(cb.checked) sel.add(name); else sel.delete(name); });
    var span = document.createElement('span'); span.textContent = name;
    lab.appendChild(cb); lab.appendChild(span);
    lab.addEventListener('click', function(ev){ ev.stopPropagation(); });
    menu.appendChild(lab);
  });
  document.body.appendChild(menu);
  positionMenuAnchor(menu, anchor);
  openMenu = 'skills';
}

function openToolsMenu(){
  closeAllMenus();
  var anchor = byId('toolsBtn');
  var menu = document.createElement('div'); menu.className = 'menu'; menu.dataset.level = 1;
  var head = document.createElement('div'); head.className = 'head';
  var title = document.createElement('span'); title.textContent = 'Tools disponiveis';
  var sp = document.createElement('span'); sp.className = 'barSpacer';
  head.appendChild(title); head.appendChild(sp);
  menu.appendChild(head);
  var tools = META.tools || []; var sel = new Set(META.selectedTools || []);
  if(!tools.length){ var e = document.createElement('div'); e.className = 'empty'; e.textContent = 'Nenhuma tool em .devin/tools'; menu.appendChild(e); }
  var importBtn = document.createElement('button');
  importBtn.type = 'button';
  importBtn.className = 'menuAction';
  importBtn.textContent = '+ Importar .md como tool';
  importBtn.addEventListener('click', function(ev){ ev.stopPropagation(); post({ type: 'importToolFile' }); closeAllMenus(); });
  menu.appendChild(importBtn);
  tools.forEach(function(name){
    var lab = document.createElement('label'); lab.className = 'check';
    var cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = sel.has(name);
    cb.addEventListener('change', function(ev){ ev.stopPropagation(); post({ type: 'toggleTool', value: name }); if(cb.checked) sel.add(name); else sel.delete(name); });
    var span = document.createElement('span'); span.textContent = name;
    lab.appendChild(cb); lab.appendChild(span);
    lab.addEventListener('click', function(ev){ ev.stopPropagation(); });
    menu.appendChild(lab);
  });
  document.body.appendChild(menu);
  positionMenuAnchor(menu, anchor);
  openMenu = 'tools';
}

var browserPath = '';
var browserMenuEl = null;
var suggestMenuEl = null;
var suggestTrigger = null;
var suggestItems = [];
var suggestIndex = 0;
var slashItems = [
  { label: '/review', desc: 'Revisar git diff atual' },
  { label: '/tests ', desc: 'Planejar/implementar testes para um tema' },
  { label: '/plan ', desc: 'Criar plano tecnico' },
  { label: '/explain ', desc: 'Explicar arquitetura ou trecho' },
  { label: '/security ', desc: 'Revisar riscos de seguranca' },
  { label: '/docs ', desc: 'Gerar documentacao pratica' },
  { label: '/commit-msg', desc: 'Gerar mensagem de commit' }
];
function closeSuggestions(){
  if(suggestMenuEl && suggestMenuEl.parentNode) suggestMenuEl.parentNode.removeChild(suggestMenuEl);
  suggestMenuEl = null; suggestTrigger = null; suggestItems = []; suggestIndex = 0;
}
function promptTrigger(){
  var el = byId('prompt'); if(!el) return null;
  var before = el.value.slice(0, el.selectionStart || 0);
  var slash = before.match(new RegExp('(?:^|\\\\n)(/[^\\\\s]*)$'));
  if(slash) return { type: 'slash', token: slash[1], start: before.length - slash[1].length };
  var at = before.match(new RegExp('(?:^|\\\\s)@([^\\\\s]*)$'));
  if(at) return { type: 'file', token: at[1], start: before.length - at[1].length - 1 };
  return null;
}
function replacePromptRange(start, end, value){
  var el = byId('prompt'); if(!el) return;
  var v = el.value;
  el.value = v.slice(0, start) + value + v.slice(end);
  el.selectionStart = el.selectionEnd = start + value.length;
  el.focus(); updateTokens(); updateSuggestions();
}
function renderSuggestions(items, trigger){
  closeSuggestions();
  if(!items || !items.length) return;
  suggestTrigger = trigger;
  suggestItems = items.slice(0, 12);
  suggestIndex = 0;
  var menu = document.createElement('div'); menu.className = 'suggestMenu';
  function applyActive(){
    Array.prototype.slice.call(menu.querySelectorAll('.suggestItem')).forEach(function(row, idx){ row.classList.toggle('active', idx === suggestIndex); });
  }
  function pickSuggestion(it){
    var el = byId('prompt'); if(!el || !suggestTrigger || !it) return;
    if(suggestTrigger.type === 'slash') replacePromptRange(suggestTrigger.start, el.selectionStart || 0, it.label);
    else {
      replacePromptRange(suggestTrigger.start, el.selectionStart || 0, '@' + it.path + ' ');
      post({ type: 'attachWorkspacePath', path: it.path });
    }
    closeSuggestions();
  }
  suggestItems.forEach(function(it, idx){
    var row = document.createElement('div'); row.className = 'suggestItem';
    var title = document.createElement('div'); title.className = 'title'; title.textContent = it.label;
    var desc = document.createElement('div'); desc.className = 'desc'; desc.textContent = it.desc || it.path || '';
    row.appendChild(title); row.appendChild(desc);
    row.addEventListener('mouseenter', function(){ suggestIndex = idx; applyActive(); });
    row.addEventListener('mousedown', function(ev){
      ev.preventDefault(); ev.stopPropagation();
      pickSuggestion(it);
    });
    menu.appendChild(row);
  });
  document.body.appendChild(menu);
  suggestMenuEl = menu;
  applyActive();
}
function moveSuggestion(delta){
  if(!suggestMenuEl || !suggestItems.length) return false;
  suggestIndex = (suggestIndex + delta + suggestItems.length) % suggestItems.length;
  Array.prototype.slice.call(suggestMenuEl.querySelectorAll('.suggestItem')).forEach(function(row, idx){ row.classList.toggle('active', idx === suggestIndex); });
  return true;
}
function acceptSuggestion(){
  if(!suggestMenuEl || !suggestItems.length) return false;
  var item = suggestItems[suggestIndex] || suggestItems[0];
  var el = byId('prompt'); if(!el || !suggestTrigger || !item) return false;
  if(suggestTrigger.type === 'slash') replacePromptRange(suggestTrigger.start, el.selectionStart || 0, item.label);
  else {
    replacePromptRange(suggestTrigger.start, el.selectionStart || 0, '@' + item.path + ' ');
    post({ type: 'attachWorkspacePath', path: item.path });
  }
  closeSuggestions();
  return true;
}
function updateSuggestions(){
  var trig = promptTrigger();
  if(!trig){ closeSuggestions(); return; }
  if(trig.type === 'slash'){
    var q = trig.token.toLowerCase();
    renderSuggestions(slashItems.filter(function(i){ return i.label.indexOf(q) === 0; }), trig);
  } else {
    post({ type: 'searchWorkspaceFiles', query: trig.token });
  }
}
function openAttachBrowser(){
  closeAllMenus();
  var anchor = byId('attachBtn');
  var menu = document.createElement('div'); menu.className = 'menu browser'; menu.dataset.level = 1;
  browserMenuEl = menu;
  document.body.appendChild(menu);
  positionMenuAnchor(menu, anchor);
  openMenu = 'attach';
  browserPath = '';
  renderBrowserLoading();
  post({ type: 'listWorkspace', path: '' });
}
function renderBrowserLoading(){
  if(!browserMenuEl) return;
  browserMenuEl.innerHTML = '';
  var head = document.createElement('div'); head.className = 'head';
  head.appendChild(document.createTextNode('Carregando...'));
  browserMenuEl.appendChild(head);
}
function fmtSize(n){ if(n>=1048576) return (n/1048576).toFixed(1)+'MB'; if(n>=1024) return (n/1024).toFixed(1)+'KB'; return n+'B'; }
function renderBrowser(payload){
  if(!browserMenuEl || openMenu !== 'attach') return;
  var menu = browserMenuEl;
  menu.innerHTML = '';
  var head = document.createElement('div'); head.className = 'head';
  var crumbs = document.createElement('span'); crumbs.style.flex = '1'; crumbs.style.overflow = 'hidden'; crumbs.style.textOverflow = 'ellipsis'; crumbs.style.whiteSpace = 'nowrap';
  var parts = (payload.path || '').split('/').filter(Boolean);
  var cum = '';
  function crumb(label, p){
    var a = document.createElement('a'); a.textContent = label; a.style.color = 'var(--accent)'; a.style.cursor = 'pointer'; a.style.marginRight = '4px';
    a.addEventListener('click', function(ev){ ev.stopPropagation(); browserPath = p; renderBrowserLoading(); post({ type: 'listWorkspace', path: p }); });
    crumbs.appendChild(a);
  }
  crumb('/', '');
  parts.forEach(function(p, i){ cum = cum ? cum + '/' + p : p; var sep = document.createElement('span'); sep.textContent = '/ '; sep.style.color = 'var(--muted)'; crumbs.appendChild(sep); crumb(p, cum); });
  head.appendChild(crumbs);
  if(payload.path){
    var attachAll = document.createElement('button'); attachAll.textContent = '+ pasta'; attachAll.title = 'Anexar pasta inteira';
    attachAll.addEventListener('click', function(ev){ ev.stopPropagation(); post({ type: 'attachFolder', path: payload.path }); closeAllMenus(); });
    head.appendChild(attachAll);
  }
  var disk = document.createElement('button'); disk.textContent = 'disco...'; disk.title = 'Anexar arquivos do disco (fora do workspace)';
  disk.addEventListener('click', function(ev){ ev.stopPropagation(); closeAllMenus(); post({ type: 'attachFiles' }); });
  head.appendChild(disk);
  menu.appendChild(head);

  if(payload.error){ var e = document.createElement('div'); e.className = 'empty'; e.textContent = payload.error; menu.appendChild(e); return; }
  var entries = payload.entries || [];
  if(payload.path){
    var up = document.createElement('div'); up.className = 'item';
    up.innerHTML = ICONS.caret + '<span style="margin-left:6px">..</span>';
    up.addEventListener('click', function(ev){ ev.stopPropagation(); var newP = parts.slice(0, parts.length - 1).join('/'); browserPath = newP; renderBrowserLoading(); post({ type: 'listWorkspace', path: newP }); });
    menu.appendChild(up);
  }
  if(!entries.length){ var em = document.createElement('div'); em.className = 'empty'; em.textContent = 'Pasta vazia.'; menu.appendChild(em); return; }
  entries.forEach(function(e){
    var row = document.createElement('div'); row.className = 'item browserItem';
    var left = document.createElement('span'); left.style.display = 'inline-flex'; left.style.alignItems = 'center'; left.style.gap = '6px'; left.style.overflow = 'hidden';
    var icoL = document.createElement('span'); icoL.innerHTML = e.isDir ? ICONS.folder : ICONS.file;
    var nmL = document.createElement('span'); nmL.style.overflow='hidden'; nmL.style.textOverflow='ellipsis'; nmL.style.whiteSpace='nowrap'; nmL.textContent = e.name;
    left.appendChild(icoL); left.appendChild(nmL);
    var right = document.createElement('span'); right.style.display = 'inline-flex'; right.style.alignItems = 'center'; right.style.gap = '6px';
    var fullPath = (payload.path ? payload.path + '/' : '') + e.name;
    if(e.isDir){
      var addBtn = document.createElement('button'); addBtn.textContent = '+'; addBtn.title = 'Anexar pasta'; addBtn.className = 'rowBtn';
      addBtn.addEventListener('click', function(ev){ ev.stopPropagation(); post({ type: 'attachFolder', path: fullPath }); closeAllMenus(); });
      right.appendChild(addBtn);
      row.addEventListener('click', function(ev){ ev.stopPropagation(); browserPath = fullPath; renderBrowserLoading(); post({ type: 'listWorkspace', path: fullPath }); });
    } else {
      var sz = document.createElement('span'); sz.style.color = 'var(--muted)'; sz.style.fontSize = '10px'; sz.textContent = fmtSize(e.size || 0);
      right.appendChild(sz);
      row.addEventListener('click', function(ev){ ev.stopPropagation(); post({ type: 'attachWorkspacePath', path: fullPath }); closeAllMenus(); });
    }
    row.appendChild(left); row.appendChild(right);
    menu.appendChild(row);
  });
  if(pendingSelection){
    var hr = document.createElement('div'); hr.className = 'head'; hr.textContent = 'Sugerido';
    menu.appendChild(hr);
    var sel = document.createElement('div'); sel.className = 'item';
    var icoPend = document.createElement('span'); icoPend.innerHTML = ICONS.paperclip;
    var lblPend = document.createElement('span'); lblPend.style.marginLeft = '6px'; lblPend.textContent = pendingSelection.label;
    sel.appendChild(icoPend); sel.appendChild(lblPend);
    sel.addEventListener('click', function(ev){ ev.stopPropagation(); attachedItems.push(pendingSelection); pendingSelection = null; renderContextChips(); updateTokens(); closeAllMenus(); });
    menu.appendChild(sel);
  }
}

function clientError(context, err){
  var msg = err && err.message ? err.message : String(err || 'erro desconhecido');
  try { console.error(context, err); } catch(_){}
  try { post({ type: 'clientError', text: context + ': ' + msg }); } catch(_){}
}

function action(name, element){
  if(name === 'send') return sendPrompt(getPrompt());
  if(name === 'newChat'){ post({ type: 'newChat' }); return; }
  if(name === 'refreshModels') return post({ type: 'refreshModels' });
  if(name === 'review'){ setBusy(true); return post({ type: 'review' }); }
  if(name === 'selection'){ setBusy(true); return post({ type: 'selection' }); }
  if(name === 'starter') return sendPrompt(element.getAttribute('data-prompt') || '');
  if(name === 'toggleHistory'){ if(togglePanel('historyPanel', 'diagnosticsPanel')) post({ type: 'getHistory' }); return; }
  if(name === 'toggleDiagnostics'){ if(togglePanel('diagnosticsPanel', 'historyPanel')) post({ type: 'getDiagnostics' }); return; }
  if(name === 'getDiagnostics') return post({ type: 'getDiagnostics' });
  if(name === 'openSkillsMenu') return openSkillsMenu();
  if(name === 'openToolsMenu') return openToolsMenu();
  if(name === 'clearHistory'){ post({ type: 'clearHistory' }); return; }
  if(name === 'openModelMenu') return openModelMenu();
  if(name === 'openEffortMenu') return openEffortMenu();
  if(name === 'openAgentMenu') return openAgentMenu();
  if(name === 'attachMenu') return post({ type: 'attachMenu' });
  if(name === 'verifyCli') return post({ type: 'verifyCli' });
  if(name === 'cancelRun') return post({ type: 'cancelRun' });
}

document.addEventListener('click', function(e){
  var b = e.target && e.target.closest ? e.target.closest('[data-action]') : null;
  if(!b){ if(!e.target.closest('.menu')) closeAllMenus(); if(!e.target.closest('.suggestMenu')) closeSuggestions(); return; }
  e.preventDefault();
  closeAllMenus();
  try { action(b.getAttribute('data-action'), b); } catch(err){ clientError('acao ' + b.getAttribute('data-action'), err); }
});

var pe = byId('prompt');
if(pe){
  pe.addEventListener('keydown', function(ev){
    if(suggestMenuEl){
      if(ev.key === 'ArrowDown'){ ev.preventDefault(); moveSuggestion(1); return; }
      if(ev.key === 'ArrowUp'){ ev.preventDefault(); moveSuggestion(-1); return; }
      if(ev.key === 'Tab' || (ev.key === 'Enter' && !ev.shiftKey)){ if(acceptSuggestion()){ ev.preventDefault(); return; } }
      if(ev.key === 'Escape'){ ev.preventDefault(); closeSuggestions(); return; }
    }
    if(ev.key === 'Enter' && !ev.shiftKey){ ev.preventDefault(); sendPrompt(getPrompt()); }
  });
  pe.addEventListener('input', function(){ updateTokens(); updateSuggestions(); });
}
var bt = byId('bypassToggle');
if(bt){
  bt.addEventListener('change', function(){ post({ type: 'setBypass', value: !!bt.checked }); });
}

function applyResponsive(){
  var w = window.innerWidth;
  document.body.classList.toggle('narrow', w < 520);
}
window.addEventListener('resize', applyResponsive);
applyResponsive();
window.addEventListener('error', function(ev){ clientError('erro no webview', ev.error || ev.message); });
window.addEventListener('unhandledrejection', function(ev){ clientError('promise rejeitada no webview', ev.reason || 'sem motivo'); });

window.addEventListener('message', function(ev){
  var m = ev.data || {};
  if(m.type === 'meta'){
    if(m.models) META.models = m.models || ['auto'];
    if(m.labels) META.labels = m.labels || META.labels;
    if(m.efforts) META.efforts = m.efforts || [];
    if(m.skills) META.skills = m.skills || []; if(m.selectedSkills) META.selectedSkills = m.selectedSkills || [];
    if(m.tools) META.tools = m.tools || []; if(m.selectedTools) META.selectedTools = m.selectedTools || [];
    if('modelLocked' in m) META.modelLocked = !!m.modelLocked; if('hasMessages' in m) META.hasMessages = !!m.hasMessages;
    if('model' in m) META.model = m.model || 'auto'; if('effort' in m) META.effort = m.effort || 'auto'; if('agent' in m) META.agent = m.agent || 'auto'; if('bypass' in m) META.bypass = !!m.bypass; META.mode = 'resposta-integrada';
    if(m.agents) META.agents = m.agents || ['auto'];
    if('tokensTotal' in m) META.tokensTotal = m.tokensTotal || 0; if('tokensIn' in m) META.tokensIn = m.tokensIn || 0; if('tokensOut' in m) META.tokensOut = m.tokensOut || 0;
    if(m.recentSessions) META.recentSessions = m.recentSessions || [];

    var modelChip = byId('modelChip');
    var modelText = byId('modelChipText');
    if(modelText) modelText.textContent = META.model || META.labels.model || 'Model';
    if(modelChip){ modelChip.disabled = false; modelChip.classList.toggle('has', !!META.model); }
    var effortChip = byId('effortChip');
    var effortText = byId('effortChipText');
    var hasEfforts = !!(META.efforts && META.efforts.length);
    if(effortChip){ effortChip.style.display = hasEfforts ? 'inline-flex' : 'none'; effortChip.classList.toggle('has', META.effort && META.effort !== 'auto'); }
    if(effortText) effortText.textContent = META.effort === 'auto' ? 'Effort' : META.effort;
    var agentText = byId('agentChipText'); if(agentText) agentText.textContent = META.agent === 'auto' ? (META.labels.agent || 'Agent') : META.agent;
    var agentChip = byId('agentChip'); if(agentChip) agentChip.classList.toggle('has', META.agent !== 'auto');
    var bypassToggle = byId('bypassToggle'); if(bypassToggle) bypassToggle.checked = !!META.bypass;
    var bypassChip = byId('bypassChip'); if(bypassChip) bypassChip.classList.toggle('has', !!META.bypass);
    var c = byId('skillsCount'); if(c) c.textContent = (META.selectedSkills || []).length;
    var sb = byId('skillsBtn'); if(sb) sb.classList.toggle('has', (META.selectedSkills || []).length > 0);
    var tc = byId('toolsCount'); if(tc) tc.textContent = (META.selectedTools || []).length;
    var tb = byId('toolsBtn'); if(tb) tb.classList.toggle('has', (META.selectedTools || []).length > 0);

    if(openMenu === 'skills'){ openSkillsMenu(); }
    if(openMenu === 'tools'){ openToolsMenu(); }
    renderRecent();
    updateGate(); updateTokens();
  }
  if(m.type === 'message') addMessage(m.role || 'assistant', m.text || '');
  if(m.type === 'ctxHint'){
    var thread2 = byId('thread');
    if(thread2){
      var rows2 = thread2.querySelectorAll('.msgRow.user');
      var last2 = rows2.length ? rows2[rows2.length - 1] : null;
      if(last2){
        var bubble2 = last2.querySelector('.msg.user');
        var host2 = bubble2 || last2;
        var hint2 = document.createElement('div');
        hint2.className = 'autoCtxHint';
        hint2.textContent = m.text || '';
        host2.appendChild(hint2);
        thread2.scrollTop = thread2.scrollHeight;
      }
    }
  }
  if(m.type === 'busy') setBusy(!!m.value);
  if(m.type === 'insertPrompt') appendPrompt(m.text || '');
  if(m.type === 'history') renderHistory(m.sessions || []);
  if(m.type === 'openHistory'){ renderHistory(m.sessions || []); var hp = byId('historyPanel'); if(hp) hp.classList.add('open'); }
  if(m.type === 'diagnostics') renderDiagnostics(m.diagnostics || null);
  if(m.type === 'clearThread') clearMessages();
  if(m.type === 'selectionAvailable'){ pendingSelection = m.selection || null; renderContextChips(); updateTokens(); }
  if(m.type === 'attachItems'){
    var arr = m.items || [];
    for(var i=0;i<arr.length;i++) attachedItems.push(arr[i]);
    renderContextChips(); updateTokens();
  }
  if(m.type === 'workspaceList'){ renderBrowser(m); }
  if(m.type === 'workspaceFileSuggestions'){
    var trig = promptTrigger();
    if(trig && trig.type === 'file') renderSuggestions((m.files || []).map(function(f){ return { label: '@' + f.label, desc: 'Anexar arquivo do workspace', path: f.path }; }), trig);
  }
});

setBusy(false); updateTokens(); renderContextChips();
post({ type: 'ready' });
})();
</script></body></html>`}};function Yt(t){return t.map(e=>{let a=e.role===c.LanguageModelChatMessageRole&&e.role===1?"User":e.role===2?"Assistant":"User",n=(e.content||[]).filter(o=>o&&typeof o.value=="string").map(o=>o.value).join("");return n?`${a}: ${n}`:""}).filter(Boolean).join(`

`)}function Xt(t){if(!c.lm||typeof c.lm.registerLanguageModelChatProvider!="function"){h("vscode.lm.registerLanguageModelChatProvider indisponivel \u2014 LM provider nao registrado (VS Code < 1.113).");return}let e=new c.EventEmitter;t.subscriptions.push(e),t.subscriptions.push(c.workspace.onDidChangeConfiguration(n=>{n.affectsConfiguration(ce)&&e.fire()}));let a={onDidChangeLanguageModelChatInformation:e.event,provideLanguageModelChatInformation(n,o){let s=Be(),i=s&&s!=="auto"?s:"auto";return[{id:"devin-cli",name:i!=="auto"?`Devin CLI (${i})`:"Devin CLI",family:"devin-cli",version:"1",maxInputTokens:2e5,maxOutputTokens:1e5,capabilities:{toolCalling:!1,imageInput:!1}}]},provideLanguageModelChatResponse(n,o,s,i,r){return new Promise((l,p)=>{if(r.isCancellationRequested){l();return}let g=`lm-${Date.now()}-${Math.random().toString(36).slice(2)}`,y=r.onCancellationRequested(()=>pe(g)),b=Yt(o);h(`LM provider: enviando prompt (${b.length} chars) via Devin CLI`),Fe(b,{sessionId:g}).then(S=>{if(y.dispose(),r.isCancellationRequested){l();return}try{i.report(new c.LanguageModelTextPart(S))}catch{}l()}).catch(S=>{y.dispose(),p(S)})})},provideTokenCount(n,o,s){let i=typeof o=="string"?o:o&&Array.isArray(o.content)?o.content.filter(r=>r&&typeof r.value=="string").map(r=>r.value).join(""):String(o||"");return Promise.resolve(Math.ceil(i.length/4))}};t.subscriptions.push(c.lm.registerLanguageModelChatProvider("devin",a)),h('LM provider "devin" registrado \u2014 Devin CLI disponivel no seletor de agentes do VSCodium.')}async function en(t){I=t,q=c.window.createOutputChannel("Devin Cli Chat"),t.subscriptions.push(q),h(`Extens\xE3o ativando \u2014 VS Code ${c.version}, extens\xE3o ${t.extension.packageJSON.version}`),h(`Plataforma: ${process.platform} ${process.arch}`),h(`Devin CLI path configurado: ${C()}`),h(`Workspace: ${x()||"nenhum"}`),v=new Ee(t),t.subscriptions.push(c.window.registerWebviewViewProvider("devinCliChat.chatView",v,{webviewOptions:{retainContextWhenHidden:!0}})),t.subscriptions.push(c.commands.registerCommand("devinCliChat.abrirPainel",async()=>c.commands.executeCommand("workbench.view.extension.devinCliChat"))),t.subscriptions.push(c.commands.registerCommand("devinCliChat.abrirHistorico",async()=>{await c.commands.executeCommand("workbench.view.extension.devinCliChat"),setTimeout(()=>{v&&v.openHistory()},100)})),t.subscriptions.push(c.commands.registerCommand("devinCliChat.exportarSessaoAtual",async()=>{await c.commands.executeCommand("workbench.view.extension.devinCliChat"),v&&await v.exportSession()})),t.subscriptions.push(c.commands.registerCommand("devinCliChat.novaSessao",()=>Nt(""))),t.subscriptions.push(c.commands.registerCommand("devinCliChat.revisarDiff",async()=>{await c.commands.executeCommand("workbench.view.extension.devinCliChat"),v&&await v.send("Revise o git diff atual com foco em bugs, seguranca, testes, impacto produtivo e rollback.\n\n```diff\n"+Se()+"\n```")})),t.subscriptions.push(c.commands.registerCommand("devinCliChat.enviarSelecao",async()=>{await c.commands.executeCommand("workbench.view.extension.devinCliChat"),v&&await v.send(`Analise o contexto do editor atual.

`+Ce())})),t.subscriptions.push(c.commands.registerCommand("devinCliChat.selecionarModelo",Kt)),t.subscriptions.push(c.commands.registerCommand("devinCliChat.selecionarEffort",Ut)),t.subscriptions.push(c.commands.registerCommand("devinCliChat.definirModeloManual",He)),t.subscriptions.push(c.commands.registerCommand("devinCliChat.atualizarModelos",async()=>{L(),v&&v.refreshMeta();let n=await le();if(n.length){let o=Array.from(new Set([...u().get("modelosDisponiveis")||[],...n]));await u().update("modelosDisponiveis",o,c.ConfigurationTarget.Workspace),L()}v&&v.refreshMeta(),c.window.showInformationMessage(`Modelos atualizados (${R().length} disponiveis).`)})),t.subscriptions.push(c.commands.registerCommand("devinCliChat.selecionarAgente",async()=>{let n="+ Importar arquivo .md como agente",o=await c.window.showQuickPick([n,...ue()],{placeHolder:"Selecione o agente Devin"});if(o){if(o===n){await ht();return}await w("agenteAtual",o)}})),t.subscriptions.push(c.commands.registerCommand("devinCliChat.selecionarSkills",Zt)),t.subscriptions.push(c.commands.registerCommand("devinCliChat.selecionarTools",Jt)),t.subscriptions.push(c.commands.registerCommand("devinCliChat.limparHistorico",async()=>{await c.window.showWarningMessage("Limpar todo o historico de chats?",{modal:!0},"Limpar")==="Limpar"&&(await X([]),v&&v.post({type:"history",sessions:[]}))})),t.subscriptions.push(c.commands.registerCommand("devinCliChat.verificarCli",()=>{q.show(!0),h(`Verificando Devin CLI: ${C()}`),F.execFile(C(),["--version"],{cwd:A(),windowsHide:!0},(n,o,s)=>{if(n)h(`verificarCli ERRO: code=${n.code} msg=${n.message}`),c.window.showErrorMessage(`Falha ao verificar Devin CLI: ${n.message}`);else{let i=(o||s||"ok").trim();h(`verificarCli OK: ${i}`),c.window.showInformationMessage(`Devin CLI encontrado: ${i}`)}})}));let e,a=()=>{e&&clearTimeout(e),e=setTimeout(()=>{v&&v.pushCurrentSelection(!0)},150)};t.subscriptions.push(c.window.onDidChangeTextEditorSelection(a)),t.subscriptions.push(c.window.onDidChangeActiveTextEditor(a)),t.subscriptions.push(c.workspace.onDidChangeConfiguration(n=>{n.affectsConfiguration(ce)&&(L(),Me(),v&&v.refreshMeta())})),Xt(t),Me()}function tn(){for(let t of rt())pe(t)}module.exports={activate:en,deactivate:tn,_internal:{baseArgs:de,fullPrompt:G,runIntegrated:Fe,modelsForUi:R,parseModelsFromText:Ne,effortsForUi:ne,parseEffortSpecFromText:lt,scanAgents:ue,scanSkills:fe,scanTools:me,skillNameFromMarkdownFile:dt,importSkillMarkdownFile:pt,importAgentMarkdownFile:ut,importToolMarkdownFile:_e,loadHistory:B,saveHistory:X,sanitizeHistoryForStorage:vt,trustedConfigValue:_,sanitizeModel:P,sanitizeEffort:V,sanitizePromptText:nt,isSafeModelId:Ae,isSafeEffortId:Ie,cancelIntegratedRun:pe,automaticEditorContext:mt,resolveWorkspacePathSafe:se,registerRunState:De,unregisterRunState:$e,activeRunIds:rt,createNonce:Ye,validateWebviewMessage:Xe,expandSlashCommand:et,exportSessionMarkdown:tt,uiLanguage:ie,tr:Je}};
