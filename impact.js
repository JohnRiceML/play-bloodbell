// Sinew, sparks, ink and Last Toll. No external resources.
window.createBloodbellEffects=function(random){
  'use strict';
  const tau = Math.PI * 2;
  const range = (a,b) => a + random() * (b-a);
  const clamp = x => Math.max(0,Math.min(1,x));
  let ac, master, score, noise, hall, muted = false, nextBeat = 0, beat = 0;
  let music, voice, musicMark, fallback=false, voiceScene;
  function scoreFrame(mode,run,chief,execution,style,cast,form){
    if(voiceScene!==mode){
      voiceScene=mode;
      if(['title','fall','roster','gallery','opponents','refuge','pause','win'].includes(mode))voice?.stop();
    }
    music?.update(mode,run,chief,execution,style,musicMark,cast,form);
    musicMark=null;
  }
  let lastHit=-1, lastCrash=-1, lastAccent=-1;

  // Every voice ends on its own audio clock, including while the game is frozen.
  function envelope(at, duration, level, attack, bus) {
    const g = ac.createGain();
    g.gain.setValueAtTime(0,at);
    g.gain.linearRampToValueAtTime(level,at+attack);
    g.gain.exponentialRampToValueAtTime(.00001,at+duration);
    g.connect(bus);
    return g;
  }
  function tone(at,f,end,duration,level,type='sine',bus=master,attack=.003) {
    const osc = ac.createOscillator();
    osc.type=type;
    osc.frequency.setValueAtTime(f,at);
    osc.frequency.exponentialRampToValueAtTime(end,at+duration*.58);
    osc.connect(envelope(at,duration,level,attack,bus));
    osc.start(at);
    osc.stop(at+duration+.01);
  }
  function hiss(at,f,end,duration,level,q=.65,bus=master,attack=.002) {
    const s=ac.createBufferSource(), filter=ac.createBiquadFilter();
    filter.type='bandpass';
    filter.frequency.setValueAtTime(f,at);
    filter.frequency.exponentialRampToValueAtTime(end,at+duration*.85);
    filter.Q.value=q;
    s.buffer=noise;
    s.loop=true;
    s.connect(filter);
    filter.connect(envelope(at,duration,level,attack,bus));
    s.start(at,random());
    s.stop(at+duration+.01);
  }
  function chime(t,f,v,bus=master) {
    for(const [r,a,d] of [[1,1,3],[2.006,.46,2.4],[2.77,.27,1.8],[4.08,.14,1],[5.39,.09,.68]]) {
      tone(t,f*r,f*r,d,v*a,'sine',bus);
    }
    hiss(t,4300,1200,.12,v,.8,bus);
  }
  function schedule() {
    if(!fallback || muted || !ac || ac.state!=='running')return;
    if(nextBeat<ac.currentTime) nextBeat=ac.currentTime+.025;
    while(nextBeat < ac.currentTime+.27) {
      const t=nextBeat, s=beat%12, m=Math.floor(beat/12)%8;
      const root=[73.42,73.42,77.78,65.41,73.42,73.42,55,61.74][m];
      if(!s){
        for(const [r,v] of [[1,.22],[1.503,.075],[2.004,.04],[.5,.09]]) {
          tone(t,root*r,root*r*.996,5.3,v,'triangle',score,.6);
        }
        hiss(t,180,480,4.2,.11,1.6,score,.8);
      }
      if((s===0 && m%2===0) || (s===9 && m%2===1)) {
        const bell=[293.66,220,311.13,196,293.66,220,146.83,155.56][m];
        chime(t,bell,.053,score);
      }
      const level=(m%2===0?[1,0,0,.36,0,.49,.76,0,.22,0,.6,0]:[.87,0,.34,0,.42,0,.74,0,0,.46,0,.34])[s];
      if(level) {
        const pitch=(!s || s===6)?1:1.55;
        tone(t,142*pitch,49*pitch,.5,.47*level,'sine',score);
        tone(t,236*pitch,76*pitch,.29,.11*level,'triangle',score);
        hiss(t,800,140,.27,.43*level,.7,score);
        if(s===6)hiss(t+.015,2800,1200,.22,.116,.9,score);
      }
      if(s%3===2)hiss(t,5500,2700,.095,.035,.65,score);
      if(s===11 && m%4===3)hiss(t,300,2600,.21,.17,.7,score,.165);
      beat=(beat+1)%96;
      nextBeat+=60/(90*3);
    }
  }
  function unlock(){
    try {
      if(!ac){
        const Audio = window.AudioContext || window.webkitAudioContext;
        if(!Audio)return;
        ac = new Audio({latencyHint:'interactive'});
        // Compress the existing fight effects before adding music, so a crowd
        // hit can't pull down the whole score. A shared safety stage catches peaks.
        const output=ac.createDynamicsCompressor();
        output.threshold.value=-4;output.ratio.value=16;output.knee.value=3;
        output.attack.value=.001;output.release.value=.093;output.connect(ac.destination);
        const limiter = ac.createDynamicsCompressor();
        limiter.threshold.value=-10;
        limiter.knee.value=7;
        limiter.ratio.value=6;
        limiter.attack.value=.003;
        limiter.release.value=.13;
        // Keep narration ducking independent of mute, combat dynamics and fallback gain.
        const musicDuck=ac.createGain(),effectsDuck=ac.createGain();
        musicDuck.connect(output);
        effectsDuck.connect(output);
        const effectsLevel=ac.createGain();
        effectsLevel.gain.value=.66;
        limiter.connect(effectsLevel);effectsLevel.connect(effectsDuck);
        master=ac.createGain();
        master.gain.value=muted?0:.82;
        master.connect(limiter);
        score=ac.createGain();
        score.gain.value=muted?0:1;
        score.connect(musicDuck);
        noise=ac.createBuffer(1,2*ac.sampleRate,ac.sampleRate);
        const arr=noise.getChannelData(0);
        for(let i=0;i<arr.length;i++)arr[i]=range(-1,1);
        if(window.createLastToll&&window.lastTollAudio){
          music=window.createLastToll(ac,score,window.lastTollAudio);
          music.mute(muted);
          music.prepare().catch(err=>{
            console.warn('Last Toll decode failed. Using the synthesized score.',err);
            music=null;useFallback();
          });
        }else useFallback();
        if(window.createBloodbellVoice&&window.bloodbellVoices){
          voice=window.createBloodbellVoice(ac,output,musicDuck,window.bloodbellVoices,effectsDuck);
          voice.mute(muted);
          voice.prepare();
        }
      }
      if(ac.state!=='running')ac.resume().then(schedule).catch(()=>{});
      else schedule();
    }catch(e){ if(!master)ac=null; }
  }
  // Existing synthesized music remains available if MP3 decoding fails.
  function useFallback(){
    if(fallback)return;
    fallback=true;
    score.disconnect();
    score.gain.value=.28;
    score.connect(master);
    const impulse=ac.createBuffer(2,Math.floor(ac.sampleRate*1.34),ac.sampleRate);
    for(let ch=0;ch<2;ch++){
      const a=impulse.getChannelData(ch);
      for(let j=0;j<a.length;j++)a[j]=range(-1,1)*(1-j/a.length)**4;
    }
    hall=ac.createConvolver();
    hall.buffer=impulse;
    const wet=ac.createGain();
    wet.gain.value=.54;
    score.connect(hall);
    hall.connect(wet);
    wet.connect(master);
    setInterval(schedule,100);
    schedule();
  }
  function mute(b){
    muted=!!b;
    if(master)master.gain.setTargetAtTime(muted?0:.82,ac.currentTime,.017);
    if(music){
      score.gain.setTargetAtTime(muted?0:1,ac.currentTime,.017);
      music.mute(muted);
    }
    if(voice)voice.mute(muted);
    if(!muted)schedule();
  }
  function speak(id){if(voice&&!muted)voice.speak(id);}
  // Two ascending notes cue the charge thresholds. Both stay above the
  // sub-bass range reserved for the release, including on laptop speakers.
  function windup(style,tier=1){
    if(!ac||!master||muted)return;
    const t=ac.currentTime,full=tier>=2;
    const root=style==='ox'?146.83:style==='viper'?293.66:220;
    const f=root*(full?2:1.5);
    tone(t,root*(full?1.5:1),f,.143,.17,'triangle',master,.048);
    tone(t+.051,f,f*1.003,full?.34:.22,.145,'sine',master,.018);
    tone(t+.054,f*2,f*2,.131,.062,'sine',master,.013);
    hiss(t,400,full?4120:2300,.168,.27,1.6,master,.071);
  }
  function thunder(style,tier=1){
    if(!ac||!master||muted)return;
    const t=ac.currentTime,full=tier>=2;
    const pitch=style==='ox'?.81:style==='viper'?1.23:1;
    const power=full?1:.72,tail=full?.68:.43;
    // Sharp leading edge, a low rolling pulse and a trailing rush of air.
    tone(t,238*pitch,44,tail*.43,.53*power,'triangle',master,.002);
    tone(t+.019,91*pitch,full?29:41,tail,.63*power);
    tone(t+.049,161*pitch,56,tail*.83,.22*power,'triangle',master,.017);
    hiss(t,5360,1740,.063,.67*power,.72,master,.001);
    hiss(t+.016,1200,112,.24,.46*power,.7);
    for(let j=0;j<(full?7:4);j++){
      const at=t+.017+j*.019+range(0,.009);
      const crack=range(780,1720)*pitch;
      tone(at,crack,149,.049,.105*power,'triangle',master,.001);
      hiss(at,crack*3,521,.068,.266*power,1.23);
    }
    hiss(t+.047,490,2250*pitch,tail*.74,.45*power,.68,master,.085);
    hiss(t+.113,1880*pitch,167,tail*.8,.29*power,.92,master,.062);
  }
  function sound(name){
    if(!ac || !master || muted)return;
    const t=ac.currentTime, p=range(.9,1.12);
    switch(name){
      case 'kiln':
        tone(t,79,266,.24,.11,'triangle');hiss(t,380,2950,.235,.13,1.5);break;
      case 'sunhit':
        tone(t,152,43,.32,.16);hiss(t,3650,160,.22,.21,.88);break;
      case 'faultReady':
        tone(t,72,142,.26,.12);tone(t+.08,111,222,.17,.07,'triangle');break;
      case 'bedrock':
        tone(t,145,32,.58,.18);hiss(t,1900,51,.41,.235,.78);
        for(let i=0;i<5;i++)hiss(t+.04*i,1114+i*221,165,.1,.087,1.2);
        break;
      case 'silkReady':
        tone(t,585,1170,.2,.04,'triangle');tone(t+.066,880,1760,.22,.037);break;
      case 'thread':
        tone(t,461*p,82,.117,.084,'triangle');hiss(t,280,4823,.078,.11,2.2);break;
      case 'webSnap':
        tone(t,649,77,.25,.14,'triangle');hiss(t,6612,370,.28,.21,.94);
        tone(t+.045,170,36,.31,.175);chime(t+.07,775,.032);break;
      case 'solar':
        tone(t,184,32,.49,.19);hiss(t,4150,158,.36,.22,.81);
        tone(t+.043,105,38,.37,.09,'triangle');chime(t+.09,587,.038);
        for(let j=0;j<4;j++)hiss(t+.069*j,2755,221,.12,.063,2);
        break;
      case 'bellBreak':
        chime(t,234,.11);chime(t+.133,352,.071);chime(t+.31,468,.042);break;
      case 'pyreBreak':
        hiss(t,146,2200,.49,.32,1.32);hiss(t+.17,2790,315,.51,.125);break;
      case 'eyeBreak':
        tone(t,92,380,.32,.13,'triangle');hiss(t,167,2164,.41,.17,3);
        tone(t+.28,146,29,.21,.19);break;
      case 'wallBreak':
        hiss(t,500,77,.47,.28);tone(t,122,28,.35,.19);
        for(let i=1;i<=5;i++)hiss(t+i*.057,2110/i,153,.084,.087,1.75);break;
      case 'tableBreak':
        for(let i=1;i<=5;i++)tone(t+i*.048,330/i+100,61,.096,.061,'triangle');
        hiss(t,2580,114,.19,.22,1.17);break;
      case 'woodChip':
        tone(t,256,85,.068,.102,'triangle');hiss(t,2712,246,.082,.105);break;
      case 'nextGrip':
        tone(t+.06,518,1036,.19,.067,'triangle');chime(t+.096,783,.039);break;
      case 'triple':
        tone(t,126,31,.49,.28);hiss(t,2120,107,.17,.29);
        for(let i=0;i<3;i++)chime(t+.09*i,[220,330,554][i],.067);break;
      case 'cascade':
        tone(t,90,29,.58,.24);hiss(t,964,97,.55,.26,.85);
        hiss(t+.13,4100,225,.29,.17,1.29);break;
      case 'chainRupture':
        hiss(t,1890,128,.23,.25);tone(t,183,43,.21,.19);
        for(let i=0;i<4;i++)chime(t+i*.055,334+i*137,.054);break;
      case 'glassRupture':
        hiss(t,7240,1750,.42,.21,1.1);
        for(let i=0;i<9;i++)chime(t+i*.033,990+(i*841)%1900,.038);break;
      case 'shrineFall':
      case 'towerFall':
        tone(t,121,29,.62,.34);hiss(t,1400,73,.67,.25);
        for(let i=0;i<5;i++)hiss(t+.085*i,1780-i*270,81,.19,.1,1.15);
        chime(t+.07,name==='towerFall'?109:517,.106);break;
      case 'boss_launch':
        hiss(t,178,970,.24,.35,.7,master,.043);
        tone(t+.022,147*p,44,.31,.25,'triangle',master,.015);
        hiss(t+.061,2340,358,.34,.26,1.2,master,.069);break;
      case 'boss_catch':
        hiss(t,2700,104,.084,.45);
        tone(t,387*p,102,.115,.19,'triangle');
        tone(t+.028,131*p,63,.205,.34);
        chime(t+.04,587,.053);break;
      case 'boss_body':
        // Dry knock, low body weight and the short, uneven spray behind it.
        tone(t,198*p,53,.215,.36,'triangle');hiss(t,1890,133,.098,.38,1.26);
        for(let i=0;i<4;i++){
          const at=t+.013+i*.019;
          hiss(at,1770*p+i*265,244,.085,.155,1.61);
          tone(at,376*p+i*107,134,.077,.095)
        }
        break;
      case 'boss_wall':
      case 'boss_slam':{
        const wall=name==='boss_wall';
        tone(t,wall?142:93,31,.5,.27);
        hiss(t+.026,wall?2030:835,135,.315,.27,.84);
        for(let i=0;i<5;i++){
          const at=t+.043+i*.039;
          hiss(at,(wall?3160:1980)*p-i*226,117,.128,.165,1.4);
          tone(at,248*p+i*27,70,.102,.066,'triangle')
        }
        break
      }

      case 'link':
        tone(t,292,440,.16,.11,'triangle');
        tone(t+.057,550,880,.23,.093,'sine');
        hiss(t+.044,2660,460,.084,.16,1.2);break;
      case 'whirl':
        hiss(t,121,960,.39,.48,1.74,master,.118);
        tone(t,150,56,.29,.16,'triangle');break;
      case 'clasp':
        hiss(t,1250,189,.16,.27,2.3);
        tone(t+.073,148,55,.26,.21,'triangle');break;
      case 'collision':
        tone(t,108,27,.38,.35);
        for(let j=0;j<5;j++){
          const a=t+.012+j*.023;
          hiss(a,2900*p,405,.086,.19,1.5);
          tone(a,347*p,65,.12,.099,'triangle')
        }
        tone(t+.087,54,29,.34,.14,'sine');break;
      case 'oxTheme':
        tone(t,134,31,.44,.25,'triangle');hiss(t,280,64,.38,.19);break;
      case 'exileTheme':
        chime(t,318,.081);chime(t+.13,476,.052);break;
      case 'viperTheme':
        hiss(t,700,4600,.29,.099,2);tone(t,390,1010,.16,.038,'triangle');break;
      case 'fangBeat':
        hiss(t,5940,1310,.14,.15);tone(t,473,87,.094,.077,'triangle');break;
      case 'stoneBeat':
        tone(t,151,29,.26,.28);hiss(t,646,80,.16,.21);break;
      case 'tollBeat':
        chime(t,272,.05);tone(t,174,48,.18,.15);break;
      case 'oxFinish':
        tone(t,117,26,.62,.31);hiss(t+.06,419,79,.53,.21);break;
      case 'exileFinish':
        chime(t,212,.086);chime(t+.17,318,.06);tone(t,142,36,.41,.21);break;
      case 'viperFinish':
        hiss(t,5120,230,.34,.16);tone(t,284,43,.27,.24,'triangle');break;
      case 'timber':
        for(let i=0;i<7;i++){
          const u=t+i*.022+range(0,.015);
          tone(u,range(201,500),range(58,143),.089,.115,'triangle');
          hiss(u,range(1300,3700),497,.084,.18,2.6)
        }
        tone(t+.06,105,28,.32,.26);break;
      case 'plunge':
        hiss(t,2610,118,.58,.41,1.12,master,.073);
        tone(t+.035,370,41,.52,.16,'triangle',master,.055);break;
      case 'abyss':
        tone(t,81,23,.51,.32);hiss(t,451,75,.39,.5,.9);
        tone(t+.12,67,21,.65,.16);break;
      case 'dash':
        hiss(t,2350,150,.35,.59,.7,master,.033);
        tone(t,270,39,.26,.2,'triangle');
        break;
      case 'swing':
        hiss(t,580*p,2630*p,.146,.43,1.5,master,.055);
        hiss(t+.031,830,220,.19,.34,1.25,master,.026);
        break;
      // The paired poses are already at contact. Use a short attack
      // and leave space for the next catch and the final crush.
      case 'oxContact':
        tone(t,149*p,43,.195,.61);
        hiss(t,1220,137,.119,.64,.72);
        tone(t+.006,361,73,.082,.24,'triangle');
        break;
      case 'exileContact':
        tone(t,221*p,55,.134,.49);
        hiss(t,3680*p,290,.085,.78,.8);
        tone(t+.003,966,155,.032,.18,'triangle');
        break;
      case 'viperContact':
        tone(t,310*p,72,.096,.36,'triangle');
        hiss(t,5660*p,610,.068,.67,1.05);
        break;
      case 'heavy':
        hiss(t,140,900,.33,.62,.94,master,.176);
        tone(t,68,230,.32,.21,'triangle',master,.16);
        break;
      case 'spike':
        hiss(t,440,2600,.29,.73,1.4,master,.123);
        hiss(t+.095,2630,175,.21,.61,.65,master,.066);
        tone(t,88,191,.26,.24,'triangle',master,.118);
        break;
      case 'lift':
      case 'uppercut':
        tone(t,64,281,.247,.24,'triangle',master,.09);
        hiss(t,260,1740,.26,.48,.81,master,.105);
        break;
      case 'hook':
        hiss(t,410,2130,.18,.66,.68,master,.083);
        tone(t,118,54,.185,.27,'triangle',master,.064);
        break;
      case 'flurry':
        hiss(t,830*p,3810*p,.102,.47,1.18,master,.032);
        hiss(t+.04,1740*p,380,.11,.27,1);
        break;
      case 'hurt':
        // The main hit already supplies the impact. Layer only the fighter's grunt.
        tone(t+.01,156*p,61,.35,.185,'sawtooth',master,.027);
        tone(t+.021,161*p,68,.39,.15,'triangle',master,.042);
        hiss(t+.012,630,200,.44,.45,1.1);
        break;
      case 'hit':
      case 'crush':
      case 'kill': {
        const huge=name==='kill', big=huge || name==='crush';
        // Multiple victims of one swing share the low end, keeping the attack crisp.
        if(t-lastHit<.014){
          hiss(t+.013,3200*p,210,.14,.35,.83);
          if(huge)tone(t+.04,212,40,.21,.13,'triangle');
          break;
        }
        lastHit=t;
        // Body, leather snap, bone cracks and wet spatter have different delays.
        tone(t,big?156*p:225*p,big?32:53,big?.43:.216,.81);
        tone(t,337*p,64,big?.255:.15,.37,'triangle');
        tone(t+.007,big?923:1410,147,.035,.19,'triangle',master,.001);
        hiss(t,1980*p,330,.109,.86,.63);
        hiss(t+.009,460,90,big?.38:.245,.72,.58);
        hiss(t+.003,6900,3100,.043,.39,.7);
        if(big) {
          tone(t+.041,97,35,.53,.52);
          hiss(t+.082,280,116,.33,.36,.8);
          hiss(t+.026,3300,840,.22,.43,1.1);
          for(let i=0;i<(huge?5:2);i++){
            const a=t+.017+i*.028+range(0,.013);
            tone(a,range(420,790),130,.053,.11,'triangle');
            hiss(a,2300,1150,.055,.34);
          }
        }
        for(let i=0;i<(huge?14:big?8:4);i++){
          const a=t+.04+random()*(huge?.285:.124);
          hiss(a,range(700,1800),range(130,550),range(.042,.13),.28,2);
        }
        if(huge){
          tone(t+.01,125,61,.35,.185,'sawtooth',master,.027);
          tone(t+.021,129,68,.39,.15,'triangle',master,.042);
          hiss(t+.012,630,200,.44,.45,1.1);
        }
        if(huge)chime(t+.038,123.47,.089);
        break;
      }
      case 'step': hiss(t,320*p,127,.113,.18); break;
      case 'jump':
        hiss(t,210,1200,.24,.38,.76,master,.042);
        tone(t,152,74,.167,.15);
        break;
      case 'boon':
        [440,659.25,880].forEach((n,i)=>chime(t+i*.081,n,.09)); break;
      case 'bell': chime(t,146.83,.26);tone(t,138,44,.61,.43);break;
      case 'banked':
        chime(t,659.25,.083);chime(t+.072,987.77,.05);hiss(t,5600,2100,.06,.043);break;
      case 'overture':
        tone(t,132,30,.39,.31);hiss(t,160,5200,.44,.21);chime(t,369,.092);
        tone(t+.355,97,36,.22,.23);break;
      case 'awaken':
        [196,294,392,587].forEach((n,i)=>chime(t+.056*i,n,.081));break;
      case 'lastChord':
        [98,146,196].forEach(n=>tone(t,n,n*2,.64,.11,'triangle'));
        hiss(t,350,6200,.53,.2);tone(t+.67,128,28,.5,.24);break;
      case 'ox1':
        tone(t,84,166,.44,.26,'triangle');hiss(t,270,2450,.67,.19);break;
      case 'ox2':
        for(let i=0;i<6;i++)tone(t+i*.094,125,34,.142,.26);hiss(t,120,1200,.59,.27);break;
      case 'ox3':
        for(let i=0;i<4;i++){hiss(t+i*.25,870,120,.26,.29);tone(t+i*.25,183,67,.23,.13,'triangle')}break;
      case 'exile1':
        tone(t,99,540,.49,.17,'triangle');hiss(t,1000,6900,.45,.15);break;
      case 'exile2':
        [164,246,329,493].forEach((f,i)=>chime(t+.155*i,f,.083));break;
      case 'exile3':
        chime(t,196,.19);chime(t+.1,293.66,.15);chime(t+.31,392,.11);break;
      case 'viper1':
        for(let i=0;i<7;i++)tone(t+.05*i,880-i*58,245,.22,.062,'triangle');break;
            case 'ironLock':
        hiss(t,3400,341,.083,.28);chime(t,274,.091);tone(t,141,42,.21,.21);break;
      case 'forgeDrop':
        tone(t,158,29,.48,.45);tone(t+.028,84,34,.63,.27,'triangle');
        hiss(t,3340,127,.27,.48);chime(t+.053,96,.16);
        for(let j=1;j<5;j++)hiss(t+.057*j,1800+j*530,554,.077,.135/j);
        break;
      case 'forge0':case 'forge1':case 'forge2':case 'forge3':{
        const j=Number(name.at(-1));
        tone(t,218+j*63,48,.15,.18,'triangle');hiss(t,1210+j*744,364,.102,.24);
        chime(t,324+j*83,.051);break
      }
      case 'vent':
        hiss(t,421,6724,.124,.215);hiss(t+.068,5600,541,.357,.21);
        tone(t,197,662,.147,.075,'triangle');break;

      case 'viper2':
        hiss(t,241,6410,.31,.19);tone(t,182,708,.32,.086,'triangle');break;
      case 'blink0':case 'blink1':case 'blink2':case 'blink3':{
        const f=[395,526,665,790][Number(name.at(-1))];
        tone(t,f*2,f,.085,.094,'triangle');hiss(t,6730,520,.095,.19);
        tone(t+.016,105,48,.091,.16);break
      }
      case 'orchidHush':
        hiss(t,5120,230,.135,.12);chime(t,1054,.052);break;
      case 'orchidRend':
        tone(t,147,34,.46,.33);tone(t+.06,86,27,.38,.15,'triangle');
        hiss(t,6873,136,.32,.35);chime(t+.12,528,.102);chime(t+.22,789,.079);break;
      case 'sunBrand':
        chime(t,789,.035);chime(t+.028,1184,.031);break;

      case 'viper3':
        hiss(t,329,6000,.42,.14);hiss(t+.41,5800,169,.44,.21);tone(t,133,580,.52,.11);break;

      case 'fatalBlow':{
        tone(t,110,24,.82,.48,'sine',master,.002);
        tone(t,168,42,.26,.24,'triangle',master,.001);
        hiss(t,4400,920,.068,.34,1.35,master,.001);
        tone(t+.008,690,145,.058,.15,'triangle',master,.001);
        hiss(t+.012,2600,210,.14,.22,.75,master,.002);
        hiss(t+.028,220,1480,.115,.17,2.4,master,.088);
        const bellAt=t+.095, f0=73.42;
        for(const [r,a,d,sag] of [[1.0,.28,3.1,.997],[1.189,.18,2.6,.996],[2.006,.16,2.2,1.0],[2.756,.10,1.65,1.0],[4.07,.065,1.15,1.0]]){
          tone(bellAt,f0*r,f0*r*sag,d,a,'sine',master,.003);
        }
        tone(bellAt,f0*1.004,f0*1.001,2.4,.075,'sine',master,.008);
        hiss(bellAt,3400,680,.14,.21,1.15,master,.002);
        tone(bellAt,293.66,146.83,.11,.11,'triangle',master,.002);
        break;
      }
      case 'oxFall':{
        tone(t,92,23,.76,.34,'sine',master,.004);
        for(let i=0;i<5;i++){
          const at=t+.015+i*.042+range(0,.012);
          hiss(at,range(950,2100),range(95,210),.12,.16-i*.018,1.35,master,.002);
          tone(at,range(145,240),range(42,68),.085,.11,'triangle',master,.002);
        }
        for(const [f,a,d] of [[185,.16,.46],[292,.13,.38],[473,.09,.27],[719,.055,.18]]){
          tone(t+.018,f,f*.985,d,a,'triangle',master,.002);
        }
        hiss(t+.018,3200,740,.14,.18,2.6,master,.001);
        tone(t+.14,214,178,.22,.095,'triangle',master,.003);
        tone(t+.14,518,492,.15,.05,'sine',master,.002);
        tone(t+.06,52,26,.84,.26,'sine',master,.07);
        hiss(t+.04,190,58,.78,.28,.75,master,.055);
        break;
      }
      case 'exileFall':{
        tone(t,128,34,.46,.24,'sine',master,.003);
        for(const [f,a,d,off] of [[146.83,.16,1.35,.025],[220,.11,1.15,.035],[293.66,.085,.95,.055],[349.23,.055,.82,.19]]){
          tone(t+off,f,f*.994,d,a,'sine',master,.014);
        }
        chime(t+.04,220,.062);
        hiss(t+.035,1650,145,.74,.27,.92,master,.065);
        hiss(t+.11,680,92,.68,.19,1.65,master,.09);
        tone(t+.05,195,58,.54,.10,'triangle',master,.045);
        for(let i=0;i<7;i++){
          const at=t+.09+i*.072+range(0,.028);
          hiss(at,range(3400,6800),range(1400,2600),.036,range(.055,.105),3.4,master,.001);
          tone(at,range(980,2150),range(420,820),.028,.038,'triangle',master,.001);
        }
        break;
      }
      case 'viperFall':{
        tone(t,162,39,.32,.22,'triangle',master,.002);
        hiss(t,6400,1180,.28,.24,2.8,master,.003);
        hiss(t+.065,3900,340,.42,.16,1.5,master,.025);
        for(const [off,f0,f1,dur,lvl] of [[.045,880,220,.34,.11],[.125,659.25,293.66,.29,.095],[.215,523.25,220,.28,.085],[.315,392,174.61,.31,.08],[.43,293.66,146.83,.38,.075]]){
          const at=t+off;
          tone(at,f0,f1,dur,lvl,'sawtooth',master,.002);
          tone(at,f0*1.006,f1*.995,dur*1.15,lvl*.75,'triangle',master,.002);
          hiss(at,f0*3.2,f1*2.4,.048,lvl*1.1,2.6,master,.001);
        }
        break;
      }
      case 'lastPulse':{
        tone(t,68,38,.21,.42,'sine',master,.012);
        hiss(t,140,58,.13,.16,1.2,master,.014);
        tone(t+.195,58,30,.27,.35,'sine',master,.011);
        hiss(t+.195,118,48,.14,.12,1.3,master,.012);
        hiss(t+.08,460,5200,.50,.17,2.2,master,.44);
        tone(t+.11,440,880,.47,.075,'sine',master,.41);
        tone(t+.14,698.46,1174.66,.44,.055,'sine',master,.38);
        tone(t+.17,880,1760,.41,.038,'triangle',master,.35);
        break;
      }
      case 'ashBreak':{
        tone(t,104,29,.62,.32,'sine',master,.003);
        chime(t,146.83,.135);chime(t+.075,293.66,.085);
        tone(t+.02,174.61,173.8,1.45,.075,'sine',master,.012);
        hiss(t,7600,2100,.095,.28,1.4,master,.001);
        for(let i=0;i<9;i++){
          const at=t+.012+i*.042+range(0,.024),cf=range(1480,4600);
          tone(at,cf,cf*range(.72,.92),.045+range(0,.035),.048*(1-i*.07),'triangle',master,.001);
          hiss(at,cf*1.7,cf*.45,.055,.11*(1-i*.06),3.6,master,.001);
        }
        hiss(t+.05,320,3400,1.28,.25,.85,master,.24);
        hiss(t+.18,1200,5400,1.16,.13,1.85,master,.31);
        break;
      }
      case 'defeat':{
        for(const [off,n,v] of [[0,146.83,.105],[.42,138.59,.092],[.88,110,.088],[1.4,73.42,.125]])chime(t+off,n,v);
        tone(t+1.4,73.42,73.1,2.8,.085,'sine',master,.012);
        tone(t+1.42,87.31,86.9,2.2,.048,'sine',master,.018);
        hiss(t,860,120,1.85,.16,.95,master,.18);
        break;
      }
      case 'win':
        [146.83,220,293.66,349.23,440,587.33].forEach((n,i)=>chime(t+i*.145,n,.15)); break;
    }
  }

  const particles=[], flashes=[], pools=[], accents=[];
  const crimson=['#650e22','#a40e21','#c61429','#ef2631','#910715'];
  function oval(c,x,y,w,h,fill,angle=0) {
    c.fillStyle=fill;
    c.beginPath();c.ellipse(x,y,w,h,angle,0,tau);c.fill();
  }
  function poly(c,points,fill){
    c.fillStyle=fill;
    c.beginPath();c.moveTo(points[0],points[1]);
    for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
    c.closePath();c.fill();
  }
  function add(k,x,y,vx,vy,g,size,life,col,floor=800){
    const b={k,x,y,vx,vy,g,size,life,col,floor,age:0,angle:random()*tau,spin:range(-13,13)};
    particles.push(b);
    return b;
  }
  function cap(){
    if(particles.length>430)particles.splice(0,particles.length-430);
    if(accents.length>12)accents.splice(0,accents.length-12);
    if(flashes.length>12)flashes.splice(0,flashes.length-12);
  }
  function dust(x,y,dir=1) {
    for(let i=0;i<9;i++){
      add('dust',x+range(-12,12),y+range(-6,3),-dir*range(38,214),range(-97,-32),-20,
        range(3,12),range(.19,.42),i%3?'#ae9480':'#f4cb89');
    }
    for(let i=0;i<6;i++){
      add('chip',x,y,-dir*range(40,296),range(-143,-28),613,range(1,4),range(.16,.31),'#30232b');
    }
  }
  // Height, speed and a shared floor plane keep debris bound to its target's lane.
  function hit(x,y,dir=1,power=1,kill=false,floorY=y+60){
    const p=Math.max(1,Math.min(power,3)), intensity=p+(kill?1:0);
    sound(kill?'kill':p>=2?'crush':'hit');
    const rays=[];
    for(let i=0;i<13;i++)rays.push([i*tau/13+range(-.15,.15),range(.39,1.36),range(.032,.166)]);
    flashes.push({x,y,dir,rays,age:0,life:.085+intensity*.018,size:30+intensity*11});
    const floor=Math.min(670,Math.max(408,floorY));
    for(let i=0;i<8+intensity*5;i++){
      const speed=range(82,340+intensity*62);
      const a=range(-1.23,.37), d=random()<.19?-dir:dir;
      const drop=add('blood',x+range(-8,8),y+range(-10,10),d*speed*Math.cos(a),speed*Math.sin(a)-range(19,103),
        range(975,1330),range(1.35,3.8)+intensity*.35,1.65,crimson[i%5],floor+range(-12,15));
      if(i<intensity){
        drop.vx=dir*range(310,415+intensity*95);drop.vy=range(-420,-115);
        drop.size+=1.65;drop.jet=true;
      }
    }
    for(let i=0;i<7+intensity*3;i++){
      const a=random()*tau,s=range(165,624);
      add('spark',x,y,Math.cos(a)*s,Math.sin(a)*s-50,517,range(.94,2.25),
        range(.13,.324),i%2?'#ff9938':'#fff6c6');
    }
    if(kill || p>=3){
      for(let i=0;i<(kill?13:4);i++){
        add('chunk',x,y,dir*range(-223,413),range(-532,-139),1110,range(3,9),
          1.83,i%4===0?'#f4d59f':crimson[i%5],floor+range(-14,11));
      }
    }
    cap();
  }
  // A lift leaves a rising crescent. Further air contacts climb a minor pentatonic scale.
  function launch(x,y,dir=1){
    accents.push({kind:'lift',x,y,dir,age:0,life:.27});
    for(let i=0;i<10;i++){
      add('spark',x+range(-20,20),y+24,dir*range(0,188),range(-585,-325),924,
        range(1.7,3),range(.21,.43),i%3?'#fff2ae':'#f1751c');
    }
    if(ac && !muted && ac.currentTime-lastAccent>.025){
      const t=lastAccent=ac.currentTime;
      tone(t+.016,98,392,.244,.19,'triangle',master,.021);
      hiss(t+.028,340,2850,.29,.3,1.42,master,.06);
      tone(t+.044,293.66,147,.18,.19);
    }
    cap();
  }
  function juggle(x,y,dir=1,count=1){
    const n=Math.max(1,Math.min(6,Math.round(count)));
    accents.push({kind:'juggle',x,y,dir,n,age:0,life:.175+n*.009});
    if(ac && !muted && ac.currentTime-lastAccent>.025){
      const t=lastAccent=ac.currentTime;
      const f=[293.66,349.23,392,440,523.25,587.33][n-1];
      tone(t+.023,f,f*.994,.29,.139,'triangle');
      tone(t+.025,f*2.014,f*2,.176,.068);
      hiss(t+.03,4400,1350,.09,.28);
    }
    cap();
  }
  function crash(x,y,dir=1,power=2,kill=false){
    const p=Math.min(3,Math.max(1,power)),scale=.58+.20*p+(kill?.15:0);
    const fissures=[];
    for(let i=0;i<9;i++){
      const a=i*tau/9+range(-.18,.18),r=range(54,148);
      const dx=Math.cos(a)*r,dy=Math.sin(a)*r*.37;
      fissures.push([dx,dy,dx*.52+range(-10,10),dy*.49+range(-8,8)]);
    }
    accents.push({kind:'crash',x,y,dir,scale,fissures,age:0,life:.66});
    // Keep one elongated smear at the contact. Spray and stone follow separate trajectories.
    pools.push({x,y,a:range(-.09,.09),r:26*scale,age:0,skid:dir*range(52,102)*scale});
    for(let side of [-1,1]){
      const impulse=scale*(side===dir?1.17:.83);
      for(let i=0;i<3+2*p;i++){
        add('dust',x+side*range(5,57),y,side*range(230,660)*impulse,range(-113,-36),8,
          range(7,16)*scale,range(.2,.48),i%2?'#fbc182':'#a08870');
        const stone=add('stone',x+side*range(2,37),y-2,side*range(74,315)*impulse,range(-453,-129)*scale,
          1310,range(2,7)*scale,1.34,i%3?'#4b4c52':'#726054',y+range(-12,12));
        stone.spin*=1.65;
      }
      for(let i=0;i<4+p*2+(kill?4:0);i++){
        const d=add('blood',x+range(-10,10),y-4,side*range(96,554)*impulse,
          range(-236,-38)*scale,1370,range(1.65,4.2)*scale,1,crimson[i%5],y+range(-9,13));
        d.jet=i===0;
      }
    }
    if(ac && !muted && ac.currentTime-lastCrash>.045){
      const t=lastCrash=ac.currentTime;
      // The stone slap precedes the resonant hit and a short scatter of rubble.
      hiss(t,780,148,.19,.66*scale,.56);
      tone(t,119/scale,32,.57,.69*scale);
      tone(t+.027,204,48,.32,.28,'triangle');
      hiss(t+.034,248,103,.52,.57*scale,.72);
      tone(t+.093,63,39,.45,.24*scale);
      for(let j=0;j<3+p*2;j++){
        const at=t+.05+range(0,.292);
        hiss(at,range(1310,3900),350,.084,.15,.91);
        tone(at,range(298,606),113,.041,.072,'triangle');
      }
    }
    cap();
  }
  const edgeTints={ox:'#ff7230',exile:'#ffca55',viper:'#57ffcf'};
  // Coordinates are in the floor plane, matching the combat hit ellipse.
  const slamWaves=[];
  function slamWave(x,y,rx,ry,style,power=2){
    const col=edgeTints[style]||'#ffbb6b';
    // Keep the original center cracks, but replace the generic crash ring.
    const crash=accents.find(a=>a.kind==='crash'&&!a.age&&a.x===x&&a.y===y);
    if(crash)crash.wave=true;
    if(slamWaves.length>=5)slamWaves.shift();
    slamWaves.push({x,y,rx,ry,col,power,t:0,life:.36+.029*power,style});
    if(power===3){
      for(let j=0;j<12;j++){
        const a=j*tau/12+range(-.125,.125),d=range(.32,.73);
        const px=x+rx*d*Math.cos(a),py=y+ry*d*Math.sin(a);
        add('stone',px,py-3,Math.cos(a)*range(96,210),range(-290,-170),1310,
          range(2,5),.91,j%3?'#463943':'#74605b',py);
      }
      if(ac&&!muted){
        const t=ac.currentTime;
        tone(t+.063,style==='ox'?94:129,28,.36,.36);
        hiss(t+.067,1050,203,.27,.36,.59);
      }
    }
  }
  function slamArt(c){
    for(const a of slamWaves){
      const t=a.t/a.life,u=clamp(t*1.85);
      const d=.075+.925*(1-(1-u)**2.3),alpha=1-t*t;
      const viper=a.style==='viper',ox=a.style==='ox';
      c.save();c.translate(a.x,a.y);
      // A luminous pressure ridge, followed by broken scuffs and a thin rim.
      c.globalAlpha=alpha*.16;oval(c,0,0,d*a.rx,d*a.ry,a.col);
      c.globalAlpha=alpha*.81;
      c.lineWidth=(6+a.power*2)*(1-t);c.strokeStyle=a.col;
      c.beginPath();c.ellipse(0,0,d*a.rx,d*a.ry,0,0,tau);c.stroke();
      c.globalAlpha=alpha;c.lineWidth=1.2+(1-t)*1.7;c.strokeStyle='#fff6c9';
      c.beginPath();c.ellipse(0,0,d*a.rx+2,d*a.ry+2,0,0,tau);c.stroke();
      const count=ox?20:viper?15:12;
      for(let j=0;j<count;j++){
        const angle=tau*j/count+(viper?.27*u:0),cx=Math.cos(angle),cy=Math.sin(angle);
        const x=a.rx*cx*d,y=a.ry*cy*d,h=(ox?36:viper?26:31)*(1-t)*(.74+.25*Math.sin(j*13))*a.power*.44;
        const w=ox?12:8,f=viper?33:0;
        c.globalAlpha=alpha*.91;
        poly(c,[x-w*cy,y+3*cx,x+h*cx-f*cy,y-h*(.78-.28*cy)+f*cx*.36,x+w*cy,y-3*cx,x+cx*3,y-6],a.col);
        poly(c,[x-4*cy,y+cx,x+h*cx*.72-f*cy*.75,y-h*(.61-.2*cy)+f*cx*.26,x+3*cy,y-cx],j%3?'#ffe9a6':'#fff7dc');
      }
      if(!ox){
        c.lineWidth=(1-t)*3;c.strokeStyle=a.col;
        const r=viper?d*.82:(.93-.58*u);
        for(let j=0;j<4;j++){
          const start=tau*(j*.25+.09*t);
          c.beginPath();c.ellipse(0,0,r*a.rx,r*a.ry,0,start,start+1.22);c.stroke();
        }
      }
      c.restore()
    }
  }
  function grip(x,y,dir,style){
    if(!musicMark)musicMark='grip';
    const col=edgeTints[style];
    accents.push({kind:'grip',x,y,dir,col,age:0,life:.17});
    for(let i=0;i<8;i++){
      const a=tau*i/8,dx=Math.cos(a),dy=Math.sin(a);
      add('spark',x+57*dx,y+57*dy,-445*dx,-445*dy,0,2.8,.112,i%2?col:'#fff8d7')
    }
    if(ac&&!muted){
      const t=ac.currentTime;
      hiss(t,3200,560,.113,.62,.72);
      tone(t,360,67,.116,.44,'triangle');
      tone(t+.024,155,54,.184,.46);
      hiss(t+.038,650,190,.132,.58,1.6);
      tone(t+.046,style==='ox'?190:style==='viper'?470:320,704,.124,.118,'triangle')
    }
    cap()
  }
  function toss(x,y,dir,style,slam=false,lift=false){
    const col=edgeTints[style],angle=slam?1.34:lift?-1.11:-.22;
    accents.push({kind:'toss',x,y,dir,col,angle,age:0,life:slam?.136:.23});
    for(let i=0;i<13;i++){
      const a=angle+range(-.59,.59),v=range(215,710);
      add('spark',x+range(-12,12),y+range(-14,14),dir*Math.cos(a)*v,Math.sin(a)*v,235,
        range(1.4,3.1),range(.083,slam?.128:.29),i%3?col:'#ffefb0')
    }
    if(ac&&!muted){
      const t=ac.currentTime;
      hiss(t,slam?1880:340,slam?130:2830,.25,.76,.9,master,.044);
      tone(t,style==='ox'?93:162,lift?328:49,.246,.38,'triangle',master,.022);
      hiss(t+.022,590,93,.23,.51,1.25);
      if(!slam)hiss(t+.046,3100,620,.285,.41,.9,master,.051)
    }
    cap()
  }
  // The mask, gauntlets and boots use the exact bones from the defeated rig.
  const pieces=[], ribbons=[], shocks=[], streams=[];
  function spray(x,y,floor,dir,power=1){
    const count=5+Math.round(power*3);
    for(let i=0;i<count;i++){
      const d=i%5?dir:-dir;
      const b=add('blood',x+range(-8,8),y+range(-6,6),d*range(68,295+power*86),range(-127-power*82,52),range(930,1340),range(2,4.8)+power*.32,1.64,crimson[i%5],floor+range(-11,11));
      b.jet=i%3!==1
    }
    cap()
  }
  function ribbon(x,y,u,v,dir,final,throwStyle){
    if(ribbons.length>45)ribbons.shift();
    ribbons.push({x,y,u,v,dir,final,throwStyle,t:0})
  }
  function shock(x,y,r,n){
    shocks.push({x,y,r,n,t:0});sound('crush')
  }
  // The execution clock calls these cues as the pose passes each contact.
  // The setup should leave the hands and the victim's silhouette uncovered.
  const stainsOnWall=[],strands=[];
  function execution(x,y,floor,dir,style,route,phase){
    if(phase==='break'||phase==='hit'&&musicMark!=='break')musicMark=phase;
    const ox=style==='ox',viper=style==='viper',wall=route==='wall',air=route==='air';
    const low=air||route==='ground',col=edgeTints[style];
    const angle=wall?(ox?-.08:viper?.29:-.17):
      low?(viper&&!air?-.1:air?1.35:1.54):ox?-.31:viper?0:-1.29;
    if(phase==='wind'){
      accents.push({kind:'focus',x,y,dir,col,age:0,life:.23});
      if(ac&&!muted){
        const t=ac.currentTime,f=ox?74:viper?221:146;
        tone(t,f*.52,f*1.8,.29,.24,'triangle',master,.18);
        hiss(t,240,ox?1050:viper?4900:2600,.29,.56,1.54,master,.178);
        tone(t+.016,f,f*.56,.18,.17);
      }
      cap();return
    }
    if(phase==='hit'){
      const a=air?-1.05:wall?-.13:angle;
      accents.push({kind:'toss',x,y,dir,col,angle:a,age:0,life:.14});
      for(let j=0;j<15;j++){
        const side=j%5?1:-1,th=a+range(-.83,.83),v=range(155,517);
        add('spark',x,y,side*dir*Math.cos(th)*v,side*Math.sin(th)*v,417,range(1.5,2.9),range(.12,.22),j%2?col:'#fff7d2')
      }
      spray(x,y,floor,wall?-dir:dir,1.3);
      sound(ox?'crush':'hit');
      if(ac&&!muted){
        const t=ac.currentTime;
        hiss(t+.079,294,2450,.235,.52,1.28,master,.165);
        if(viper||(!ox&&wall)){
          tone(t+.075,288,65,.125,.32,'triangle');
          hiss(t+.075,3100,461,.123,.67,.9)
        }
      }
      cap();return
    }
    if(phase!=='break')return;
    accents.push({kind:'finish',x,y,dir,col,style,route,angle,age:0,life:ox?.32:.28});
    if(wall){
      // The spray sticks at the edge. Each rivulet runs to the same lane.
      const side=x>640?1:-1,edge=side>0?1280:0,drops=[];
      for(let j=0;j<34;j++){
        const dx=range(0,100),py=Math.min(floor-12,y+range(-158,89)*(1-.005*dx));
        drops.push({x:dx,y:py,r:range(1.3,9.5),wait:range(.1,.8),len:Math.min(floor-py,range(47,243))})
      }
      stainsOnWall.push({edge,side,y,floor,drops,t:0});
      if(stainsOnWall.length>4)stainsOnWall.shift();
      for(let i=0;i<19;i++)add('stone',x+side*12,y+range(-72,47),-side*range(104,468),range(-465,113),
        1200,range(2,10),1.51,i%2?'#433b45':'#7e6b60',floor+range(-13,8))
    }
    if(low){
      const fissures=[];
      for(let j=0;j<11;j++){
        const a=tau*j/11+range(-.13,.13),r=range(82,158),dx=Math.cos(a)*r,dy=Math.sin(a)*r*.32;
        fissures.push([dx,dy,dx*.57+range(-13,13),dy*.43+range(-9,9)])
      }
      accents.push({kind:'crash',x,y:floor,dir,scale:air?1.43:1.17,fissures,age:0,life:.52});
      for(const sign of [-1,1]){
        pools.push({x,y:floor,r:39,a:.14*sign,age:0,skid:sign*(air?208:147)});
        for(let j=0;j<12;j++){
          add('stone',x+sign*range(5,93),floor-4,sign*range(120,530),range(air?-626:-420,-117),1370,
            range(3,9),1.53,j%3?'#39303d':'#887359',floor+range(-14,12))
        }
      }
    }
    // Each strand is a short chain of ballistic segments. Differential launch
    // speeds stretch the strands before they fold and skid along the floor.
    for(let j=0;j<(ox?6:5);j++){
      const side=wall?(x>640?-1:1):low?(j%2?-1:1):j===0?-dir:dir;
      let theta=wall?range(-1.47,.19):low?range(-1.12,-.24):angle+range(-.57,.23);
      if(j===1&&low)theta=-1.38;
      const v=range(507,779)*(air?1.13:1),nodes=[],z=floor+range(-16,18);
      const size=range(4.5,8.8)*(ox?1.13:1);
      for(let k=0;k<7;k++){
        const speed=v*(.34+k*.11),u=theta+.054*Math.sin(.84*k+j*2.7);
        nodes.push({x,y,dx:side*Math.cos(u)*speed,dy:Math.sin(u)*speed-62,
          r:size*range(.5,1.13)*(k===6?1.34:1),b:0});
      }
      strands.push({nodes,floor:z,t:0})
    }
    if(strands.length>14)strands.splice(0,strands.length-14);
    if(ac&&!muted){
      // Leave the low impact to fatal(). Stone, breaking bone and fabric
      // have different lengths, followed by a delayed shower of wet debris.
      const t=ac.currentTime;
      hiss(t,wall?4800:low?1960:3400,320,.13,.81,.72);
      tone(t,ox?524:viper?1430:991,86,.078,.32,'triangle',master,.001);
      if(air)hiss(t+.036,170,79,.62,.68,.7);
      if(wall||low)for(let j=0;j<8;j++){
        const u=t+.01+j*.037+range(0,.024);
        tone(u,range(374,810),185,.06,.112,'triangle');
        hiss(u,range(1900,4700),624,.106,.22,.84)
      }
      if(viper){
        hiss(t+.013,7110,830,.21,.54,1.87);
        hiss(t+.11,4790,390,.27,.37,1.28)
      }else if(ox){
        tone(t+.065,92,31,.46,.46);
        hiss(t+.047,1034,104,.187,.59,1.2)
      }else{
        tone(t+.012,174,586,.214,.172,'triangle');
        tone(t+.021,350,881,.24,.095)
      }
      for(let i=0;i<8;i++){
        const u=t+.236+range(.01,.55);
        tone(u,range(440,830),range(115,263),.081,.082,'triangle');
        hiss(u,range(810,2140),320,.088,.205,2.36)
      }
    }
    cap()
  }
  function goreStep(dt){
    for(let i=stainsOnWall.length-1;i>=0;i--){
      const stain=stainsOnWall[i];
      if((stain.t+=dt)>6.7){stainsOnWall.splice(i,1);continue}
      for(const d of stain.drops){
        if(d.fell||stain.t<d.wait+1.3)continue;
        d.fell=true;const x=stain.edge-stain.side*d.x;
        add('blood',x,d.y+d.len,range(-14,14),65,911,d.r*.46,.95,'#a4081c',stain.floor);
      }
    }
    const drag=Math.exp(-1.16*dt);
    for(let i=strands.length-1;i>=0;i--){
      const s=strands[i];
      if((s.t+=dt)>1.63){strands.splice(i,1);continue}
      for(const n of s.nodes){
        if(n.b>=2)continue;
        n.dy+=1270*dt;n.dx*=drag;n.x+=n.dx*dt;n.y+=n.dy*dt;
        if(n.x<4||n.x>1276){n.x=Math.min(1276,Math.max(4,n.x));n.dx*=-.58}
        if(n.y>=s.floor&&n.dy>0){
          n.b++;n.y=s.floor;
          pools.push({x:n.x,y:s.floor,r:n.r*1.3,age:0,a:range(-.15,.15),skid:n.dx*.12});
          n.dy*=-.245;n.dx*=.56;
          if(n.b===1&&n.r>6)add('blood',n.x,n.y-1,n.dx,n.dy*1.3,1150,n.r*.51,.87,'#bc1327',s.floor+3)
        }
      }
    }
  }
  function strandArt(c){
    for(const s of strands){
      c.globalAlpha=clamp((1.63-s.t)*3)*clamp(s.t*21);
      for(let j=1;j<s.nodes.length;j++){
        const a=s.nodes[j-1],b=s.nodes[j];
        if(a.b===2&&b.b===2)continue;
        const dx=b.x-a.x,dy=b.y-a.y,m=Math.hypot(dx,dy);
        if(m<.5)continue;
        const r=Math.min(a.r,b.r)*clamp(1-m*.014);
        if(r>.34){
          const x=dy*r/m,y=-dx*r/m;
          // Fluid narrows at the middle of a long arc just before it separates.
          const sag=Math.min(m*.12,9),u=a.x+dx*.56,v=a.y+dy*.56+sag;
          poly(c,[a.x-x,a.y-y,a.x+x,a.y+y,u+.33*x,v+.33*y,b.x+x,b.y+y,b.x-x,b.y-y,u-.35*x,v-.35*y],'#720920');
          poly(c,[a.x-.63*x,a.y-.63*y,u-.23*x,v-.23*y,b.x-.55*x,b.y-.55*y,b.x+.2*x,b.y+.2*y,u+.11*x,v+.11*y,a.x+.37*x,a.y+.37*y],'#d82035')
        }
        const angle=Math.atan2(dy,dx);
        oval(c,b.x,b.y,b.r*1.49,b.r*.77,'#680819',angle);
        oval(c,b.x,b.y-.16*b.r,b.r*1.23,b.r*.53,j%2?'#a4102a':'#d52436',angle);
        oval(c,b.x-.31*b.r,b.y-.43*b.r,b.r*.29,b.r*.115,'#ff7b5c')
      }
    }
  }
  function wallArt(c){
    for(const s of stainsOnWall){
      c.save();c.translate(s.edge,0);c.scale(-s.side,1);c.globalAlpha=clamp(6.7-s.t)*.91;
      oval(c,0,s.y,62,71,'#4d0818');
      oval(c,7,s.y-8,40,76,'#801023',.22);
      for(let i=0;i<s.drops.length;i++){
        const b=s.drops[i];
        const h=b.r*.39,w=b.x,d=clamp((s.t-b.wait)/1.3),tip=b.y+b.len*d*d;
        if(i%3===0){
          poly(c,[0,s.y-11,w,b.y-b.r*.3,w+3,b.y,w,b.y+b.r*.31,0,s.y+29],'#640b1e');
          poly(c,[0,s.y,w+5,b.y-b.r*.15,w,b.y+b.r*.15,0,s.y+14],'#9f1328')
        }
        oval(c,w*1.24,Math.min(s.floor,b.y+7),h*.65,h*.87,'#61091b');
        oval(c,w,b.y,b.r,b.r*.81,'#9d0d22');
        poly(c,[w-h,b.y,w+h,b.y,w+.47*h,tip,w-.47*h,tip],'#6e081c');
        oval(c,w,tip,h,h*1.5,'#a80f21');
        oval(c,w-.23*h,tip-.27*h,h*.35,h*.48,'#ec443b')
      }
      c.restore()
    }
  }
  function fatal(a,dir,style,feed,drop,carry=null){
    const x=a.x,y=a.y-a.z-(drop?26:62);
    const wall=a.route==='wall',low=a.route==='ground'||a.route==='air';
    const side=wall?(x>640?-1:1):dir;
    const model={kind:a.kind,role35:a.role35,variant:a.variant,rush:a.rush,phase:a.phase||1,seed:a.seed,state:'idle',progress:0};
    for(let i=0;i<5;i++){
      let part=['head','hand','hand','boot','boot'][i],s=i%2?-1:1;
      pieces.push({model:{...model,part},x:x+range(-15,15),y:y+(i===0?-37:i>2?28:0),angle:0,
       vx:(i===0||wall?side:s)*range(120,style==='viper'?520:376)*(low?1.33:1),vy:i===0?-(style==='exile'?706:565):range(-535,-196),
       spin:range(4.5,13)*s,dir,age:0,floor:a.y+range(-10,15),bounces:0,rest:false})
    }
    if(carry){
      // The same five body pieces inherit the throw. Hard landings
      // spread fragments along the floor while a lift carries them up.
      for(const [i,b] of pieces.slice(-5).entries()){
        b.vx+=carry.drive+(i-2)*carry.fall*143;
        b.vy*=1-.52*carry.fall;
        b.spin+=carry.drive*.016
      }
    }
    if(a.scenery){
      const out=x>640?-1:1;
      for(const [i,b] of pieces.slice(-5).entries()){
        const n=i-2;b.trap=a.fixture;b.ox=x;b.oy=y;
        if(a.scenery==='rubble'&&(a.kind==='abbess'||a.kind==='boss')){
          b.vx=n*202+out*154;b.vy=-(i===0?778:394+83*i);b.spin*=1.65
        }else if(b.trap==='bell'){
          b.vx=out*(604+77*i);b.vy=-219-84*i;b.spin*=1.38
        }else if(b.trap==='pyre'){
          b.vx=n*106;b.vy=-709-85*(i%3);b.spin*=1.48
        }else if(b.trap==='eye'){
          b.vx=n*289+107;b.vy=-293-i*131
        }else if(wall){
          b.vx=out*(style==='ox'?689-i*55:style==='exile'?331+61*i:219+66*i);
          b.vy=style==='viper'?-750+88*i:b.vy
        }else if(style==='ox'){
          b.vx=117*n*2.3;b.vy*=(i===0?1.15:.73)
        }else if(style==='viper')b.vy*=1.22;
      }
    }
    if(pieces.length>28)pieces.splice(0,pieces.length-28);
    spray(x,y,a.y,dir,4);spray(x,y,a.y,-dir,3);
    const up=wall?-.62:low?-1.57:style==='exile'?-1.56:style==='ox'?-1.36:-.69;
    for(let j=0;j<7;j++){
      const angle=up+(j-3)*(wall?.26:low?.48:.43)+range(-.18,.18);
      const speed=range(340,670);
      for(let k=0;k<7;k++){
        let v=speed*(.51+k*.086),ang=angle+range(-.042,.042);
        let b=add('blood',x,y,side*Math.cos(ang)*v,Math.sin(ang)*v,1110,range(3.3,6.1)*(1.4-k*.10),1.7,crimson[(k+j)%5],a.y+range(-10,12));
        b.jet=true
      }
    }
    for(let i=0;i<24;i++){
      const b=add('chunk',x,y,range(-480,480),range(-535,-60),1190,range(4,12),1.9,i%7?'#a81227':'#ffe1a1',a.y+range(-19,20));b.spin*=1.6
    }
    pools.push({x,y:a.y,r:48,a:range(-.1,.1),age:0,skid:side*99+(carry?.drive||0)*.35});
    if(feed){
      // The burst follows the fighter's strongest motion. Ox spreads low,
      // the Exile drives upward and Viper tears across the target's lane.
      if(!a.route)accents.push({kind:'execute',x,y,dir,style,age:0,life:.34});
      if(style==='ox'){
        for(const side of [-1,1])pools.push({x,y:a.y,r:27,a:side*.1,age:0,skid:side*177});
      }
      const fan=carry?.low?-.34:style==='viper'?-.21:style==='exile'?-1.57:-.85;
      for(let j=0;j<14;j++){
        const angle=fan+range(-.24,.24),v=range(420,816),sign=style==='ox'&&j%2?-1:1;
        const b=add('blood',x+range(-8,8),y+range(-8,8),side*sign*v*Math.cos(angle)+(carry?.drive||0),v*Math.sin(angle),
          1290,range(2.4,5.1),1.65,crimson[j%5],a.y+range(-15,15));
        b.jet=true
      }
      for(let i=0;i<8;i++)streams.push({x:x+range(-25,25),y:y+range(-30,30),t:-i*.026,side:range(-140,140),h:range(104,215)});
    }
    if(ac&&!muted){
      const t=ac.currentTime;
      tone(t,97,23,.65,.69);tone(t+.013,172,39,.39,.23,'triangle');
      hiss(t,2100,150,.28,.53,.8);hiss(t+.066,930,75,.51,.6,1.4);
      for(let i=0;i<11;i++){
        const u=t+.025+i*.029;
        hiss(u,range(420,2400),190,.09,.28,2.1);
        tone(u,range(162,340),84,.051,.104,'triangle')
      }
      if(feed)chime(t+.08,style==='ox'?98:style==='exile'?146.83:196,.082)
    }
    cap()
  }
  function killMark(x,y,dir=1,style='exile',boss=false,shattered=false){
    const d=dir<0?-1:1,col=style==='ox'?'#ff9752':style==='viper'?'#74ebc2':'#ffcf74';
    const angle=(d>0?-.32:Math.PI+.32)+range(-.14,.14);
    accents.push({kind:'killRing',x,y,dir:d,col,angle,scale:boss?1.48:shattered?1.15:.92,age:0,life:boss?.34:.24});
    const count=boss?22:shattered?14:8;
    for(let i=0;i<count;i++){
      const m=add('cinder',x+range(-42,42),y+range(-26,26),d*range(18,95)+range(-45,45),range(-145,-48),
        -range(95,165),range(1.6,3.4)*(boss?1.25:1),range(.55,1.12),i%3===0?'#f6ebd4':i%2?'#f2c464':col,y+180);
      m.sway=range(20,42);
    }
    cap();
  }
function cantorpart38(c){c.save();c.lineJoin='round';c.lineCap='round';c.beginPath();c.moveTo(0,-10);c.quadraticCurveTo(4.8,-5,4.2,2.5);c.lineTo(2.4,7.5);c.lineTo(0,10);c.lineTo(-2.8,7);c.lineTo(-4.4,1.8);c.quadraticCurveTo(-4.8,-5,0,-10);c.closePath();var g=c.createLinearGradient(-4,-10,4,10);g.addColorStop(0,'#e9d5ff');g.addColorStop(0.45,'#38bdf8');g.addColorStop(1,'#1e3a8a');c.fillStyle=g;c.fill();c.save();c.clip();c.fillStyle='rgba(30,58,138,0.45)';c.beginPath();c.moveTo(0,-10);c.lineTo(5,-2);c.lineTo(4,10);c.lineTo(0,10);c.closePath();c.fill();c.fillStyle='rgba(240,249,255,0.45)';c.beginPath();c.moveTo(-4,-3);c.lineTo(2,-7);c.lineTo(3,-4.5);c.lineTo(-4,0.5);c.closePath();c.fill();c.strokeStyle='#b45309';c.lineWidth=1.8;c.beginPath();c.moveTo(0,-10);c.lineTo(0,10);c.moveTo(-3.8,-0.5);c.quadraticCurveTo(-1.5,-4.5,0,-6);c.quadraticCurveTo(1.5,-4.5,3.8,-0.5);c.stroke();c.strokeStyle='#fde047';c.lineWidth=0.8;c.stroke();c.restore();c.strokeStyle='#0f172a';c.lineWidth=1.35;c.stroke();c.fillStyle='#fff';c.beginPath();c.moveTo(-2,-5.8);c.lineTo(-1.5,-4.3);c.lineTo(0,-3.8);c.lineTo(-1.5,-3.3);c.lineTo(-2,-1.8);c.lineTo(-2.5,-3.3);c.lineTo(-4,-3.8);c.lineTo(-2.5,-4.3);c.closePath();c.fill();c.restore();}

function wardenpart38(c){c.save();c.rotate(-0.45);c.lineJoin='round';c.lineCap='round';c.beginPath();c.moveTo(-5,-6);c.lineTo(4,-6);c.arc(4,0,6,-1.57,0.75);c.lineTo(6.5,2.2);c.lineTo(8.2,4.5);c.lineTo(4,6);c.lineTo(-5,6);c.arc(-5,0,6,1.57,4.71);c.closePath();c.moveTo(-4,-2.4);c.lineTo(3.5,-2.4);c.arc(3.5,0,2.4,-1.57,1.57);c.lineTo(-4,2.4);c.arc(-4,0,2.4,1.57,4.71);c.closePath();c.fillStyle='#2a3036';c.fill('evenodd');c.strokeStyle='#0d1014';c.lineWidth=1.6;c.stroke();c.beginPath();c.moveTo(-4.5,-4.3);c.lineTo(3.5,-4.3);c.arc(3.5,0,4.3,-1.57,0.45);c.moveTo(3.2,4.3);c.lineTo(-4.5,4.3);c.arc(-4.5,0,4.3,1.57,4.71);c.strokeStyle='#3f7d65';c.lineWidth=1.35;c.stroke();const r=[[-6,-3.3],[4.5,-3.6],[-6,3.3]];for(let i=0;i<3;i++){const[x,y]=r[i];c.beginPath();c.arc(x,y,1.45,0,6.28);c.fillStyle='#c46d3b';c.fill();c.strokeStyle='#0d1014';c.lineWidth=0.9;c.stroke();c.fillStyle='#ffe0b2';c.fillRect(x-0.6,y-0.7,0.6,0.6);}c.beginPath();c.moveTo(-7.8,-2.2);c.lineTo(-5.2,-4.7);c.moveTo(-2.5,-4.7);c.lineTo(2.2,-4.7);c.moveTo(6.6,2.4);c.lineTo(8.1,4.3);c.strokeStyle='#e2f1ff';c.lineWidth=0.9;c.stroke();c.restore();}

function houndpart38(c){c.save();c.lineJoin='round';c.lineCap='round';c.strokeStyle='#0d1b12';c.lineWidth=1.6;c.fillStyle='#7ae519';c.beginPath();c.moveTo(-1,1);c.lineTo(4,-1);c.lineTo(3,-3);c.lineTo(7,-2);c.lineTo(6,-4);c.lineTo(10,-1);c.lineTo(7,3);c.lineTo(8,5);c.lineTo(4,5);c.lineTo(5,7);c.lineTo(0,5);c.closePath();c.fill();c.stroke();c.beginPath();c.moveTo(0,2);c.lineTo(7,1);c.lineWidth=1;c.stroke();c.fillStyle='#c81d25';c.lineWidth=1.7;c.beginPath();c.moveTo(-9,6);c.quadraticCurveTo(-4,3,-1,0);c.lineTo(-4,-5);c.lineTo(1,-2);c.quadraticCurveTo(5,-5,8,-8);c.lineTo(9,-5);c.quadraticCurveTo(5,-2,2,1);c.lineTo(4,5);c.lineTo(-1,3);c.quadraticCurveTo(-5,6,-8,9);c.closePath();c.fill();c.stroke();c.strokeStyle='#ff8fa3';c.lineWidth=1.1;c.beginPath();c.moveTo(-7,6);c.quadraticCurveTo(-3,3,0,0);c.moveTo(2,-2);c.lineTo(7,-6);c.stroke();c.fillStyle='#e9ff70';c.beginPath();c.arc(6,0,1.1,0,6.28);c.fill();c.restore();}

function gildpart38(c){c.save();c.lineJoin="round";c.lineCap="round";c.beginPath();c.arc(0,0,10,0,6.283);c.fillStyle="#d99429";c.fill();c.lineWidth=1.6;c.strokeStyle="#1e102b";c.stroke();c.beginPath();c.arc(0,0,8.2,0,6.283);c.fillStyle="#f7c954";c.fill();c.lineWidth=1.2;c.strokeStyle="#8a4b12";c.setLineDash([2,1.6]);c.stroke();c.setLineDash([]);c.beginPath();c.arc(0,0,6.4,0,6.283);c.fillStyle="#4c2370";c.fill();c.lineWidth=1;c.strokeStyle="#1e102b";c.stroke();c.beginPath();c.moveTo(0,-5);c.lineTo(3.8,0);c.lineTo(0,5);c.lineTo(-3.8,0);c.closePath();c.fillStyle="#d91e48";c.fill();c.beginPath();c.moveTo(0,-5);c.lineTo(3.8,0);c.lineTo(0,5);c.closePath();c.fillStyle="#8a1135";c.fill();c.beginPath();c.moveTo(0,-5);c.lineTo(3.8,0);c.lineTo(0,5);c.lineTo(-3.8,0);c.closePath();c.lineWidth=1.1;c.strokeStyle="#1e102b";c.stroke();c.fillStyle="#ff8aa4";c.beginPath();c.moveTo(0,-3.2);c.lineTo(-1.7,0);c.lineTo(0,-0.6);c.closePath();c.fill();c.strokeStyle="#fff6d6";c.lineWidth=1.1;c.beginPath();c.arc(0,0,8.1,3.5,4.3);c.stroke();c.fillStyle="#ffffff";c.beginPath();c.arc(-4.8,-4.8,1.1,0,6.283);c.fill();c.restore();}
  const broken38={cantor:cantorpart38,warden:wardenpart38,hound:houndpart38,gild:gildpart38};
// Armor pieces move independently from the rig fragments so the intact
  // mask remains legible on its own arc. Sparks fade before the first bounce.
  const armorBits38=[];
  function breakArmor38(id,x,y,floor,dir,style,final,down){
    const count=final?(id==='gild'?36:27):5;
    const lift=style==='exile'?1.12:style==='viper'?.87:1;
    const power=final?1:.68;
    for(let i=0;i<count;i++){
      const side=i%2?dir:-dir;
      const speed=range(138,down?594:415)*power;
      const vy=range(-480,down?-127:54)*lift*power;
      armorBits38.push({id,x:x+range(-10,10),y:y+range(-14,6),
        floor:floor+range(-12,18),vx:side*speed,vy,
        spin:range(6,19)*side,angle:range(0,tau),age:0,size:range(.43,1.12)*power,
        hit:0})
    }
    if(armorBits38.length>68)armorBits38.splice(0,armorBits38.length-68);
    if(ac&&!muted){
      const t=ac.currentTime,f={cantor:1046.5,warden:146.83,hound:220,gild:783.99}[id];
      for(let i=0;i<(final?6:2);i++){
        const pitch=f*[1,1.498,1.26,1.89,2.0,2.52][i],at=t+.035+i*.032;
        tone(at,pitch,pitch*(id==='hound'?.36:.93),.26,.036*(1-i*.1),id==='warden'?'triangle':'sine')
      }
    }
  }
  function guardTone41(key,style,final){
    const heavy=style==='ox',hot=style==='exile';
    if(ac&&!muted){
      const f={r:622,s:392,b:147,m:554,glass:1109,wolf:247,sexton:185,moth:831}[key];
      const t=ac.currentTime;
      for(let i=0;i<(final?4:2);i++){
        const h=f*[1,1.498,2.24,3.05][i],at=t+.018+i*.023;
        tone(at,h,h*.84,key==='sexton'?.59:.23,.044*(1-i*.18),i?'sine':'triangle')
      }
      if(final)tone(t+.034,heavy?77:hot?142:240,41,.24,.132,'triangle')
    }
  }
  function tickArmor38(dt){
    for(let i=armorBits38.length-1;i>=0;i--){
      const b=armorBits38[i];b.age+=dt;
      if(b.age>3.2){armorBits38.splice(i,1);continue}
      if(b.hit>=3)continue;
      b.vy+=1115*dt;b.x+=dt*b.vx;b.y+=dt*b.vy;b.angle+=b.spin*dt;
      if(b.x<19||b.x>1261){b.vx*=-.42;b.x=Math.max(19,Math.min(1261,b.x))}
      if(b.y>=b.floor&&b.vy>0){
        b.hit++;b.y=b.floor;b.vy*=-.39;b.vx*=.54;b.spin*=-.58;
        if(b.hit===1&&b.size>.9)add('spark',b.x,b.y,b.vx*.35,-115,480,2.5,.17,'#fff0a7')
      }
    }
  }
  function scatterArmor38(c,ground){
    for(const b of armorBits38){
      if(ground!==(b.hit>=3))continue;
      c.save();c.translate(b.x,b.y);c.rotate(b.angle);
      c.globalAlpha=clamp((3.2-b.age)*1.75);
      const coin=b.id==='gild'&&b.hit<3;
      c.scale(b.size,coin?b.size*(.17+.83*Math.abs(Math.cos(9*b.age+b.angle))):b.size);
      broken38[b.id](c);c.restore()
    }
  }
  function brutalStep(dt){
    tickArmor38(dt);
    goreStep(dt);
    for(let i=pieces.length-1;i>=0;i--){
      const b=pieces[i];b.age+=dt;
      if(b.age>4.6){pieces.splice(i,1);continue}
      if(b.rest)continue;
      if(b.trap==='eye'&&b.age<.56){
        // Pull the burst back through the center, then release the orbit.
        const dx=b.ox-b.x,dy=b.oy-b.y-54;
        b.vx+=(dx*62-dy*19-2*b.vx)*dt;
        b.vy+=(dy*62+dx*19-2*b.vy-1350)*dt
      }
      if(b.trap&&b.age<.62&&Math.floor(b.age*24)!==Math.floor((b.age-dt)*24)){
        const fire=b.trap==='pyre';
        add('spark',b.x,b.y,-b.vx*.17,fire?-148:-b.vy*.13,fire?-145:410,range(1.2,3.5),.23,fire?'#ff932f':b.trap==='eye'?'#dd91ff':'#77ffe6')
      }
      b.vy+=1350*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.angle+=b.spin*dt;
      if(b.x<19||b.x>1261){b.vx*=-.48;b.x=Math.max(19,Math.min(1261,b.x))}
      if(b.age<.6&&Math.floor(b.age*32)!==Math.floor((b.age-dt)*32)){
        add('blood',b.x,b.y,b.vx*.45,b.vy*.48,1020,range(2,4.4),1.4,crimson[b.bounces%5],b.floor+12)
      }
      if(b.y>=b.floor&&b.vy>0){
        b.y=b.floor;b.bounces++;b.vy*=-.38;b.vx*=.54;b.spin*=-.57;
        pools.push({x:b.x,y:b.floor+6,r:11+b.bounces,a:0,age:0,skid:b.vx*.29});
        if(b.bounces===1)spray(b.x,b.y,b.floor+10,Math.sign(b.vx),.45);
        if(b.bounces>=3||Math.abs(b.vy)<78)b.rest=true
      }
    }
    for(let set of [ribbons,shocks,streams])for(let i=set.length-1;i>=0;i--){
      if((set[i].t+=dt)>(set===ribbons?.22:set===streams?.52:.35))set.splice(i,1)
    }
  }
  function rubble(c,ground){
    scatterArmor38(c,ground);
    for(const b of pieces){
      if(ground!==b.rest)continue;
      c.save();c.globalAlpha=clamp((4.6-b.age)*1.8);c.translate(b.x,b.y);c.rotate(b.angle);c.scale(b.dir,1);
      drawFighter(c,b.model,0);c.restore()
    }
  }
  function violence(c,hero){
    c.save();
    strandArt(c);
    for(const b of ribbons){
      let k=1-b.t/.22,s=b.final?18:10;
      c.globalAlpha=k;
      if(b.throwStyle){
        const tint=edgeTints[b.throwStyle];
        for(let i=-1;i<=1;i++){
          let offset=i*23,h=(i===0?5:3)*k,tail=b.x-b.dir*(i?57:99)*k;
          poly(c,[tail,b.y+offset*1.35,b.x,b.y+offset-h,b.u,b.v+offset,b.x,b.y+offset+h],
            i===1?'#ff2942':i===-1?tint:'#ffe4ad')
        }
        continue
      }
      for(let i=-1;i<=1;i++)poly(c,[b.x-85*b.dir*k,b.y+i*26,b.u,b.v+i*12-s*k,b.u+18*b.dir,b.v+i*12,b.u,b.v+i*12+s*k],i===0?'#fff5c7':i===1?'#71ffcd':'#ef1a45')
    }
    for(const s of shocks){
      const q=s.t/.35,d=Math.sqrt(q);c.globalAlpha=1-q;
      for(let i=0;i<22;i++){
        const a=i*tau/22,x=s.x+s.r*Math.cos(a)*d,y=s.y+s.r*Math.sin(a)*.29*d;
        const h=(26+s.n*21+Math.sin(i*17)*29)*(1-q);
        poly(c,[x-15,y,x+Math.cos(a)*h*.72,y-h,x+12,y,x,y-7],i%3?'#df2b22':'#ffad43');
        poly(c,[x-6,y,x+Math.cos(a)*h*.55,y-h*.72,x+6,y],'#ffe499')
      }
    }
    if(hero)for(const s of streams){
      if(s.t<0)continue;
      for(let j=0;j<6;j++){
        const t=clamp(s.t/.47-j*.026),w=Math.sin(t*Math.PI);
        const x=s.x+(hero.x-s.x)*t+w*s.side,y=s.y+(hero.y-hero.z-70-s.y)*t-w*s.h;
        c.globalAlpha=(1-j*.14)*clamp(w*4);
        oval(c,x,y,6-j*.68,6-j*.68,j===0?'#ffddb2':'#ff1d3f')
      }
    }
    c.restore()
  }
  function update(dt){
    brutalStep(dt);
    for(let i=slamWaves.length-1;i>=0;i--){
      const s=slamWaves[i];
      if((s.t+=dt)>=s.life)slamWaves.splice(i,1);
    }
    for(let i=accents.length-1;i>=0;i--){
      const a=accents[i];
      if((a.age+=dt)>=a.life)accents.splice(i,1);
    }
    for(let i=flashes.length-1;i>=0;i--){
      const f=flashes[i]; f.age+=dt;
      if(f.age>=f.life)flashes.splice(i,1);
    }
    let n=0;
    for(const b of particles){
      b.age+=dt;
      if(b.age>=b.life)continue;
      b.x+=b.vx*dt;
      b.y+=b.vy*dt + .5*b.g*dt*dt;
      b.vy+=b.g*dt;
      b.angle+=b.spin*dt;
      if(b.k==='dust' || b.k==='blood')b.vx*=Math.exp(-(b.k==='dust'?4.6:1.54)*dt);
      if(b.k==='cinder'){b.vx*=Math.exp(-2.8*dt);b.x+=Math.sin(b.age*7.2+b.angle)*(b.sway||28)*dt}
      if(b.y>=b.floor && b.vy>0 && (b.k==='blood' || b.k==='chunk'||b.k==='stone')){
        if(b.k==='stone'){
          if(b.vy<105||b.bounced>1)continue;
          b.bounced=(b.bounced||0)+1;b.y=b.floor;b.vy*=-.35;b.vx*=.67;b.spin*=-.53;
        }else if(b.k==='chunk' && !b.bounced){
          pools.push({x:b.x,y:b.floor,r:b.size*.8,a:b.angle,col:b.col,age:0,skid:b.vx*.072});
          b.bounced=true;b.y=b.floor;b.vy*=-.27;b.vx*=.36;
        } else {
          const wet=b.jet && b.vy>220;
          pools.push({x:b.x,y:b.floor,r:b.size*range(.78,1.65),a:range(-.21,.21),chunk:b.k==='chunk',col:b.col,age:0,skid:wet?b.vx*.104:0});
          if(wet && particles.length<375){
            for(let i=0;i<3;i++){
              add('blood',b.x,b.floor-1,b.vx*.34+range(-95,95),-Math.min(172,b.vy*range(.11,.33)),1150,
                b.size*range(.19,.41),.42,crimson[i+1],b.floor+range(-6,6));
            }
          }
          continue;
        }
      }
      particles[n++]=b;
    }
    particles.length=n;
    cap();
    if(pools.length>500){pools.splice(0,pools.length-366);dirty=true}
    for(const b of pools)b.age+=dt;
  }
  let stains=null, dirty=false;
  function pool(c,b){
      const r=b.r*(.36+.64*clamp(b.age*6));
      if(b.skid){
        const x=b.x, y=b.y, l=b.skid*(.5+.5*clamp(b.age*8)), h=r*.29;
        poly(c,[x,y-h,x+l*.68,y-h*.82,x+l*.55,y-h*.5,x+l,y-h*.44,x+l*.85,y,x+l*1.17,y+h*.24,x+l*.75,y+h*.34,x+l*.84,y+h*.53,x,y+h],'#52091a');
        poly(c,[x,y-h*.82,x+l*.77,y-h*.3,x+l*.48,y-h*.17,x+l*.83,y+h*.19,x,y+h*.63],'#941025');
        poly(c,[x,y-h*.38,x+l*.45,y-h*.28,x+l*.21,y-h*.21],'#ee3a36');
      }
      oval(c,b.x,b.y,r,r*.33,'#370c19cf',b.a);
      if(r>5){
        oval(c,b.x,b.y-1,r*.78,r*.25,'#8e1022',b.a);
        oval(c,b.x-r*.51,b.y-r*.17,r*.23,r*.068,'#d72931',b.a);
      }
      if(b.chunk)oval(c,b.x+1,b.y-r*.18,r*.45,r*.21,b.col,b.a);
  }
  function fracture(c,a){
    const t=a.age/a.life, d=Math.sqrt(clamp(t*7.5)),s=a.scale;
    c.save();c.translate(a.x,a.y);c.scale(s,s);
    c.globalAlpha=clamp((1-t)*2.25);
    oval(c,0,0,61*d,14*d,'#170f19a4');
    for(const [x,y,u,v] of a.fissures){
      const m=clamp(d*2),n=clamp(2*d-1);
      const tx=u*m+(x-u)*n,ty=v*m+(y-v)*n;
      const dx=3*Math.sign(y),dy=-2*Math.sign(x);
      poly(c,[dx,dy,u*m+dx,v*m+dy,tx,ty,u*m-dx*.42,v*m-dy*.42,-dx,-dy],'#17121e');
      if(t<.46){
        poly(c,[dx,dy,u*m+dx,v*m+dy,tx,ty,u*m,v*m],t<.18?'#ffcf65':'#ef6524');
      }
    }
    if(t<.46&&!a.wave){
      const k=Math.sqrt(t/.46);
      c.globalAlpha=1-k**3;
      c.lineWidth=5-4*k;c.strokeStyle='#ffe5a4';c.beginPath();
      c.ellipse(0,0,179*k+6,48*k+3,0,0,tau);c.stroke();
      c.lineWidth=1.4;c.strokeStyle='#ff8a33';c.beginPath();
      c.ellipse(0,0,197*k+7,54*k+1,0,0,tau);c.stroke();
    }
    c.restore();
  }
  function ground(c){
    wallArt(c);
    for(const a of accents)if(a.kind==='crash')fracture(c,a);
    if(!pools.length){slamArt(c);return}
    c.save();
    // Cache settled blood. During long fights only new splashes need paths.
    if(typeof document!=='undefined' && c.drawImage){
      if(!stains){
        const sheet=document.createElement('canvas');
        sheet.width=1280;sheet.height=320;
        stains=sheet.getContext('2d');
        stains.translate(0,-380);
      }
      if(dirty){
        stains.clearRect(0,380,1280,320);
        for(const b of pools)b.cached=false;
        dirty=false;
      }
      for(const b of pools)if(!b.cached && b.age>=1/6){pool(stains,b);b.cached=true}
      c.drawImage(stains.canvas,0,380);
      for(const b of pools)if(!b.cached)pool(c,b);
    }else for(const b of pools)pool(c,b);
    c.restore();slamArt(c);
  }
  function accent(c,a){
    const t=a.age/a.life, e=1-(1-t)**3;
    c.save();c.translate(a.x,a.y);c.scale(a.dir,1);c.globalAlpha=clamp((1-t)*1.58);
    if(a.kind==='focus'){
      // Pull the eye towards the point of capture with converging rays.
      for(let j=0;j<11;j++){
        c.rotate(tau/11);
        const r=48+92*(1-e)+4*(j%3),h=(j%2?7:4)*(1-t),len=(41+14*(j%3))*(1-t);
        poly(c,[r,0,r+len*.76,-h,r+len,0,r+len*.42,h],j%2?a.col:'#fa2443');
        poly(c,[r+4,0,r+len*.56,-h*.49,r+len*.9,0,r+len*.56,h*.49],'#fff2cb')
      }
    }else if(a.kind==='finish'){
      // The direction of each broken contour follows the closing blow.
      const ox=a.style==='ox',viper=a.style==='viper',wall=a.route==='wall';
      const low=a.route==='air'||a.route==='ground',scale=1-t;
      c.rotate(a.angle);
      if(wall)c.translate(-23*e,0);
      if(ox){
        for(const sign of [-1,1]){
          c.save();c.scale(1,sign);
          const fan=33+e*(wall?75:low?124:82),reach=wall?17:low?27:77;
          c.translate(0,fan);c.scale(scale,scale);
          poly(c,[reach,10,3,-14,-72,-33,-49,-7,-174,21,-87,25,-127,62,-27,28],'#5c0921');
          poly(c,[reach,10,-19,-11,-57,-23,-35,-5,-156,19,-65,22,-102,46,-32,20],a.col);
          poly(c,[reach,10,-41,-12,-25,1,-134,18,-42,11,-74,23],'#ffefb2');
          c.restore()
        }
      }else if(viper){
        // Three tapering cuts, crossed into a split on the standing finisher.
        for(let j=-1;j<=1;j++){
          c.save();c.rotate(j*(a.route==='strike'?.58:.15));
          c.translate((wall||low?-36:82)*e,j*33);
          const l=wall||low?48:176,r=-165+185*t,h=(j===0?18:13)*scale;
          poly(c,[r-40,h*.69,r+62,-h,l,-h*.24,l+18,0,r+85,h*1.34],'#5d1730');
          poly(c,[r-53,h*.55,r+96,-h*.75,l+22,0,r+74,h],a.col);
          poly(c,[r-22,h*.27,r+88,-h*.49,l+8,0,r+93,h*.38],'#eefff6');
          c.restore()
        }
      }else{
        const thrust=wall||low?37:147;
        for(let j=0;j<2;j++){
          c.save();c.translate(thrust*(e-.15)-j*72*(1-e),0);
          const radius=21+e*86-j*24;
          c.beginPath();c.ellipse(0,0,Math.max(3,radius*.33),Math.max(8,radius),0,-2.94,2.94);
          c.strokeStyle=j?'#fff7de':a.col;c.lineWidth=(j?4:10)*scale;c.stroke();c.restore()
        }
        for(const side of [-1,1]){
          const d=42+e*59;
          poly(c,[-183+160*t,side*d,17,side*(d-26*scale),thrust+27,side*d,0,side*(d+4*scale)],a.col);
          poly(c,[-77+65*t,side*d,17,side*(d-16*scale),thrust+19,side*d],'#fff8ce')
        }
      }
    }else if(a.kind==='grip'){
      const r=15+(1-e)*36+t*t*12;
      c.rotate(.18-e*.31);
      for(const side of [-1,1]){
        c.save();c.scale(side,1);
        poly(c,[r-17,-28,r+8,-16,r+12,0,r+6,16,r-16,29,r,-1],'#251525');
        poly(c,[r-12,-23,r+6,-14,r+9,0,r+4,15,r-12,24,r+2,0],a.col);
        poly(c,[r+1,-15,r+6,-12,r+8,0,r+4,12,r,16,r+4,0],'#fffbd5');
        c.restore()
      }
    }else if(a.kind==='toss'){
      c.rotate(a.angle);c.translate(66*e-28,0);
      for(const side of [-1,1]){
        c.save();c.scale(1,side);
        poly(c,[-118+98*t,34,12,28,64,7,35,27,47,26,10,40],a.col);
        poly(c,[-84+72*t,34,14,30,55,13,19,34],'#ffefb0');
        poly(c,[-137+72*t,50,-21,42,8,46],a.col);
        c.restore()
      }
    }else if(a.kind==='execute'){
      const ox=a.style==='ox',viper=a.style==='viper';
      c.rotate(ox?0:viper?-.18:-1.49);
      for(const s of [-1,1]){
        c.save();
        if(ox){c.scale(s,1);c.rotate(-.73)}
        else {c.scale(1,s);c.rotate(viper?.17:.11)}
        const x=36+e*(ox?136:viper?181:159),y=19+13*e;
        c.translate(x,y);c.scale(1-t,1-t);
        poly(c,[-148,1,-74,-13,-82,-24,-18,-8,25,-4,51,4,-20,4,-7,16,-94,8],'#65112b');
        poly(c,[-145,1,-59,-9,-67,-18,-11,-6,44,3,-35,1,-18,11,-90,5],'#f51d3e');
        poly(c,[-105,-1,-42,-8,23,1,-43,-3],edgeTints[a.style]);
        poly(c,[-107,17,-59,13,-25,18,-68,19],'#ff4661');
        c.restore()
      }
    }else if(a.kind==='lift'){
      c.translate(13*e,-98*e);
      for(const d of [-1,1]){
        c.save();c.scale(d,1);
        c.fillStyle='#ffa324';c.beginPath();
        c.moveTo(9,74-38*t);c.quadraticCurveTo(64,41,38,-23);
        c.quadraticCurveTo(77,32,9,74-38*t);c.fill();
        poly(c,[38,50-26*t,50,17,48,-11,55,24],'#fff5c4');
        poly(c,[53,79-32*t,69,33,68,59],'#ffab33');
        c.restore();
      }
    }else if(a.kind==='juggle'){
      const s=(31+e*41+a.n*3);
      c.rotate(-.47);c.scale(s,s*.67);
      for(let i=0;i<4;i++){
        c.rotate(tau*.25);
        const v=(1-t)*.14;
        poly(c,[.66,-.66,1+v,0,.66,.66,.93,0],i%2?'#ffb332':'#fff4b1');
      }
    }else if(a.kind==='killRing'){
      const s=a.scale,ringR=(14+58*e)*s;
      c.scale(a.dir,1);c.rotate(a.angle);
      c.save();c.scale(1,.42);c.lineCap='round';
      c.strokeStyle='#090b10';c.lineWidth=(7.5-5.5*t)*s;c.beginPath();c.arc(0,0,ringR,-2.4,1.9);c.stroke();
      c.strokeStyle=t<.38?'#ef2631':a.col;c.lineWidth=(2.6-1.8*t)*s;c.beginPath();c.arc(0,0,ringR*.94,-1.9,2.3);c.stroke();
      c.restore();
      const L=(46+92*e)*s,w=9.5*(1-t)*s;
      poly(c,[-L*.72,0,-L*.1,-w,L,0,-L*.1,w],'#090b10');
      poly(c,[-L*.58,0,-L*.05,-w*.56,L*.94,0,-L*.05,w*.56],'#ef2631');
      if(t<.46){const core=1-t/.46;poly(c,[-L*.35,0,0,-w*.28*core,L*.86,0,0,w*.28*core],'#f6ebd4')}
      for(let j=0;j<3;j++)oval(c,L*(.48+j*.24),(j-1)*9*s*e,(3.2-j*.7)*(1-t)*s,(1.6-j*.3)*(1-t)*s,'#090b10');
    }else if(t<.34){
      const k=t/.34;
      c.globalAlpha=(1-k)**1.4;
      c.scale(a.scale,a.scale*(1-k));
      for(const side of [-1,1]){
        c.save();c.scale(side,1);
        poly(c,[0,0,18,-8,21,-43,34,-16,71,-71,54,-18,113,-36,79,-12,180,-3,58,3,0,0],'#f66926');
        poly(c,[0,0,29,-3,32,-24,43,-7,67,-33,57,-8,149,-4,37,1],'#fff6c2');
        c.restore();
      }
    }
    c.restore();
  }
  function draw(c){
    c.save();
    for(const a of accents)accent(c,a);
    for(const b of particles){
      const r=b.size,t=b.age/b.life;
      if(b.k==='dust'){
        c.globalAlpha=.43*(1-t);
        oval(c,b.x,b.y,r*(.6+t*1.3),r*(.65+t*.4),b.col,b.angle*.06);
        continue;
      }
      if(b.k==='cinder'){
        c.globalAlpha=clamp(Math.sin(t*Math.PI)*1.15);
        const sz=r*(1-t*.52),col=t<.22?'#f6ebd4':t<.55?b.col:t<.82?'#ef2631':'#98938b';
        poly(c,[b.x,b.y-sz*1.9,b.x+sz*.8,b.y,b.x,b.y+sz*1.4,b.x-sz*.8,b.y],col);
        continue;
      }
      c.save();
      c.globalAlpha=clamp((1-t)*4);
      c.translate(b.x,b.y);
      if(b.k==='spark' || b.k==='blood'){
        const v=Math.hypot(b.vx,b.vy);
        c.rotate(Math.atan2(b.vy,b.vx));
        if(b.k==='spark'){
          const l=v*.064*(1-t);
          poly(c,[r,0,-l*.2,r,-l,0,-l*.2,-r],b.col);
        } else {
          const l=r+Math.min(v*(b.jet?.125:.058),r*(b.jet?18:10))*clamp(1-b.age*2.4);
          c.fillStyle=b.col;c.beginPath();c.moveTo(-l,0);
          const bend=b.jet?Math.sign(b.vx)*Math.min(7,l*.083):0;
          c.quadraticCurveTo(-l*.39,-r*.98-bend,0,-r);c.arc(0,0,r,-Math.PI/2,Math.PI/2);
          c.quadraticCurveTo(-l*.32,r*.62-bend,-l,0);c.fill();
          if(b.jet)poly(c,[-l,0,-l*.23,-r*.3-bend*.6,0,0,-l*.34,r*.33-bend*.4],'#7c061e');
          if(r>3.7)oval(c,0,-r*.42,r*.49,r*.2,'#ff634c');
        }
      }else{
        c.rotate(b.angle);
        poly(c,[-r,-r*.43,-r*.6,-r,r*.85,-r*.46,r,r*.6,-r*.15,r,-r*.9,r*.1],'#2c0c16');
        poly(c,[-r*.84,-r*.53,r*.46,-r*.55,r*.85,r*.25,-r*.34,r*.64],b.col);
        if(b.k==='chunk')poly(c,[-r*.77,-r*.51,r*.26,-r*.55,-r*.52,-r*.24],'#ffa28a');
        if(b.k==='stone')poly(c,[-r*.81,-r*.59,r*.7,-r*.5,r*.18,-r*.23],'#ebb882');
      }
      c.restore();
    }
    for(const f of flashes){
      const t=f.age/f.life,s=f.size*(.78+.48*(1-(1-t)**3));
      c.save();c.translate(f.x,f.y);c.scale(f.dir*s,s);
      c.globalAlpha=clamp((1-t)*2);
      for(const [ang,len,width] of f.rays){
        c.rotate(ang);
        const x=.59*t, w=width*(1-t);
        poly(c,[x,-w*.3,x+.12,-w,len,0,x+.11,w],t<.36?'#27141d':'#f77522');
        poly(c,[x,-w*.22,x+.1,-w*.54,len*.87,0,x+.08,w*.47],t<.4?'#fffedd':'#ffdc67');
        c.rotate(-ang);
      }
      c.scale(1-t,1-t);
      poly(c,[-1.42,0,-.27,-.092,-.5,-.47,-.11,-.23,.1,-.91,.14,-.17,.64,-.4,.3,-.07,1.58,0,.22,.09,.34,.46,.03,.23,-.11,.72,-.13,.14,-.43,.31,-.27,.061],'#fffdeb');
      c.restore();
    }
    c.restore();
  }

  // Quadratic crescents, with the bright leading tip traveling along the stroke.
  function slash(c,x,y,dir,type,progress,style=''){
    if(progress<=.13 || progress>=.81)return;
    const enemy=type==='strike', slam=type==='slam', upper=type==='uppercut'||type==='lift';
    const ox=style==='ox',viper=style==='viper',spike=type==='spike',hook=type==='hook',flurry=type==='flurry';
    const sweep=upper||slam||spike;
    const a=clamp((progress-(sweep?.23:.19))/(sweep?.34:.28)), end=sweep?a:1-(1-a)**2;
    if(!end)return;
    const start=clamp((progress-.398)/.412)**1.4;
    const alpha=clamp((progress-.13)*8)*clamp((.81-progress)*3.5);
    const path=upper?[9,-27,146,-24,62,-173]:
      spike?[16,-162,158,-139,113,3]:
      slam?[-8,-164,146,-158,125,-5]:
      hook?[36,-54,92,-110,139,-69]:
      flurry?[36,-92,96,-88,134,-76]:
      type==='punch'?[8,-72,62,-85,112,-83]:
      enemy?[19,-123,158,-97,98,-35]:[-1,-121,125,-116,128,-59];
    const [ax,ay,bx,by,cx,cy]=path;
    const width=(type==='punch'?8:flurry?6:spike?17:slam?18:hook?10:13)*(ox?1.13:viper?.87:1);
    c.save();
    c.translate(x,y);c.scale(dir*(ox?1.105:1),ox?1.105:1);
    function ribbon(w,offset,z,ink,opacity){
      c.globalAlpha=alpha*opacity;
      c.fillStyle=ink;c.beginPath();
      for(let i=0;i<=32;i++){
        const f=1-Math.abs(i-16)/16,t=(start+f*(end-start))*z,u=1-t;
        const dx=u*(bx-ax)+t*(cx-bx),dy=u*(by-ay)+t*(cy-by);
        const off=(offset+(i<=16?1:-1)*w*f*Math.sqrt(1-f)*2.5)/Math.hypot(dx,dy);
        c.lineTo(ax*u*u+2*bx*u*t+cx*t*t+dy*off,ay*u*u+2*by*u*t+cy*t*t-dx*off);
      }
      c.closePath();c.fill();
    }
    const edge=enemy?'#e82439':viper?'#38edc9':ox?'#ff7325':'#ffaf28';
    const core=enemy?'#ffd1a4':viper?'#e1fff0':ox?'#ffdb77':'#fff8ce';
    ribbon(width*1.55,0,1,enemy?'#d81732':viper?'#1388a3':ox?'#ff2a09':'#ff7411',.3);
    ribbon(width,0,1,edge,.91);
    ribbon(width*.55,1.8,1,core,1);
    ribbon(1.56,width+5,.887,core,1);
    ribbon(2.8,-width-3,.816,edge,.86);
    if(flurry){
      ribbon(2.1,17,.82,core,.73);
      ribbon(1.2,-20,.95,edge,.92);
    }
    if(spike){
      ribbon(4.2,width+10,.94,edge,.88);
      ribbon(1.7,width+18,.77,core,.8);
    }
    if(slam && progress>.439) {
      const t=clamp((progress-.439)*3.0);
      c.globalAlpha=(1-t)*.85;
      c.strokeStyle='#ffd16a';c.lineWidth=5*(1-t);c.beginPath();
      c.ellipse(116,-1,109*Math.sqrt(t),24*Math.sqrt(t),0,0,tau);
      c.stroke();
      for(let i=-2;i<=2;i++){
        const u=i*(12+t*18);
        poly(c,[112+u,0,116+u*1.6,-(38-8*Math.abs(i))*(1-t),122+u,0],'#fff4bf');
      }
    }
    c.restore();
  }
  function clear(){ armorBits38.length=slamWaves.length=stainsOnWall.length=strands.length=pieces.length=ribbons.length=streams.length=shocks.length=0;dirty=true;particles.length=flashes.length=pools.length=accents.length=0; }
  return {scoreFrame,speak,guardTone41,breakArmor38,windup,thunder,slamWave,execution,grip,toss,spray,shock,ribbon,fatal,killMark,rubble,violence,unlock,mute,sound,hit,launch,juggle,crash,slash,dust,update,ground,draw,clear};
};
window.fx=window.createBloodbellEffects(Math.random);
