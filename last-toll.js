// Last Toll • 144 BPM. One clock for the ensemble and the featured fighter.
(function (root) {
  'use strict';
  const beat=60/144, bar=4*beat;
  const tracks=['chapel','march','anthem','drive','crown'];
  const quiet=[.31,0,0,0,0], paused=[.105,0,0,0,0];
  // The strings keep playing through the spaces between waves. Fiddle and
  // guitar grow separately, so even a short chain has an audible payoff.
  function levels(tier,rank,late){
    const floor=rank===2?[.28,.51,.39,.36,.40]:rank?[.30,.40,.30,.17,.20]:[.34,.25,.04,0,0];
    const heat=[[0,0,0,0],[.052,.08,0,0],[.105,.22,.055,0],[.14,.27,.25,.034],[.17,.31,.39,.21]][tier];
    const extra=late?rank===2?.19:.105:0;
    return [floor[0],floor[1]+heat[0],floor[2]+heat[1]*(rank?.72:1.18)+extra*.41,
      floor[3]+heat[2]*.86+extra*.72,floor[4]+heat[3]+extra];
  }
  root.createLastToll=function(ac,out,asset){
    let buffer,origin=0,ready=false,muted=false,themeBuf=null,themeLoops=[];
    let previousRun,previousMode,boss,phase=false,tier=0,dropAt=0;
    let combo=0,slams=0,cinema,rising=false,landed=false,cut=false;
    let lastDrum=-1,duckUntil=0,hold=1,pairedHits=0;
    const loops=[],voices=new Set();
    const bed=ac.createGain();
    const backing=ac.createGain();
    backing.connect(bed);bed.connect(out);
    function ramp(param,value,when,tau){
      const now=ac.currentTime;
      if(param.cancelAndHoldAtTime)param.cancelAndHoldAtTime(now);
      else{
        const v=param.value;
        param.cancelScheduledValues(now);
        param.setValueAtTime(v,now);
      }
      param.setTargetAtTime(value,Math.max(now,when),tau);
    }
    function grid(unit){
      const t=Math.max(0,ac.currentTime-origin);
      return origin+Math.ceil(t/unit)*unit;
    }
    function blend(values,when,tau){
      for(let i=0;i<loops.length;i++){
        const layer=loops[i],value=values[i]??0;
        if(layer.target===value)continue;
        layer.target=value;
        ramp(layer.gain.gain,value,when,tau);
      }
    }
    function fade(v){
      if(v.fading)return;
      v.fading=true;
      ramp(v.gain.gain,0,ac.currentTime,.009);
      v.source.stop(ac.currentTime+.055);
      voices.delete(v);
    }
    function clearVoices(keepResolution=false){
      for(const voice of voices)if(!keepResolution||voice.name!=='resolve')fade(voice);
      duckUntil=0;hold=1;
      ramp(bed.gain,1,ac.currentTime,.055);
    }
    function play(name,volume,speed=1,delay=0,skip=0,hero=null,limit=Infinity){
      const [start,duration]=(hero?.pack||asset).regions[name];
      const at=ac.currentTime+delay;
      const source=ac.createBufferSource(),gain=ac.createGain();
      source.buffer=hero?.data||buffer;
      source.playbackRate.value=speed;
      gain.gain.value=volume;
      source.connect(gain);gain.connect(out);
      const v={source,gain,name};
      if(voices.size>=9)fade(voices.values().next().value);
      voices.add(v);
      source.onended=()=>{voices.delete(v);source.disconnect();gain.disconnect()};
      const length=Math.min(limit,duration-skip);
      if(hero){
        if(skip){gain.gain.value=0;gain.gain.setTargetAtTime(volume,at,.002)}
        if(limit<duration)gain.gain.setTargetAtTime(0,at+length-.028,.005);
      }
      source.start(at,start+skip,length);
    }
    function duck(level,seconds,release=.085){
      const now=ac.currentTime;
      if(now<duckUntil && hold<level)return;
      hold=level;duckUntil=now+seconds;
      ramp(bed.gain,level,now,.006);
      bed.gain.setTargetAtTime(1,duckUntil,release);
    }
    // The suite and the currently selected fighter share a transport. Only
    // decode the highlighted fighter. Ignore stale results after a quick swap.
    async function decode(pack,names){
      const raw=atob(pack.mp3),bytes=new Uint8Array(raw.length);
      for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
      const data=await ac.decodeAudioData(bytes.buffer),rate=data.sampleRate;
      for(const name of names){
        const [start,length]=pack.regions[name];
        const first=Math.round(start*rate),last=first+Math.round(length*rate);
        // A loop at sample zero has no pickup. Never read before the buffer.
        if(first<0||last<=first||last>data.length)throw new Error('Invalid music region '+name);
        const count=Math.min(first,last-first,Math.round(.009*rate));
        for(let c=0;c<data.numberOfChannels;c++){
          const channel=data.getChannelData(c);
          for(let j=1;j<=count;j++){
            const w=.5+.5*Math.cos(Math.PI*j/count);
            channel[last-j]+=w*(channel[first-j]-channel[last-j]);
          }
        }
      }
      return data;
    }
    function loop(pack,data,name,bus,at,offset){
      const [start,length]=pack.regions[name];
      const source=ac.createBufferSource(),gain=ac.createGain();
      source.buffer=data;
      source.loop=true;source.loopStart=start;source.loopEnd=start+length;
      gain.gain.value=0;
      source.connect(gain);gain.connect(bus);
      source.onended=()=>{source.disconnect();gain.disconnect()};
      source.start(at,start+offset%length);
      return {gain,source,target:0};
    }
    function blendTheme(mainLevel,bossLevel,when,tau){
      if(!themeLoops.length)return;
      const targets=[mainLevel,bossLevel];
      for(let i=0;i<themeLoops.length;i++){
        const layer=themeLoops[i],value=targets[i]??0;
        if(layer.target===value)continue;
        layer.target=value;
        ramp(layer.gain.gain,value,when,tau);
      }
    }
    async function prepare(style){
      const hymn=root.bloodbellTheme;
      // Choose the shared downbeat only after both decoders have finished.
      [buffer,themeBuf]=await Promise.all([
        decode(asset,tracks),
        hymn?.mp3&&hymn.regions ? decode(hymn,['main','boss']).catch(err=>{
          console.warn('Theme loop decode skipped',err);
          return null;
        }) : null
      ]);
      origin=ac.currentTime+.045;
      for(const name of tracks)loops.push(loop(asset,buffer,name,backing,origin,0));
      if(themeBuf){
        for(const name of ['main','boss'])themeLoops.push(loop(hymn,themeBuf,name,backing,origin,0));
      }
      ready=true;
      if(style)await select(style);
    }
    let requested,theme;
    async function select(style){
      const pack=root.lastTollThemes?.[style];
      if(!pack||requested===style)return;
      requested=style;
      if(theme?.style===style)return;
      try{
        const data=await decode(pack,['melody','rhythm','fury']);
        if(requested!==style||theme?.style===style)return;
        for(const old of loops.splice(tracks.length))fade(old);
        theme={style,pack,data};
        const at=Math.max(origin,ac.currentTime+.012);
        for(const name of ['melody','rhythm'])loops.push(loop(pack,data,name,backing,at,at-origin));
      }catch(err){console.warn('Using the Last Toll ensemble for '+style,err)}
    }
    function fightMix(style,rank,late){
      const mix=levels(tier,rank,late);
      if(!theme||theme.style!==style)return mix;
      // Leave the lead register clear and let each fighter set the groove.
      mix[2]=0;
      mix[1]*=style==='ox'?.29:style==='viper'?.42:.54;
      mix[3]*=style==='exile'?.58:style==='ox'?.38:.19;
      mix[4]*=.79;
      const lift=rank*.065+(late?.04:0);
      mix.push([.30,.35,.43,.52,.61][tier]+lift,[.085,.17,.29,.44,.58][tier]+lift);
      // Preserve headroom for the drop even over a late boss and 10+ hits.
      const trim=1-.045*rank-.019*tier-(late?.025:0);
      return mix.map(v=>v*trim);
    }
    // An install, its grabs and the recast carry the original ult object.
    // Keep one performance alive until it ends, even when the cast changes.
    let performance;
    function stopFury(tau=.055){
      if(!performance)return;
      const now=ac.currentTime;
      if(performance.voice){
        const {gain,source}=performance.voice;
        ramp(gain.gain,0,now,tau);
        source.stop(now+tau*6);
      }
      performance=null;
      ramp(backing.gain,1,now,tau*1.6);
    }
    function pauseFury(){
      const f=performance;
      if(!f?.voice)return;
      f.offset+=ac.currentTime-f.at;
      fade(f.voice);f.voice=null;
      ramp(backing.gain,1,ac.currentTime,.06);
    }
    function conductFury(style,cast,form,named){
      const id=cast?.ult||form?.ult,now=ac.currentTime;
      if(performance&&performance.id!==id)stopFury(id ? .01 : .085);
      if(!id||!theme||theme.style!==style)return;
      const f=performance??={id,offset:form?.t||0};
      if(!f.voice&&!f.struck){
        f.at=now;
        f.voice=loop(theme.pack,theme.data,'fury',bed,now,f.offset);
        ramp(f.voice.gain.gain,f.windup?.46:1.02,now,.004);
        ramp(backing.gain,.035,now,.015);
      }
      // A held guard delays the pickup. Worldbreaker can hang in the air
      // longer against bosses, so play the chord only on actual collision.
      if(!cast?.encore||cast.wait||f.struck)return;
      if(!f.windup){
        f.windup=true;
        ramp(f.voice.gain.gain,.46,now,.05);
        if(!muted&&!named)play('release',.74,1,0,0,theme,.60);
      }
      if(cast.releaseHit){
        f.struck=true;
        fade(f.voice);f.voice=null;
        ramp(backing.gain,1,now+.24,.23);
        if(!muted&&!named)play('release',.96,1,0,.61,theme);
      }
    }
    function mute(value){
      if(muted===value)return;
      muted=value;
      if(muted)clearVoices();
      rising=cut=false;
    }
    function update(mode,run,chief,execution,style,mark,cast,form){
      if(!ready||ac.state!=='running')return;
      const now=ac.currentTime,live=mode==='fight'&&!!run;
      const fresh=previousRun!==run,change=mode!==previousMode||fresh;
      const resume=previousMode==='pause'&&!fresh;
      previousMode=mode;previousRun=run;
      if((live||mode==='roster')&&requested!==style)select(style);
      if(!live){
        if(mode==='pause'&&!fresh)pauseFury();else stopFury(.018);
        if(change){
          const ringing=['win','reward','crossing','epilogue'].includes(mode)&&
            Array.from(voices).some(v=>v.name==='resolve');
          clearVoices(ringing);
          rising=cut=false;
          if(mode!=='roster'){
            const hasTheme=themeLoops.length>0;
            if(hasTheme){
              const mainVol=mode==='pause'||mode==='fall'?.12:mode==='title'||mode==='epilogue'||mode==='win'?.54:.38;
              blend(mode==='pause'||mode==='fall'?paused:[.08,0,0,0,0],now,.14);
              blendTheme(mainVol,0,now,.18);
            }else blend(mode==='pause'||mode==='fall'?paused:quiet,now,.13);
          }
          if(!muted&&mode==='win'&&!ringing)play('resolve',.68);
          if(!muted&&mode==='fall')play('summon',.53,.88);
        }
        if(mode==='roster'){
          blend(theme&&theme.style===style?[.25,0,0,0,0,.39,.135]:quiet,now,.095);
          blendTheme(0,0,now,.14);
        }
        if(mode!=='pause'){boss=cinema=null;tier=0}
        return;
      }
      if(fresh||change&&!resume){
        stopFury(.018);clearVoices();tier=combo=slams=0;cinema=boss=null;
      }
      const rank=chief?(chief.kind==='boss'||chief.kind==='abbess'?2:1):0;
      const late=!!chief&&(chief.phase>=2||chief.hp<=chief.max*.5);
      const entered=chief!==boss,turn=late!==phase;
      const count=run.combo||0,wanted=count>=10?4:count>=6?3:count>=3?2:count?1:0;
      const falling=wanted<tier;
      if(!falling)dropAt=0;
      else if(!dropAt)dropAt=grid(bar)+bar*.5;
      if(!falling||now>=dropAt||change){tier=wanted;dropAt=0}
      if(!muted&&entered&&rank&&!execution)play('breach',rank===2?.58:.34);
      else if(!muted&&turn&&late&&!execution&&!resume){play('lift',.55);play('slam',.38,1,.28)}
      boss=chief;phase=late;
      const waiting=!chief&&!count&&!execution&&(run.journey?.exit||run.journey?.arrival>0);
      const values=waiting?quiet:fightMix(style,rank,late);
      blend(values,change?now:grid(beat),falling?.32:.063);
      if(themeLoops.length){
        const bVol=!waiting&&rank===2?(late?.50:.36):0;
        const mVol=waiting?.24:0;
        blendTheme(mVol,bVol,change?now:grid(beat),.18);
      }
      const s=execution,major=s&&(s.bossFinish||s.ruin),named=major||s?.elite38;
      conductFury(style,cast,form,named);
      const contact=major ? (s.ruin ? .8 : .78) : .68;
      if(muted){
        cinema=s;landed=!!s&&s.u>=contact;
        combo=count;slams=run.slams;pairedHits=s?.contacts40||0;
        return;
      }
      if(s!==cinema){
        if(cinema&&!landed){
          for(const v of voices)if(v.name==='rise')fade(v);
          duckUntil=0;ramp(bed.gain,1,now,.06);
        }
        cinema=s;rising=landed=cut=false;pairedHits=0;
        if(s){
          play('clasp',named?.55:.34);
          if(named)duck(.47,.32);
          else{play('lift',.49,1.19);duck(.64,.16)}
        }
      }
      if(s&&named&&!landed){
        const left=(contact-s.u)*s.dur;
        if(!rising&&left<=1.34&&left>.105){
          rising=true;
          play('rise',major?.86:.68,1,0,Math.max(0,1.31-left));
          duck(.21,left+.28);
        }
        if(!cut&&left<=.105){
          cut=true;
          for(const v of voices)if(v.name==='rise')fade(v);
          duck(.036,.32);
        }
      }
      // Event time wins over the grid. Coalesce multiple victims in the
      // same simulation frame, with priority to the cinematic downstroke.
      if(s&&!landed&&s.u>=contact){
        landed=true;lastDrum=now;
        if(named){
          play('last',major?.87:.65);
          duck(.032,major?.82:.42,.19);
          if(major)play('resolve',.62,1,2*beat);
        }else{play('slam',.52,style==='viper'?1.14:1);duck(.32,.104)}
      }else if((run.slams>slams||mark==='break')&&now-lastDrum>.045){
        play('slam',.41);lastDrum=now;duck(.48,.081);
      }else if((count>combo||mark==='hit'||s?.contacts40>pairedHits)&&now-lastDrum>.062){
        const drum=style==='viper'?'rim':style==='ox'?'tom':count%3===2?'tom':'snare';
        play(drum,.32+.028*tier,1+((count%3)-1)*.051);lastDrum=now;
      }else if(mark==='grip'&&!s&&now-lastDrum>.085){
        play('clasp',.27);lastDrum=now;
      }
      slams=run.slams;combo=count;pairedHits=s?.contacts40||0;
    }
    return {prepare,update,mute};
  };
})(window);
