/* Offline validator for the exact keyword subset used by listening.schema.json. */
(function(root){'use strict';
function check(schema,data){
 const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);const types={null:v=>v===null,object:v=>v!==null&&typeof v==='object'&&!Array.isArray(v),array:Array.isArray,string:v=>typeof v==='string',boolean:v=>typeof v==='boolean',number:v=>typeof v==='number'&&Number.isFinite(v),integer:Number.isInteger};
 function walk(s,v,p){let errors=[];const fail=m=>errors.push({at:p,message:m});
 if(s.$ref){const target=s.$ref.slice(2).split('/').reduce((o,k)=>o[k],schema);return walk(target,v,p)}
 if(s.type&&!types[s.type](v)){fail('Kiểu dữ liệu phải là '+s.type);return errors}
 if('const'in s&&!equal(v,s.const))fail('Giá trị phải là '+JSON.stringify(s.const));
 if(s.enum&&!s.enum.some(x=>equal(x,v)))fail('Giá trị ngoài enum');
 for(const key of ['oneOf','anyOf'])if(s[key]){const variants=s[key].map(x=>walk(x,v,p)),matches=variants.filter(x=>!x.length).length;if(key==='oneOf'?matches!==1:matches===0){fail('Không khớp '+key);if(!matches)errors.push(...variants.sort((a,b)=>a.length-b.length)[0]);}}
 if(s.allOf)for(const x of s.allOf)errors.push(...walk(x,v,p));
 if(s.if&&walk(s.if,v,p).length===0&&s.then)errors.push(...walk(s.then,v,p));
 if(typeof v==='string'){if(s.minLength!==undefined&&[...v].length<s.minLength)fail('Chuỗi quá ngắn');if(s.pattern&&!new RegExp(s.pattern,'u').test(v))fail('Sai định dạng '+s.pattern)}
 if(typeof v==='number'){for(const [k,invalid] of [['minimum',v<s.minimum],['maximum',v>s.maximum],['exclusiveMinimum',v<=s.exclusiveMinimum]])if(k in s&&invalid)fail('Ngoài giới hạn '+k+' '+s[k]);}
 if(Array.isArray(v)){if(s.minItems!==undefined&&v.length<s.minItems)fail('Thiếu phần tử');if(s.uniqueItems&&new Set(v.map(x=>JSON.stringify(x))).size!==v.length)fail('Phần tử trùng');if(s.items)v.forEach((x,i)=>errors.push(...walk(s.items,x,p+'['+i+']')));}
 if(types.object(v)){for(const k of s.required||[])if(!Object.hasOwn(v,k))fail('Thiếu trường '+k);for(const [k,x] of Object.entries(v)){if(s.properties&&Object.hasOwn(s.properties,k))errors.push(...walk(s.properties[k],x,p+'.'+k));else if(s.additionalProperties===false)fail('Trường không cho phép: '+k);}}
 return errors;
 }
 return walk(schema,data,'lesson');
}
const api={check};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.StudioStructure=api;
})(globalThis);
