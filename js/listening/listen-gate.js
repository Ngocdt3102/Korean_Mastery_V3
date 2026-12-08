/* Counts full, sequential playback passes; no DOM or persistence. */
(function(root){'use strict';
const START_EPS=0.05, END_EPS=0.05, CLOCK_EPS=0.35;
class ListenGate {
 constructor(required=3){this.required=required;this.reset();}
 reset(){this.completed=0;this.submitted=false;this.requiresZero=false;this.discard();}
 discard(){this.valid=false;this.running=false;this.last=0;this.stamp=0;this.rate=1;}
 get unlocked(){return this.submitted||this.completed>=this.required;}
 resume(t,now,rate=1){if(this.submitted||!Number.isFinite(t)||!Number.isFinite(now)||!Number.isFinite(rate)||rate<=0)return;
  if(this.running)return;
  if(!this.valid){if(t<0||t>(this.requiresZero?0.001:START_EPS))return;this.valid=true;this.requiresZero=false;}
  else if(Math.abs(t-this.last)>CLOCK_EPS){this.discard();if(t<0||t>START_EPS)return;this.valid=true;}
  this.running=true;this.last=t;this.stamp=now;this.rate=rate;
 }
 sample(t,now){if(!this.running||!this.valid||this.submitted)return;
  const elapsed=(now-this.stamp)/1000,delta=t-this.last;
  if(!Number.isFinite(t)||!Number.isFinite(elapsed)||elapsed<0||delta<-START_EPS||delta>elapsed*this.rate+CLOCK_EPS){this.discard();return;}
  this.last=t;this.stamp=now;
 }
 pause(t,now){this.sample(t,now);this.running=false;}
 seek(){this.discard();this.requiresZero=true;}
 changeRate(t,now,rate){this.sample(t,now);if(Number.isFinite(rate)&&rate>0)this.rate=rate;else this.discard();}
 end(t,duration,now){if(this.submitted)return false;this.sample(t,now);
  const full=this.valid&&Number.isFinite(duration)&&duration>0&&Math.abs(t-duration)<=END_EPS&&Math.abs(this.last-duration)<=END_EPS;
  if(full)this.completed++;this.discard();return full;
 }
 submit(){this.submitted=true;this.discard();}
}
if(typeof module!=='undefined'&&module.exports)module.exports=ListenGate;else root.ListenGate=ListenGate;
})(globalThis);
