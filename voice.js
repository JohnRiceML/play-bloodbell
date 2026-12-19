// Bloodbell dialogue. One speaker at a time, including while the bank is loading.
(function (root) {
  'use strict';
  root.createBloodbellVoice = function (ac, out, musicDuck, pack, effectsDuck) {
    let buffer, loading, active, muted=false, ticket=0;
    const bus=ac.createGain();
    bus.gain.value=.92;
    bus.connect(out);
    const lastPlayed=new Map();

    function ramp(param, value, tau) {
      const now=ac.currentTime;
      if (param.cancelAndHoldAtTime) param.cancelAndHoldAtTime(now);
      else {
        const current=param.value;
        param.cancelScheduledValues(now);
        param.setValueAtTime(current,now);
      }
      param.setTargetAtTime(value,now,tau);
    }

    function duck(talking) {
      if (musicDuck) ramp(musicDuck.gain,talking ? .47 : 1, talking ? .037 : .21);
      if (effectsDuck) ramp(effectsDuck.gain,talking ? .76 : 1, talking ? .024 : .12);
    }

    async function prepare() {
      if (buffer) return buffer;
      if (!pack?.mp3) return null;
      return loading??=(async()=>{
        const raw=atob(pack.mp3), bytes=new Uint8Array(raw.length);
        for (let i=0;i<raw.length;i++) bytes[i]=raw.charCodeAt(i);
        buffer=await ac.decodeAudioData(bytes.buffer);
        return buffer;
      })().catch(err=>{
        console.warn('Voice decode failed',err);
        loading=null;
        return null;
      });
    }

    function release() {
      if (!active) return;
      const prev=active;
      active=null;
      ramp(prev.gain.gain,0,.023);
      prev.src.stop(ac.currentTime+.13);
    }

    function stop() {
      ticket++;
      if (active) {
        release();
        duck(false);
      }
    }

    function speak(id) {
      const region=pack?.regions?.[id];
      if (muted || !region || active?.id===id) return;
      // A frequent door pickup should never talk over a decision or its answer.
      const door=id.startsWith('door_');
      if (door && (active || ac.currentTime-(lastPlayed.get(id)??-Infinity)<24)) return;
      const request=++ticket;
      function play(data) {
        if (!data || muted || ticket!==request) return;
        const [offset,duration]=region;
        const now=ac.currentTime;
        const start=now+(active ? .15 : .055);
        release();
        const src=ac.createBufferSource(), gain=ac.createGain();
        src.buffer=data;
        src.connect(gain);
        gain.connect(bus);
        gain.gain.setValueAtTime(0,start);
        gain.gain.linearRampToValueAtTime(1,start+.012);
        gain.gain.setValueAtTime(1,start+duration-.035);
        gain.gain.linearRampToValueAtTime(0,start+duration);
        const token=active={src,gain,id};
        duck(true);
        src.onended=()=>{
          src.disconnect();
          gain.disconnect();
          if (active===token) {
            active=null;
            duck(false);
          }
        };
        try {
          src.start(start,offset,duration);
          lastPlayed.set(id,start);
        } catch (err) {
          src.onended();
          console.warn('Unable to play dialogue',id,err);
        }
      }
      if (buffer) play(buffer);
      else prepare().then(play);
    }

    function mute(value) {
      if (muted===!!value) return;
      muted=!!value;
      if (muted) stop();
      ramp(bus.gain,muted?0:.92,.015);
    }

    return {prepare,speak,stop,mute};
  };
})(window);
