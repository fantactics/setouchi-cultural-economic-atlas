import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const sites=[['dist','G-Y6TQBJHQSJ','setouchi-atlas.pia2.org','G-6E9TH9GVET'],['dist/kii','G-6E9TH9GVET','kii-atlas.pia2.org','G-Y6TQBJHQSJ']];
for(const [dir,id,host,other] of sites){
  for(const route of ['index.html','book/index.html','diagrams/index.html','about/index.html']){
    const html=readFileSync(dir+'/'+route,'utf8');
    assert.ok(html.includes(id) && html.includes(host),'Missing analytics config: '+dir+'/'+route);
    assert.ok(!html.includes(other),'Wrong analytics stream on '+dir+'/'+route);
    for(const event of ['diagram_open','diagram_png_save','related_essay_click','atlas_search','atlas_search_result_click'])assert.ok(html.includes(event),'Missing event '+event+' on '+dir+'/'+route);
  }
}
console.log('Both ATLAS analytics IDs and custom event hooks validated.');
