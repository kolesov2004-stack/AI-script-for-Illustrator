#target illustrator
(function(){
if(!app.documents.length){alert('Open a document first.');return;}
var doc=app.activeDocument, items=[], sel=doc.selection, roots=[];
function phase(){return [Math.random()*6.283,Math.random()*6.283,Math.random()*6.283,Math.random()*6.283];}
function cp(a){return [a[0],a[1]];}
function collect(o,root){
 if(o.locked||o.hidden)return;
 if(o.typename=='PathItem'){
  if(o.guides||o.clipping)return;
  for(var n=0;n<items.length;n++)if(items[n].o==o)return;
  var p=[],b=o.geometricBounds;
  for(var j=0;j<o.pathPoints.length;j++){var q=o.pathPoints[j];p.push({a:cp(q.anchor),l:cp(q.leftDirection),r:cp(q.rightDirection),t:q.pointType});}
  items.push({o:o,p:p,b:b,phase:phase(),root:root});
 }else if(o.typename=='GroupItem'){
  for(var i=0;i<o.pageItems.length;i++)if(o.pageItems[i].parent==o)collect(o.pageItems[i],root);
 }else if(o.typename=='CompoundPathItem'){
  for(var k=0;k<o.pathItems.length;k++)collect(o.pathItems[k],root);
 }
}
if(!sel||!sel.length){alert('Select vector paths or groups.');return;}
for(var i=0;i<sel.length;i++){
 var o=sel[i],parent=o.parent,covered=false;
 while(parent&&parent.typename!='Document'){
  for(var j=0;j<sel.length;j++)if(parent==sel[j]){covered=true;break;}
  if(covered)break;parent=parent.parent;
 }
 if(covered)continue;
 if(o.typename!='PathItem'&&o.typename!='GroupItem'&&o.typename!='CompoundPathItem')continue;
 var root={b:o.geometricBounds,phase:phase()};roots.push(root);collect(o,root);
}
var data=items;if(!data.length){alert('Select vector paths or groups.');return;}
var w=new Window('dialog','Organic Random Deform');w.alignChildren='fill';
function slider(label,v,max){var g=w.add('group');g.add('statictext',undefined,label).preferredSize.width=180;var s=g.add('slider',undefined,v,0,max);s.preferredSize.width=170;var t=g.add('statictext',undefined,String(v));t.preferredSize.width=35;s.onChanging=function(){t.text=String(Math.round(s.value));};s.onChange=function(){update();};return s;}
var strength=slider('Strength (%)',12,50), smooth=slider('Smoothness (%)',80,100), sx=slider('X deformation (%)',100,100),sy=slider('Y deformation (%)',100,100),handles=slider('Handle deformation (%)',100,100);
var whole=w.add('checkbox',undefined,'Deform group as a whole');whole.value=false;
var corners=w.add('checkbox',undefined,'Preserve corner points');corners.value=false;var preview=w.add('checkbox',undefined,'Preview');preview.value=true;
function restore(){for(var k=0;k<data.length;k++){var d=data[k];for(var j=0;j<d.p.length;j++){var q=d.o.pathPoints[j],p=d.p[j];q.anchor=p.a;q.leftDirection=p.l;q.rightDirection=p.r;q.pointType=p.t;}}}
function apply(){restore();for(var k=0;k<data.length;k++){var d=data[k],source=whole.value?d.root:d,b=source.b,ww=Math.max(1,b[2]-b[0]),hh=Math.max(1,b[1]-b[3]),amp=Math.max(ww,hh)*strength.value/100,f=1+(100-smooth.value)/25,ph=source.phase;
var field=function(a){var x=(a[0]-b[0])/ww,y=(a[1]-b[3])/hh;return [amp*sx.value/100*(0.65*Math.sin(f*(x+0.7*y)+ph[0])+0.35*Math.sin(f*(2*y-x)+ph[1])),amp*sy.value/100*(0.65*Math.sin(f*(y-0.8*x)+ph[2])+0.35*Math.sin(f*(2*x+y)+ph[3]))];};
for(var j=0;j<d.p.length;j++){var p=d.p[j],q=d.o.pathPoints[j];if(corners.value&&p.t==PointType.CORNER)continue;var v=field(p.a),a=[p.a[0]+v[0],p.a[1]+v[1]];var h=function(z){var e=0.001,dx=z[0]-p.a[0],dy=z[1]-p.a[1],u=field([p.a[0]+dx*e,p.a[1]+dy*e]),m=handles.value/100;return [a[0]+dx+(u[0]-v[0])*m/e,a[1]+dy+(u[1]-v[1])*m/e];};q.anchor=a;q.leftDirection=h(p.l);q.rightDirection=h(p.r);q.pointType=p.t;}}}
function update(){if(preview.value)apply();else restore();app.redraw();}
whole.onClick=corners.onClick=preview.onClick=update;var g=w.add('group');g.add('button',undefined,'Randomize').onClick=function(){for(var k=0;k<data.length;k++)data[k].phase=phase();for(var r=0;r<roots.length;r++)roots[r].phase=phase();update();};g.add('button',undefined,'Apply',{name:'ok'}).onClick=function(){apply();w.close(1);};g.add('button',undefined,'Cancel',{name:'cancel'}).onClick=function(){restore();w.close(0);};w.onClose=function(){if(w.result!=1){} };update();var result=w.show();if(result!=1)restore();app.redraw();
})();
