export class PerformanceMonitor {
  constructor(renderer,{mobileCap=1.35,desktopCap=1.8,targetFps=50}={}){
    this.renderer=renderer;this.mobile=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
    this.cap=this.mobile?mobileCap:desktopCap;this.targetFps=targetFps;
    this.frames=0;this.elapsed=0;this.samples=[];this.lastQualityChange=0;
    this.info={fps:0,quality:"high",pixelRatio:renderer.getPixelRatio()};
  }
  update(dt){
    this.frames++;this.elapsed+=dt;
    if(this.elapsed<1)return this.info;
    const fps=this.frames/this.elapsed;this.info.fps=Math.round(fps);
    this.frames=0;this.elapsed=0;
    const now=performance.now();
    if(now-this.lastQualityChange>5000){
      let ratio=this.renderer.getPixelRatio();
      if(fps<35&&ratio>.85){ratio=Math.max(.85,ratio-.15);this.info.quality="performance";}
      else if(fps>this.targetFps+12&&ratio<this.cap){ratio=Math.min(this.cap,ratio+.1);this.info.quality="quality";}
      if(ratio!==this.renderer.getPixelRatio()){this.renderer.setPixelRatio(ratio);this.renderer.setSize(innerWidth,innerHeight,false);this.info.pixelRatio=ratio;this.lastQualityChange=now;}
    }
    return this.info;
  }
}
